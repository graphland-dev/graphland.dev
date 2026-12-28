import { ApiError } from "@graphland/pgw-merchant";
import { NextResponse } from "next/server";
import { getPackage, money, prebookAmount, site } from "@/lib/content";
import { fieldErrors, orderSchema } from "@/lib/order-schema";
import { ORDER_COOKIE, gatewayReady, pgw, toGateway, type OrderCookie } from "@/lib/pgw";

/** Books a package: the price comes from the content folder, never from the browser. */
export async function POST(request: Request) {
  const body: unknown = await request.json().catch(() => null);
  const parsed = orderSchema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ error: "Please check the marked fields.", fields: fieldErrors(parsed.error) }, { status: 400 });
  const order = parsed.data;
  const pack = getPackage(order.package);
  if (!pack) return NextResponse.json({ error: "We no longer offer that package. Please choose another one." }, { status: 404 });
  if (!gatewayReady()) return NextResponse.json({ error: `Online payment is not available right now. Write to ${site.email} and we will book it for you.` }, { status: 503 });

  const hours = pack.unit === "hour" ? order.hours : 1;
  const total = pack.price * hours;
  const due = prebookAmount({ price: total });
  const ref = `GL-${crypto.randomUUID().replaceAll("-", "").slice(0, 12).toUpperCase()}`;
  // The gateway sends the buyer back here. Local development keeps its own address.
  const here = new URL(request.url);
  const origin = process.env.NODE_ENV === "production" ? (process.env.NEXT_PUBLIC_SITE_URL || site.url) : here.origin;
  const back = (status: string) => new URL(`/order/status/${status}?ref=${ref}`, origin).toString();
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
    const response = NextResponse.json({ ref, paymentUrl: invoice.paymentUrl });
    response.cookies.set(ORDER_COOKIE, JSON.stringify({ ref, uid: invoice.invoiceUID, pack: pack.slug } satisfies OrderCookie), {
      httpOnly: true, sameSite: "lax", secure: process.env.NODE_ENV === "production", path: "/order", maxAge: 60 * 60 * 24 * 30,
    });
    return response;
  } catch (error) {
    console.error("order: gateway", error instanceof ApiError ? error.statusCode : error);
    return NextResponse.json({ error: `The payment page could not be opened. Nothing was charged. Try again, or write to ${site.email}.` }, { status: 502 });
  }
}
