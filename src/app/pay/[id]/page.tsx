import { cookies } from "next/headers";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { InvoiceView, type PayState } from "@/components/order/InvoiceView";
import { LoadingBlock } from "@/components/site/Loading";
import { Button } from "@/components/site/ui";
import { site } from "@/lib/content";
import { amountDue, erpReady, getErpInvoice, isInvoiceId, payableOnline, type ErpInvoice } from "@/lib/erp";
import { PAY_COOKIE, gatewayReady, pgw } from "@/lib/pgw";

export const metadata = { title: "Pay an invoice", robots: { index: false, follow: false } };

type Props = { params: Promise<{ id: string }>; searchParams: Promise<Record<string, string | string[] | undefined>> };

/** The link we send to a client: /pay/<invoice id from the ERP>. */
export default async function Pay({ params, searchParams }: Props) {
  const id = (await params).id.toLowerCase();
  if (!isInvoiceId(id)) notFound();
  return <div className="glass-rise pt-(--header)"><Suspense fallback={<LoadingBlock label="Opening your invoice" className="min-h-[80vh]" />}><Invoice id={id} searchParams={searchParams} /></Suspense></div>;
}

async function Invoice({ id, searchParams }: { id: string; searchParams: Props["searchParams"] }) {
  const { from } = await searchParams;
  let v: ErpInvoice | null = null;
  try {
    if (!erpReady()) throw new Error("ERP_API_URL or ERP_API_KEY is missing");
    v = await getErpInvoice(id);
  } catch (error) {
    console.error("pay page:", error);
    return <Message title="We cannot open this invoice right now" text={`Nothing is wrong with your link. Try again in a few minutes, or write to ${site.email}.`} action={<Button href={`/pay/${id}`} prefetch={false}>Try again</Button>} />;
  }
  if (!v) return <Message title="We could not find this invoice" text={`Check that you copied the whole link. If it still does not open, write to ${site.email} and we will send a new one.`} action={<Button href="/contact">Contact us</Button>} />;

  const due = amountDue(v);
  const state: PayState = due === 0 ? "paid" : (await paidAtGateway(v)) || from === "success" ? "waiting" : from === "cancel" || from === "fail" ? from : "due";
  return <InvoiceView state={state} invoice={{ id, uid: v.uid, subtotal: v.subtotal, tax: v.tax_amount, discount: v.discount_amount, total: v.total, paid: v.paid_amount, due, currency: v.currency, dueDate: v.due_date?.slice(0, 10) ?? null, online: payableOnline(v), lines: v.lines }} />;
}

/** True when this browser's last payment went through and the ERP has not recorded it yet. */
async function paidAtGateway(v: ErpInvoice) {
  const [saved, before, uid] = ((await cookies()).get(PAY_COOKIE)?.value ?? "").split("~");
  // Once the ERP records the payment, what was paid before no longer matches.
  if (saved !== v.id.toLowerCase() || before !== String(v.paid_amount) || !uid || !gatewayReady()) return false;
  try {
    return (await pgw().getInvoiceStatus(encodeURIComponent(uid))).status.toLowerCase() === "paid";
  } catch {
    return false;
  }
}

const Message = ({ title, text, action }: { title: string; text: string; action: React.ReactNode }) => (
  <div className="wrap flex min-h-[80vh] flex-col items-start justify-center py-14"><h1 className="t-page max-w-[18ch]">{title}</h1><p className="t-lead mb-8 mt-5 max-w-[38rem]">{text}</p>{action}</div>
);
