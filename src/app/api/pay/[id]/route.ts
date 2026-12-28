import { ApiError } from "@graphland/pgw-merchant";
import { NextResponse } from "next/server";
import { site } from "@/lib/content";
import { amountDue, erpReady, getErpInvoice, isInvoiceId, payableOnline } from "@/lib/erp";
import { PAY_COOKIE, gatewayReady, pgw, toGateway } from "@/lib/pgw";

/** Opens the payment page for an ERP invoice. The amount is read from the ERP here, never from the browser. */
export async function POST(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const id = (await params).id.toLowerCase();
  const problem = (error: string, status: number) => NextResponse.json({ error }, { status });
  if (!isInvoiceId(id)) return problem("We could not find this invoice.", 404);
  if (!erpReady() || !gatewayReady()) return problem(`Online payment is not available right now. Write to ${site.email}.`, 503);
  const origin = process.env.NODE_ENV === "production" ? (process.env.NEXT_PUBLIC_SITE_URL || site.url) : new URL(request.url).origin;
  const page = (from: string) => new URL(`/pay/${id}?from=${from}`, origin).toString();

  try {
    const invoice = await getErpInvoice(id);
    if (!invoice) return problem("We could not find this invoice.", 404);
    // Nothing left to pay: the page itself says so once it is opened again.
    if (amountDue(invoice) === 0) return NextResponse.json({ url: page("success") });
    if (!payableOnline(invoice)) return problem(`This invoice cannot be paid online. Write to ${site.email}.`, 409);

    const made = await pgw().createInvoice({
      // One gateway invoice for each amount still due. Paying the same one twice is refused by the gateway.
      identifier: `ERP-${id}-${invoice.paid_amount}`,
      amount: toGateway(amountDue(invoice)),
      currency: "BDT",
      // The gateway shows its invoices without a login, so the customer's name stays out of this.
      description: `Invoice ${invoice.uid}`,
      successUrl: page("success"), cancelUrl: page("cancel"), failUrl: page("fail"),
      webhookUrls: [new URL("/api/pay/webhook", origin).toString()],
      metadata: { erp_invoice_id: id, erp_invoice_uid: invoice.uid, source: "graphland.dev/pay" },
    });
    if (!made.paymentUrl) throw new Error("no payment url");
    const response = NextResponse.json({ url: made.paymentUrl });
    response.cookies.set(PAY_COOKIE, `${id}~${invoice.paid_amount}~${made.invoiceUID}`, { httpOnly: true, sameSite: "lax", secure: process.env.NODE_ENV === "production", path: "/pay", maxAge: 60 * 60 * 24 * 7 });
    return response;
  } catch (error) {
    // Already paid at the gateway, and the ERP has not recorded it yet.
    if (error instanceof ApiError && error.statusCode === 409) return NextResponse.json({ url: page("success") });
    console.error("pay:", error instanceof ApiError ? `gateway ${error.statusCode}` : error);
    return problem(`The payment page could not be opened. Nothing was charged. Try again, or write to ${site.email}.`, 502);
  }
}
