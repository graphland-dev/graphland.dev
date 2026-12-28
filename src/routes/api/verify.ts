import { createFileRoute } from "@tanstack/react-router";
import { notAllowed } from "@/lib/only-post.server";

/** The form on /verify posts here, so it also works before any script has loaded. */
export const Route = createFileRoute("/api/verify")({
  server: {
    handlers: {
      ANY: notAllowed,
      POST: async ({ request }) => {
        const data = await request.formData().catch(() => null);
        const id = String(data?.get("id") ?? "").trim().toUpperCase().slice(0, 40);
        return new Response(null, { status: 303, headers: { Location: id ? `/emp/${encodeURIComponent(id)}` : "/verify" } });
      },
    },
  },
});
