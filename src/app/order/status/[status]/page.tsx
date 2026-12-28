import { cookies } from "next/headers";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import type { InvoiceData } from "@/components/order/InvoiceButton";
import { OrderResult } from "@/components/order/OrderResult";
import { LoadingBlock } from "@/components/site/Loading";
import { getPackage, longDate, site } from "@/lib/content";
import { ORDER_COOKIE, fromGateway, gatewayReady, pgw, readOrderCookie } from "@/lib/pgw";

export const metadata = { title: "Your order", robots: { index: false, follow: false } };

type Props = { params: Promise<{ status: string }>; searchParams: Promise<Record<string, string | string[] | undefined>> };
const one = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v) ?? "";
const text = (row: unknown, key: string) => { const v = (row as Record<string, unknown> | null)?.[key]; return typeof v === "string" && v.trim() ? v : null; };

/** The buyer returns here from the gateway. What the page says comes from the gateway, not from the address. */
export default async function OrderStatus({ params, searchParams }: Props) {
  const { status } = await params;
  if (!["success", "cancel", "fail"].includes(status)) notFound();
  return <div className="glass-rise pt-(--header)"><Suspense fallback={<LoadingBlock label="Checking your payment" className="min-h-[80vh]" />}><Result status={status} searchParams={searchParams} /></Suspense></div>;
}

async function Result({ status, searchParams }: { status: string; searchParams: Props["searchParams"] }) {
  const query = await searchParams;
  // Invoices made before this version of the site call the reference `invoice`.
  const ref = one(query.ref);
  const saved = readOrderCookie((await cookies()).get(ORDER_COOKIE)?.value);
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
  const state = invoice?.status === "paid" ? "paid" : status === "success" ? "waiting" : (status as "cancel" | "fail");
  return <OrderResult state={state} reference={ref || one(query.invoice)} packageName={pack?.name} invoice={invoice} again={pack ? `/order?package=${pack.slug}` : "/order"} />;
}
