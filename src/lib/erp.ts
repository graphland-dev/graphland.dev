import "server-only";
import { z } from "zod";

/**
 * Invoices live in the Graphland ERP. This file is everything the site asks of it:
 *
 *   GET  /public/invoices/:id            the invoice below, or 404. Drafts must answer 404.
 *   POST /public/invoices/:id/payments   records a payment on that invoice. Must be idempotent on (gateway, tran_id).
 *
 * Both take the ERP integration key in X-Api-Key. `id` is the invoice's uuid, never its number:
 * numbers can be guessed, and whoever has the link can open the page.
 */
const base = () => process.env.ERP_API_URL?.trim().replace(/\/+$/, "") ?? "";
export const erpReady = () => Boolean(base() && process.env.ERP_API_KEY);
export const isInvoiceId = (id: string) => /^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i.test(id);

const invoiceSchema = z.object({
  id: z.string(), uid: z.string(), status: z.string(), currency: z.string(),
  subtotal: z.number(), tax_amount: z.number(), discount_amount: z.number(), total: z.number(), paid_amount: z.number(),
  due_date: z.string().nullish(),
  lines: z.array(z.object({ description: z.string(), quantity: z.number(), amount: z.number() })),
});
export type ErpInvoice = z.infer<typeof invoiceSchema>;

const call = (path: string, init?: RequestInit) =>
  fetch(`${base()}${path}`, { ...init, cache: "no-store", signal: AbortSignal.timeout(12_000), headers: { "Content-Type": "application/json", "X-Api-Key": process.env.ERP_API_KEY ?? "" } });

/** The invoice, or null when there is none to show. Throws when the ERP cannot answer. */
export async function getErpInvoice(id: string): Promise<ErpInvoice | null> {
  const response = await call(`/public/invoices/${id}`);
  if (response.status === 404) return null;
  if (!response.ok) throw new Error(`ERP answered ${response.status}`);
  const invoice = invoiceSchema.parse(await response.json());
  return invoice.status === "POSTED" ? invoice : null;
}

export interface ErpPayment { gateway: string; tran_id: string; val_id?: string; paid_at: string; currency: string; amount: number }
export async function recordErpPayment(id: string, payment: ErpPayment) {
  const response = await call(`/public/invoices/${id}/payments`, { method: "POST", body: JSON.stringify(payment) });
  if (!response.ok) throw new Error(`ERP answered ${response.status}`);
}

/** What is left to pay, free of floating point dust. */
export const amountDue = (v: Pick<ErpInvoice, "total" | "paid_amount">) => Math.max(0, Math.round((v.total - v.paid_amount) * 100) / 100);
/** The gateway charges whole units of taka only. */
export const payableOnline = (v: ErpInvoice) => v.currency === "BDT" && amountDue(v) >= 1 && Number.isInteger(amountDue(v));
