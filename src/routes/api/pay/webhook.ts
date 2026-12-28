import { createFileRoute } from "@tanstack/react-router";
import { notAllowed } from "@/lib/only-post.server";
import { parseWebhookEvent, verifyWebhookSignature, type WebhookEvent } from "@graphland/pgw-merchant";
import { erpReady, isInvoiceId, recordErpPayment } from "@/lib/erp.server";
import { fromGateway } from "@/lib/pgw.server";

/** The gateway reports a payment here and the ERP invoice is marked with it. Any answer but 2xx makes the gateway try again. */
async function post(request: Request) {
  const secret = process.env.GRAPHLAND_PGW_WEBHOOK_SECRET;
  if (!secret || !erpReady()) return Response.json({ error: "Not configured" }, { status: 503 });
  const raw = await request.text();
  const signature = request.headers.get("x-graphland-signature") ?? "", timestamp = request.headers.get("x-graphland-timestamp") ?? "";
  if (!verifyWebhookSignature(raw, { signature, timestamp }, secret)) return Response.json({ error: "Invalid signature" }, { status: 401 });

  let event: WebhookEvent;
  try {
    event = parseWebhookEvent(raw);
  } catch {
    return Response.json({ ignored: true });
  }
  const id = event.data.metadata?.erp_invoice_id;
  if (event.type !== "payment.paid" || typeof id !== "string" || !isInvoiceId(id)) return Response.json({ ignored: true });

  try {
    await recordErpPayment(id, {
      gateway: (event.data.paymentGatewayProvider ?? "PGW").toUpperCase(),
      // The same reference the gateway's own "send to ERP" uses, so one payment is never booked twice.
      tran_id: `PGW-${event.data.clientId}-${event.data.invoiceUID}`,
      val_id: event.data.paymentGatewayTransactionId,
      paid_at: event.createdAt,
      currency: event.data.currency,
      amount: fromGateway(event.data.amount),
    });
    return Response.json({ ok: true });
  } catch (error) {
    console.error("pay webhook:", event.data.invoiceUID, error);
    return Response.json({ error: "ERP did not record the payment" }, { status: 502 });
  }
}

export const Route = createFileRoute("/api/pay/webhook")({ server: { handlers: { ANY: notAllowed, POST: ({ request }) => post(request) } } });
