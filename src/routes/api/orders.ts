import { createFileRoute } from "@tanstack/react-router";
import { notAllowed } from "@/lib/only-post.server";
import { ApiError } from "@graphland/pgw-merchant";
import { privateCookie, siteOrigin } from "@/lib/address.server";
import { money, prebookAmount, site } from "@/lib/content";
import { getPackage } from "@/lib/content.server";
import { fieldErrors, orderSchema } from "@/lib/order-schema";
import { ORDER_COOKIE, gatewayReady, pgw, toGateway, type OrderCookie } from "@/lib/pgw.server";

/** Books a package: the price comes from the content folder, never from the browser. */
async function post(request: Request) {
  const body: unknown = await request.json().catch(() => null);
  const parsed = orderSchema.safeParse(body);
  if (!parsed.success) return Response.json({ error: "Please check the marked fields.", fields: fieldErrors(parsed.error) }, { status: 400 });
  const order = parsed.data;
  const pack = getPackage(order.package);
  if (!pack) return Response.json({ error: "We no longer offer that package. Please choose another one." }, { status: 404 });
  if (!gatewayReady()) return Response.json({ error: `Online payment is not available right now. Write to ${site.email} and we will book it for you.` }, { status: 503 });

  const hours = pack.unit === "hour" ? order.hours : 1;
  const total = pack.price * hours;
  const due = prebookAmount({ price: total });
  const ref = `GL-${crypto.randomUUID().replaceAll("-", "").slice(0, 12).toUpperCase()}`;
  const back = (status: string) => new URL(`/order/status/${status}?ref=${ref}`, siteOrigin(request)).toString();
  const label = pack.unit === "hour" ? `${pack.name}, ${hours} ${hours === 1 ? "hour" : "hours"}` : pack.name;

  try {
    const invoice = await pgw().createInvoice({
      identifier: ref,
      amount: toGateway(due),
      currency: pack.currency,
      description: `1% booking payment for ${label}. Full price ${money(total)}.`,
      customer: { name: order.name, email: order.email, phone: order.phone || undefined },
      successUrl: back("success"),
      cancelUrl: back("cancel"),
      failUrl: back("fail"),
      metadata: { ref, package: pack.slug, hours, total, note: order.note.slice(0, 500), source: "graphland.dev/order" },
    });
    const saved: OrderCookie = { ref, uid: invoice.invoiceUID, pack: pack.slug };
    return Response.json({ ref, paymentUrl: invoice.paymentUrl }, { headers: { "Set-Cookie": privateCookie(ORDER_COOKIE, JSON.stringify(saved), "/order", 30) } });
  } catch (error) {
    console.error("order: gateway", error instanceof ApiError ? error.statusCode : error);
    return Response.json({ error: `The payment page could not be opened. Nothing was charged. Try again, or write to ${site.email}.` }, { status: 502 });
  }
}

export const Route = createFileRoute("/api/orders")({ server: { handlers: { ANY: notAllowed, POST: ({ request }) => post(request) } } });
