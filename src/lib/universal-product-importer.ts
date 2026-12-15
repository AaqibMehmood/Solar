import { randomUUID } from "node:crypto";
import * as mammoth from "mammoth";
import * as pdfjs from "pdfjs-dist/legacy/build/pdf.mjs";
import * as XLSX from "@e965/xlsx";
import { readStore, writeStore, type AdminProduct } from "@/lib/admin-store";

export type ProductImportDraft = {
  name: string;
  categoryRaw: string;
  brandRaw: string;
  model: string;
  sku: string;
  summary: string;
  description: string;
  regularPriceRaw: string;
  dealPriceRaw: string;
  onDealRaw: string;
  categoryId?: string;
  brandId?: string;
};

type Store = Awaited<ReturnType<typeof readStore>>;
type ImportableCategory = Store["categories"][number];
type ImportableBrand = Store["brands"][number];

const fieldAliases: Record<keyof Omit<ProductImportDraft, "categoryId" | "brandId">, string[]> = {
  name: ["name", "product", "product name", "title", "item"],
  categoryRaw: ["category", "product category", "type"],
  brandRaw: ["brand", "manufacturer", "vendor"],
  model: ["model", "model number", "model no", "part number"],
  sku: ["sku", "product sku", "item code", "product code"],
  summary: ["summary", "short description", "brief"],
  description: ["description", "long description", "details", "features"],
  regularPriceRaw: ["regular price", "price", "list price", "original price"],
  dealPriceRaw: ["deal price", "sale price", "discount price", "offer price"],
  onDealRaw: ["on deal", "on sale", "deal", "sale", "discounted"],
};

