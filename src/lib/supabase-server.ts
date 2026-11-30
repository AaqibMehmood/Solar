import "dotenv/config";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";

const url = process.env["VITE_SUPABASE_URL"];
const anonKey = process.env["VITE_SUPABASE_ANON_KEY"];
const serviceRoleKey = process.env["SUPABASE_SERVICE_ROLE_KEY"];

export function getSupabaseServerClient(): SupabaseClient | null {
  if (!url || !anonKey) return null;
  return createClient(url, serviceRoleKey || anonKey, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
}

export function getSupabaseAdminClient(): SupabaseClient {
  if (!url || !serviceRoleKey) {
    throw new Error(
      "Supabase admin access is not configured. Set VITE_SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY on the server.",
    );
  }
  return createClient(url, serviceRoleKey, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
}

export function getSupabaseServerConfigWarning() {
  if (!url || !anonKey) {
    return "Supabase is not configured. Set VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY.";
  }
  if (!serviceRoleKey) {
    return "Supabase admin writes are disabled. Set SUPABASE_SERVICE_ROLE_KEY as a server-only environment variable.";
  }
  return null;
}
