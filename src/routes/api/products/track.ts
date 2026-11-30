import { createFileRoute } from "@tanstack/react-router";
import { getSupabaseServerClient } from "@/lib/supabase-server";

export const Route = createFileRoute("/api/products/track")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        const client = getSupabaseServerClient();
        if (!client)
          return Response.json({ error: "Supabase is not configured." }, { status: 503 });
        const body = (await request.json()) as { productIds?: unknown };
        const productIds = Array.isArray(body.productIds)
          ? [
              ...new Set(
                body.productIds.filter(
                  (id): id is string => typeof id === "string" && id.length <= 128,
                ),
              ),
            ].slice(0, 20)
          : [];
        if (!productIds.length) {
          return Response.json(
            { error: "Provide at least one valid product id." },
            { status: 400 },
          );
        }
        const { error } = await client.rpc("increment_product_search", { product_ids: productIds });
        if (error) return Response.json({ error: error.message }, { status: 502 });
        return Response.json({ updated: productIds.length });
      },
    },
  },
});