function normalizedKey(value: string) {
  return value
    .toLowerCase()
    .replace(/[\u00a0]/g, " ")
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

function slugify(value: string) {
  return normalizedKey(value).replace(/\s+/g, "-");
}

function emptyDraft(): ProductImportDraft {
  return {
    name: "",
    categoryRaw: "",
    brandRaw: "",
    model: "",
    sku: "",
    summary: "",
    description: "",
    regularPriceRaw: "",
    dealPriceRaw: "",
    onDealRaw: "",
  };
}

function draftFromRecord(record: Record<string, unknown>): ProductImportDraft {
  const draft = emptyDraft();
  for (const [rawKey, rawValue] of Object.entries(record)) {
    const key = normalizedKey(rawKey);
    const value = rawValue === null || rawValue === undefined ? "" : String(rawValue).trim();
    const target = (Object.keys(fieldAliases) as (keyof typeof fieldAliases)[]).find((field) =>
      fieldAliases[field].some((alias) => normalizedKey(alias) === key),
    );
    if (target) draft[target] = value;
  }
  return draft;
}

function parseKeyValueText(text: string): ProductImportDraft[] {
  const blocks = text
    .split(/^\s*-{3,}\s*$/m)
    .map((block) => block.trim())
    .filter(Boolean);
  const drafts = blocks.map((block) => {
    const record: Record<string, string> = {};
    for (const line of block.split(/\r?\n/)) {
      const match = line.match(/^\s*([^:=\t]+?)\s*(?::|=|\t)\s*(.*?)\s*$/);
      if (match?.[1] && match[2] !== undefined) record[match[1]] = match[2];
    }
    return draftFromRecord(record);
  });
  return drafts.filter((draft) => draft.name);
}

function parseTabularFile(data: ArrayBuffer): ProductImportDraft[] {
  const workbook = XLSX.read(data, { type: "array", raw: false });
  const sheet = workbook.Sheets[workbook.SheetNames[0] ?? ""];
  if (!sheet) return [];
  const rows = XLSX.utils.sheet_to_json<unknown[]>(sheet, {
    header: 1,
    defval: "",
    raw: false,
  });
  const nonEmptyRows = rows.filter((row) => row.some((cell) => String(cell ?? "").trim()));
  if (!nonEmptyRows.length) return [];

  const firstRow = (nonEmptyRows[0] ?? []).map((cell) => String(cell ?? "").trim());
  const hasNameHeader = firstRow.some((header) =>
    fieldAliases.name.some((alias) => normalizedKey(alias) === normalizedKey(header)),
  );
  const headers = hasNameHeader
    ? firstRow
    : [
        "name",
        "category",
        "brand",
        "model",
        "sku",
        "summary",
        "description",
        "regular price",
        "deal price",
        "on deal",
      ];
  const dataRows = hasNameHeader ? nonEmptyRows.slice(1) : nonEmptyRows;
  const drafts = dataRows.map((row) => {
    const record: Record<string, unknown> = {};
    headers.forEach((header, index) => {
      record[header] = row[index] ?? "";
    });
    return draftFromRecord(record);
  });

  return drafts.filter((draft) => draft.name);
}

function matchExisting<T extends { id: string; name?: string; label?: string }>(
  raw: string,
  existing: T[],
): T | undefined {
  const target = normalizedKey(raw);
  if (!target) return undefined;
  const targetSlug = slugify(raw);
  const exact = existing.find((item) => {
    const values = [item.id, item.name, item.label].filter((value): value is string =>
      Boolean(value),
    );
    return values.some((value) => normalizedKey(value) === target || slugify(value) === targetSlug);
  });
  if (exact) return exact;
  return existing.find((item) => {
    const values = [item.id, item.name, item.label].filter((value): value is string =>
      Boolean(value),
    );
    return values.some((value) => {
      const candidate = normalizedKey(value);
      return candidate.includes(target) || target.includes(candidate);
    });
  });
}

function mapDraft(
  draft: ProductImportDraft,
  categories: ImportableCategory[],
  brands: ImportableBrand[],
): ProductImportDraft {
  const category = matchExisting(draft.categoryRaw, categories);
  const brand = matchExisting(draft.brandRaw, brands);
  return {
    ...draft,
    ...(category ? { categoryId: category.id } : {}),
    ...(brand ? { brandId: brand.id } : {}),
  };
}

async function extractPdfText(data: ArrayBuffer) {
  const document = await pdfjs.getDocument({ data: new Uint8Array(data) }).promise;
  const pages: string[] = [];
  for (let pageNumber = 1; pageNumber <= document.numPages; pageNumber += 1) {
    const page = await document.getPage(pageNumber);
    const content = await page.getTextContent();
    pages.push(
      content.items
        .map((item) => {
          if (!("str" in item)) return "";
          return `${item.str}${item.hasEOL ? "\n" : " "}`;
        })
        .join("")
        .trim(),
    );
  }
  return pages.join("\n").trim();
}

export async function parseProductFile(
  file: File,
  categories: ImportableCategory[],
  brands: ImportableBrand[],
): Promise<{ drafts: ProductImportDraft[]; warning?: string }> {
  const extension = file.name.split(".").pop()?.toLowerCase();
  const data = await file.arrayBuffer();
  let drafts: ProductImportDraft[] = [];
  let warning: string | undefined;

  if (extension === "txt") {
    drafts = parseKeyValueText(new TextDecoder().decode(data));
  } else if (extension === "csv" || extension === "xlsx" || extension === "xls") {
    drafts = parseTabularFile(data);
  } else if (extension === "docx") {
    const result = await mammoth.extractRawText({ buffer: Buffer.from(data) });
    drafts = parseKeyValueText(result.value);
  } else if (extension === "pdf") {
    const text = await extractPdfText(data);
    drafts = parseKeyValueText(text);
    if (!text) {
      warning =
        "No selectable text was found in this PDF. It may be a scanned image; run OCR or use a text-based PDF.";
    }
  } else {
    throw new Error("Choose a .txt, .csv, .xlsx, .xls, .docx, or .pdf file.");
  }

  return {
    drafts: drafts.map((draft) => mapDraft(draft, categories, brands)),
    ...(warning ? { warning } : {}),
  };
}

function parsePrice(value: string) {
  if (/price\s+on\s+call|call\s+for\s+price|contact\s+for\s+price/i.test(value)) {
    return { contactForPrice: true };
  }
  const amount = Number(value.replace(/,/g, "").replace(/[^\d.-]/g, ""));
  return Number.isFinite(amount) && amount >= 0 ? { price: amount } : {};
}

function isOnDeal(value: string) {
  return /^(true|yes|y|1|on|sale|deal)$/i.test(value.trim());
}

function getBrandImage(
  brandId: string | undefined,
  brandName: string | undefined,
  brandImages: Record<string, string>,
) {
  for (const key of [brandId, brandName]) {
    if (!key) continue;
    const image =
      brandImages[key] ??
      Object.entries(brandImages).find(
        ([candidate]) => normalizedKey(candidate) === normalizedKey(key),
      )?.[1];
    if (image) return image;
  }
  return "";
}

export function buildAdminProductsFromDrafts(
  drafts: ProductImportDraft[],
  store: Store,
  brandImages: Record<string, string> = {},
): AdminProduct[] {
  const existingSkus = new Set(
    store.products.map((product) => normalizedKey(product.sku ?? "")).filter(Boolean),
  );
  const existingNames = new Set(store.products.map((product) => normalizedKey(product.name)));
  const newProducts: AdminProduct[] = [];

  for (const draft of drafts) {
    const name = draft.name.trim();
    const normalizedName = normalizedKey(name);
    const sku = draft.sku.trim();
    const normalizedSku = normalizedKey(sku);
    if (
      !name ||
      existingNames.has(normalizedName) ||
      (normalizedSku && existingSkus.has(normalizedSku))
    ) {
      continue;
    }

    const brand =
      store.brands.find((item) => item.id === draft.brandId) ??
      matchExisting(draft.brandRaw, store.brands);
    const category =
      store.categories.find((item) => item.id === draft.categoryId) ??
      matchExisting(draft.categoryRaw, store.categories);
    const regular = parsePrice(draft.regularPriceRaw);
    const deal = parsePrice(draft.dealPriceRaw);
    const contactForPrice = Boolean(regular.contactForPrice || deal.contactForPrice);
    const useDealPrice = Boolean(draft.dealPriceRaw.trim()) && isOnDeal(draft.onDealRaw || "yes");
    const image = getBrandImage(
      brand?.id,
      brand?.name ?? (draft.brandRaw.trim() || "Unbranded"),
      brandImages,
    );
    const product: AdminProduct = {
      id: randomUUID(),
      name,
      categoryId: category?.id ?? store.categories[0]?.id ?? "solar-panels",
      ...(brand ? { brandId: brand.id } : {}),
      ...(draft.model.trim() ? { model: draft.model.trim() } : {}),
      ...(sku ? { sku } : {}),
      summary: draft.summary.trim(),
      ...(draft.description.trim() ? { description: draft.description.trim() } : {}),
      specs: [],
      specifications: {},
      ...("price" in regular ? { price: regular.price } : {}),
      ...(useDealPrice && "price" in deal ? { salePrice: deal.price } : {}),
      currency: store.settings.currency || "PKR",
      contactForPrice,
      showPrice: !contactForPrice,
      status: "draft",
      featured: false,
      stock: 0,
      lowStock: 5,
      image,
      gallery: [],
      alt: name,
      tags: [],
      slug: `${slugify(name)}-${randomUUID().slice(0, 8)}`,
    };
    newProducts.push(product);
    existingNames.add(normalizedName);
    if (normalizedSku) existingSkus.add(normalizedSku);
  }

  return newProducts;
}

export async function saveBulkProductsToStore(
  drafts: ProductImportDraft[],
  brandImages: Record<string, string> = {},
) {
  const store = await readStore();
  const products = buildAdminProductsFromDrafts(drafts, store, brandImages);
  if (products.length) {
    store.products = [...products, ...store.products];
    await writeStore(store);
  }
  return {
    products,
    imported: products.length,
    skipped: drafts.length - products.length,
  };
}
