import { createFileRoute } from "@tanstack/react-router";
import { getSession } from "@/lib/admin-auth";
import { saveBulkProductsToStore, type ProductImportDraft } from "@/lib/universal-product-importer";

function isProductImportDraft(value: unknown): value is ProductImportDraft {
  if (!value || typeof value !== "object") return false;
  const draft = value as Record<string, unknown>;
  return [
    "name",
    "categoryRaw",
    "brandRaw",
    "model",
    "sku",
    "summary",
    "description",
    "regularPriceRaw",
    "dealPriceRaw",
    "onDealRaw",
  ].every((key) => typeof draft[key] === "string");
}

function isStringRecord(value: unknown): value is Record<string, string> {
  if (value === undefined) return true;
  if (!value || typeof value !== "object" || Array.isArray(value)) return false;
  return Object.values(value).every((entry) => typeof entry === "string");
}

export const Route = createFileRoute("/api/admin/products/import")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        if (!getSession(request)) return Response.json({ error: "Unauthorized" }, { status: 401 });
        let body: unknown;
        try {
          body = await request.json();
        } catch {
          return Response.json({ error: "Invalid import request." }, { status: 400 });
        }
        if (!body || typeof body !== "object") {
          return Response.json({ error: "Invalid import request." }, { status: 400 });
        }
        const payload = body as { drafts?: unknown; brandImages?: unknown };
        if (
          !Array.isArray(payload.drafts) ||
          payload.drafts.length < 2 ||
          !payload.drafts.every(isProductImportDraft) ||
          !isStringRecord(payload.brandImages)
        ) {
          return Response.json(
            { error: "Bulk import requires at least two valid product drafts." },
            { status: 400 },
          );
        }
        try {
          return Response.json(
            await saveBulkProductsToStore(payload.drafts, payload.brandImages ?? {}),
          );
        } catch (error) {
          return Response.json(
            { error: error instanceof Error ? error.message : "Unable to import products." },
            { status: 503 },
          );
        }
      },
    },
  },
});
