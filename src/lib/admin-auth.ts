import "dotenv/config";
import {
  createHash,
  createHmac,
  randomBytes,
  randomInt,
  scryptSync,
  timingSafeEqual,
} from "node:crypto";
import { mkdirSync, readFileSync, renameSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { list, put } from "@vercel/blob";

type AdminAccount = {
  username: string;
  email: string;
  passwordHash: string;
  salt: string;
};

type VerificationState = {
  codeHash: string;
  salt: string;
  expiresAt: number;
  attemptsLeft: number;
  sentAt: number[];
  targetEmail?: string;
};

const DATA_DIR = join(process.cwd(), ".data");
const ACCOUNT_FILE = join(DATA_DIR, "admin-account.json");
const VERIFICATION_FILE = join(DATA_DIR, "admin-email-verification.json");
const CLOUD_ACCOUNT_PATH = "reinvent-admin/admin-account.json";
const CLOUD_VERIFICATION_PATH = "reinvent-admin/admin-email-verification.json";

const revokedAfterTimestamp = { value: 0 };
const loginAttempts = new Map<
  string,
  { count: number; windowStartedAt: number; blockedUntil: number }
>();

function getBlobToken() {
  return process.env["BLOB_READ_WRITE_TOKEN"] || process.env["PUBLIC_BLOB_READ_WRITE_TOKEN"];
}

function getSessionSecret() {
  return process.env["ADMIN_SESSION_SECRET"] || null;
}

export function getAdminAuthConfigWarning() {
  if (!process.env["ADMIN_PASSWORD"]) {
    return "Admin login is not configured. Set ADMIN_USERNAME and a strong ADMIN_PASSWORD on the server.";
  }
  const secret = getSessionSecret();
  if (!secret || secret.length < 32) {
    return "Set ADMIN_SESSION_SECRET to a unique random value of at least 32 characters.";
  }
  return null;
}

function hashPassword(password: string, salt: string) {
  return scryptSync(password, salt, 64).toString("hex");
}

function encodeBase64UrlUtf8(input: string) {
  const bytes = new TextEncoder().encode(input);
  let binary = "";
  for (let i = 0; i < bytes.length; i += 1) {
    binary += String.fromCharCode(bytes[i] ?? 0);
  }
  return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

function decodeBase64UrlUtf8(input: string) {
  const base64 = input.replace(/-/g, "+").replace(/_/g, "/");
  const padded = base64.padEnd(base64.length + ((4 - (base64.length % 4)) % 4), "=");
  const binary = atob(padded);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i += 1) {
    bytes[i] = binary.charCodeAt(i);
  }
  return new TextDecoder().decode(bytes);
}

async function readJsonFromStorage<T>(cloudPath: string, localPath: string): Promise<T | null> {
  const token = getBlobToken();
  if (token) {
    try {
      const { blobs } = await list({ prefix: cloudPath, limit: 1, token });
      if (blobs[0]) {
        const res = await fetch(blobs[0].downloadUrl, { cache: "no-store" });
        if (res.ok) return (await res.json()) as T;
      }
    } catch (err) {
      console.error(`Error reading ${cloudPath} from Blob:`, err);
    }
    return null;
  }

  try {
    return JSON.parse(readFileSync(localPath, "utf8")) as T;
  } catch {
    return null;
  }
}

async function writeJsonToStorage(cloudPath: string, localPath: string, value: unknown) {
  const token = getBlobToken();
  if (token) {
    await put(cloudPath, JSON.stringify(value), {
      access: "public",
      addRandomSuffix: false,
      allowOverwrite: true,
      contentType: "application/json",
      token,
    });
    return;
  }

  mkdirSync(DATA_DIR, { recursive: true });
  const temporaryPath = `${localPath}.${randomBytes(8).toString("hex")}.tmp`;
  writeFileSync(temporaryPath, JSON.stringify(value), { encoding: "utf8", mode: 0o600 });
  renameSync(temporaryPath, localPath);
}

async function readAdminAccount(): Promise<AdminAccount | null> {
  const existing = await readJsonFromStorage<AdminAccount>(CLOUD_ACCOUNT_PATH, ACCOUNT_FILE);
  if (existing) return existing;

  const initialPassword = process.env["ADMIN_PASSWORD"];
  if (!initialPassword) return null;

  const salt = randomBytes(32).toString("hex");
  const account: AdminAccount = {
    username: process.env["ADMIN_USERNAME"] || "admin",
    email:
      process.env["ADMIN_RECOVERY_EMAIL"] ||
      process.env["ADMIN_EMAIL"] ||
      "aaqib.mehmood@gmail.com",
    passwordHash: hashPassword(initialPassword, salt),
    salt,
  };
  await writeJsonToStorage(CLOUD_ACCOUNT_PATH, ACCOUNT_FILE, account);
  return account;
}

export async function getAdminAccountSummary() {
  const account = await readAdminAccount();
  return account ? { username: account.username, email: account.email } : null;
}

export async function verifyAdminCredentials(identifier: string, password: string) {
  const envUsername = process.env["ADMIN_USERNAME"] || "admin";
  const envEmail = process.env["ADMIN_RECOVERY_EMAIL"] || process.env["ADMIN_EMAIL"];
  const envPassword = process.env["ADMIN_PASSWORD"];
  const matchesEnvIdentifier =
    identifier.trim().toLowerCase() === envUsername.toLowerCase() ||
    Boolean(envEmail && identifier.trim().toLowerCase() === envEmail.toLowerCase());
  if (envPassword && matchesEnvIdentifier && password === envPassword) return true;

  const account = await readAdminAccount();
  if (!account) return false;
  const matchesIdentifier =
    identifier.trim().toLowerCase() === account.username.toLowerCase() ||
    identifier.trim().toLowerCase() === account.email.toLowerCase();
  if (!matchesIdentifier) return false;
  const actual = Buffer.from(hashPassword(password, account.salt), "hex");
  const expected = Buffer.from(account.passwordHash, "hex");
  return actual.length === expected.length && timingSafeEqual(actual, expected);
}

export function getLoginRateLimit(identifier: string) {
  const key = identifier.trim().toLowerCase();
  const state = loginAttempts.get(key);
  if (!state) return 0;
  const now = Date.now();
  if (state.blockedUntil > now) return Math.ceil((state.blockedUntil - now) / 1000);
  if (now - state.windowStartedAt > 15 * 60 * 1000) loginAttempts.delete(key);
  return 0;
}

export function recordLoginFailure(identifier: string) {
  const key = identifier.trim().toLowerCase();
  const now = Date.now();
  const state = loginAttempts.get(key);
  if (!state || now - state.windowStartedAt > 15 * 60 * 1000) {
    loginAttempts.set(key, { count: 1, windowStartedAt: now, blockedUntil: 0 });
    return;
  }
  const count = state.count + 1;
  loginAttempts.set(key, {
    count,
    windowStartedAt: state.windowStartedAt,
    blockedUntil: count >= 5 ? now + 15 * 60 * 1000 : 0,
  });
}

export function clearLoginFailures(identifier: string) {
  loginAttempts.delete(identifier.trim().toLowerCase());
}

export async function updateAdminCredentials(input: {
  username?: string;
  email?: string;
  password?: string;
}) {
  const account = await readAdminAccount();
  if (!account) throw new Error("Admin account is not configured.");
  if (input.username !== undefined) account.username = input.username.trim();
  if (input.email !== undefined) account.email = input.email.trim().toLowerCase();
  if (input.password !== undefined) {
    account.salt = randomBytes(32).toString("hex");
    account.passwordHash = hashPassword(input.password, account.salt);
  }
  await writeJsonToStorage(CLOUD_ACCOUNT_PATH, ACCOUNT_FILE, account);
  return { username: account.username, email: account.email };
}

export async function createEmailVerificationCode(targetEmail: string) {
  const now = Date.now();
  const state = (await readJsonFromStorage<VerificationState>(
    CLOUD_VERIFICATION_PATH,
    VERIFICATION_FILE,
  )) ?? { codeHash: "", salt: "", expiresAt: 0, attemptsLeft: 0, sentAt: [] };

  const recentSends = state.sentAt.filter((sentAt) => now - sentAt < 15 * 60 * 1000);
  const lastSentAt = recentSends[recentSends.length - 1];
  if (lastSentAt && now - lastSentAt < 60 * 1000) {
    return { error: "Please wait a minute before requesting another code." };
  }
  if (recentSends.length >= 5) {
    return { error: "Too many verification codes requested. Try again in 15 minutes." };
  }

  const code = String(randomInt(0, 1_000_000)).padStart(6, "0");
  const salt = randomBytes(24).toString("hex");
  await writeJsonToStorage(CLOUD_VERIFICATION_PATH, VERIFICATION_FILE, {
    codeHash: createHash("sha256").update(`${salt}:${code}`).digest("hex"),
    salt,
    expiresAt: now + 10 * 60 * 1000,
    attemptsLeft: 5,
    sentAt: [...recentSends, now],
    targetEmail: targetEmail.toLowerCase(),
  } satisfies VerificationState);
  return { code };
}

export async function verifyEmailCode(code: string, targetEmail: string) {
  const state = await readJsonFromStorage<VerificationState>(
    CLOUD_VERIFICATION_PATH,
    VERIFICATION_FILE,
  );
  if (!state) return false;

  if (state.expiresAt < Date.now() || state.attemptsLeft <= 0) {
    await writeJsonToStorage(CLOUD_VERIFICATION_PATH, VERIFICATION_FILE, {
      ...state,
      codeHash: "",
      attemptsLeft: 0,
    });
    return false;
  }
  if (state.targetEmail !== targetEmail.toLowerCase()) return false;

  const submitted = createHash("sha256").update(`${state.salt}:${code}`).digest();
  const expected = Buffer.from(state.codeHash, "hex");
  const matches = submitted.length === expected.length && timingSafeEqual(submitted, expected);
  if (matches) {
    await writeJsonToStorage(CLOUD_VERIFICATION_PATH, VERIFICATION_FILE, {
      ...state,
      codeHash: "",
      attemptsLeft: 0,
    });
    return true;
  }
  await writeJsonToStorage(CLOUD_VERIFICATION_PATH, VERIFICATION_FILE, {
    ...state,
    attemptsLeft: state.attemptsLeft - 1,
  });
  return false;
}

export function createSession(role = "Super Admin") {
  const secret = getSessionSecret();
  if (!secret || secret.length < 32) {
    throw new Error(
      "Admin session security is not configured. Set ADMIN_SESSION_SECRET to at least 32 characters.",
    );
  }
  const payload = JSON.stringify({
    role,
    iat: Date.now(),
    exp: Date.now() + 1000 * 60 * 60 * 8,
  });
  const encoded = encodeBase64UrlUtf8(payload);
  const sig = createHmac("sha256", secret).update(encoded).digest("base64url");
  return `${encoded}.${sig}`;
}

export function invalidateAdminSessions() {
  revokedAfterTimestamp.value = Date.now();
}

export function getSession(request: Request) {
  const secret = getSessionSecret();
  if (!secret || secret.length < 32) return null;
  const cookie = request.headers.get("cookie") || "";
  const match = cookie.match(/(?:^|;\s*)admin_session=([^;]+)/);
  const token = match?.[1];
  if (!token) return null;
  const parts = token.split(".");
  if (parts.length !== 2) return null;
  const encoded = parts[0];
  const sig = parts[1];
  if (!encoded || !sig) return null;
  const expectedSig = createHmac("sha256", secret).update(encoded).digest("base64url");
  if (sig !== expectedSig) return null;

  try {
    const data = JSON.parse(decodeBase64UrlUtf8(encoded)) as {
      role: string;
      iat: number;
      exp: number;
    };
    if (data.exp < Date.now() || data.iat < revokedAfterTimestamp.value) return null;
    return { role: data.role, expires: data.exp };
  } catch {
    return null;
  }
}

export function hashResetToken(token: string) {
  return createHash("sha256").update(token).digest("hex");
}
