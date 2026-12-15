import { createFileRoute } from "@tanstack/react-router";
import { getSession } from "@/lib/admin-auth";
import { readStore } from "@/lib/admin-store";
import { parseProductFile } from "@/lib/universal-product-importer";

export const Route = createFileRoute("/api/admin/products/parse")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        if (!getSession(request)) return Response.json({ error: "Unauthorized" }, { status: 401 });
        const formData = await request.formData();
        const file = formData.get("file");
        if (!(file instanceof File)) {
          return Response.json({ error: "Choose a product file to import." }, { status: 400 });
        }
        try {
          const store = await readStore();
          return Response.json(await parseProductFile(file, store.categories, store.brands));
        } catch (error) {
          return Response.json(
            { error: error instanceof Error ? error.message : "Unable to parse product file." },
            { status: 400 },
          );
        }
      },
    },
  },
});
