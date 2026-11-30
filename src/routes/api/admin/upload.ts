import { createFileRoute } from "@tanstack/react-router";
import { randomUUID } from "node:crypto";
import { getSession } from "@/lib/admin-auth";
import { getSupabaseAdminClient } from "@/lib/supabase-server";

const MAX_FILE_SIZE = 5 * 1024 * 1024;
const allowedTypes = new Set(["image/jpeg", "image/png", "image/webp", "image/gif", "image/avif"]);

export const Route = createFileRoute("/api/admin/upload")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        if (!getSession(request)) return Response.json({ error: "Unauthorized" }, { status: 401 });
        let client;
        try {
          client = getSupabaseAdminClient();
        } catch (error) {
          return Response.json(
            {
              error: error instanceof Error ? error.message : "Supabase storage is not configured.",
            },
            { status: 503 },
          );
        }

        const formData = await request.formData();
        const files = formData.getAll("files");
        if (
          files.length === 0 ||
          files.length > 3 ||
          files.some((file) => !(file instanceof File))
        ) {
          return Response.json(
            { error: "Choose between one and three image files." },
            { status: 400 },
          );
        }
        const uploadedUrls: string[] = [];
        for (const entry of files) {
          if (
            !(entry instanceof File) ||
            !allowedTypes.has(entry.type) ||
            entry.size > MAX_FILE_SIZE
          ) {
            return Response.json(
              { error: "Images must be JPG, PNG, WebP, GIF or AVIF files up to 5 MB each." },
              { status: 400 },
            );
          }
          const extension =
            entry.name
              .split(".")
              .pop()
              ?.toLowerCase()
              .replace(/[^a-z0-9]/g, "") || "img";
          const path = `${randomUUID()}.${extension}`;
          const { error } = await client.storage.from("product-images").upload(path, entry, {
            contentType: entry.type,
            upsert: false,
          });
          if (error) {
            return Response.json(
              { error: `Image upload failed: ${error.message}` },
              { status: 502 },
            );
          }
          uploadedUrls.push(
            client.storage.from("product-images").getPublicUrl(path).data.publicUrl,
          );
        }
        return Response.json({ urls: uploadedUrls });
      },
    },
  },
});
