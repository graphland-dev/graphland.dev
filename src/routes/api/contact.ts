import { createFileRoute } from "@tanstack/react-router";
import { notAllowed } from "@/lib/only-post.server";
import { site } from "@/lib/content";
import { contactSchema, fieldErrors } from "@/lib/order-schema";

/** Passes a message from the contact form to the team's workflow. */
async function post(request: Request) {
  const parsed = contactSchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return Response.json({ error: "Please check the marked fields.", fields: fieldErrors(parsed.error) }, { status: 400 });
  const m = parsed.data;
  if (m.website) return Response.json({ ok: true });

  const url = process.env.CONTACT_WEBHOOK_URL;
  const failed = () => Response.json({ error: `Your message could not be sent. Please write to ${site.email} instead.` }, { status: 502 });
  if (!url) {
    console.error("contact: CONTACT_WEBHOOK_URL is not set");
    return failed();
  }
  try {
    const response = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-api-key": process.env.CONTACT_WEBHOOK_KEY ?? "" },
      body: JSON.stringify({ customerName: m.name, customerEmail: m.email, companyName: m.company, budget: m.budget, message: m.topic ? `[${m.topic}] ${m.message}` : m.message }),
      signal: AbortSignal.timeout(12_000),
    });
    if (!response.ok) throw new Error(`webhook answered ${response.status}`);
    return Response.json({ ok: true });
  } catch (error) {
    console.error("contact:", error);
    return failed();
  }
}

export const Route = createFileRoute("/api/contact")({ server: { handlers: { ANY: notAllowed, POST: ({ request }) => post(request) } } });
