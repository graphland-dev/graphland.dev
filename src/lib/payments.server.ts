import { getCookie } from "@tanstack/react-start/server";
import type { InvoiceData } from "@/components/order/InvoiceButton";
import type { OrderState } from "@/components/order/OrderResult";
import type { PayInvoice, PayState } from "@/components/order/InvoiceView";
import { longDate, site } from "./content";
import { getPackage } from "./content.server";
import { amountDue, erpReady, getErpInvoice, payableOnline, type ErpInvoice } from "./erp.server";
import { ORDER_COOKIE, PAY_COOKIE, fromGateway, gatewayReady, pgw, readOrderCookie } from "./pgw.server";

/* What the two payment pages show. Both read a cookie, so call them while the request is being answered. */

export type PayView = { state: PayState; invoice: PayInvoice } | { problem: "unavailable" | "missing" };

/** An ERP invoice and where its payment stands. `from` is what the gateway's return address says. */
export async function payView(id: string, from: string | undefined): Promise<PayView> {
  const cookie = getCookie(PAY_COOKIE) ?? "";
  let v: ErpInvoice | null = null;
  try {
    if (!erpReady()) throw new Error("ERP_API_URL or ERP_API_KEY is missing");
    v = await getErpInvoice(id);
  } catch (error) {
    console.error("pay page:", error);
    return { problem: "unavailable" };
  }
  if (!v) return { problem: "missing" };

  const due = amountDue(v);
  const state: PayState = due === 0 ? "paid" : (await paidAtGateway(v, cookie)) || from === "success" ? "waiting" : from === "cancel" || from === "fail" ? from : "due";
  return { state, invoice: { id, uid: v.uid, subtotal: v.subtotal, tax: v.tax_amount, discount: v.discount_amount, total: v.total, paid: v.paid_amount, due, currency: v.currency, dueDate: v.due_date?.slice(0, 10) ?? null, online: payableOnline(v), lines: v.lines } };
}

/** True when this browser's last payment went through and the ERP has not recorded it yet. */
async function paidAtGateway(v: ErpInvoice, cookie: string) {
  const [saved, before, uid] = cookie.split("~");
  // Once the ERP records the payment, what was paid before no longer matches.
  if (saved !== v.id.toLowerCase() || before !== String(v.paid_amount) || !uid || !gatewayReady()) return false;
  try {
    return (await pgw().getInvoiceStatus(encodeURIComponent(uid))).status.toLowerCase() === "paid";
  } catch {
    return false;
  }
}

const text = (row: unknown, key: string) => { const v = (row as Record<string, unknown> | null)?.[key]; return typeof v === "string" && v.trim() ? v : null; };

export interface OrderView { state: OrderState; reference: string; packageName?: string; invoice: InvoiceData | null; again: string }

/** The buyer is back from the gateway. What the page says comes from the gateway, not from the address. */
export async function orderView(status: string, query: { ref?: string; invoice?: string }): Promise<OrderView> {
  const ref = query.ref ?? "";
  const saved = readOrderCookie(getCookie(ORDER_COOKIE));
  const mine = saved && saved.ref === ref ? saved : null;

  let invoice: InvoiceData | null = null;
  if (mine && gatewayReady()) {
    try {
      const { invoice: v, client } = await pgw().getInvoice(mine.uid);
      invoice = {
        id: v.id, ref: mine.ref, status: String(v.status).toLowerCase(), amount: fromGateway(Number(v.amount)), currency: v.currency,
        description: v.description ?? null, name: text(v.customer, "name"), email: text(v.customer, "email"), phone: text(v.customer, "phone"),
        issuer: client.displayName || site.name, date: longDate(new Date().toISOString().slice(0, 10)),
      };
    } catch (error) {
      console.error("order status:", error);
    }
  }
  const pack = mine ? getPackage(mine.pack) : null;
  return {
    state: invoice?.status === "paid" ? "paid" : status === "success" ? "waiting" : (status as "cancel" | "fail"),
    // Invoices made before this version of the site call the reference `invoice`.
    reference: ref || (query.invoice ?? ""),
    packageName: pack?.name, invoice, again: pack ? `/order?package=${pack.slug}` : "/order",
  };
}
