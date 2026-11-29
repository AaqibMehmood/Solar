import { createFileRoute } from "@tanstack/react-router";
import { readStore } from "@/lib/admin-store";

export const Route = createFileRoute("/api/public-catalog")({
  server: {
    handlers: {
      GET: async () => {
        const store = await readStore();
        return Response.json(
          {
            products: store.products.filter((p) => p.status === "published"),
            categories: store.categories.filter((c) => c.status === "active"),
            brands: store.brands.filter((b) => b.status === "active"),
            settings: store.settings,
          },
          {
            headers: {
              "Cache-Control": "no-store, max-age=0",
            },
          },
        );
      },
    },
  },
});