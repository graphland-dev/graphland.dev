import { Art } from "@/components/glass/Art";
import { Button, More } from "@/components/site/ui";
import { longDate, site } from "@/lib/content";
import { PayButton } from "./PayButton";

export type PayState = "due" | "cancel" | "fail" | "waiting" | "paid";
export interface PayInvoice { id: string; uid: string; subtotal: number; tax: number; discount: number; total: number; paid: number; due: number; currency: string; dueDate: string | null; online: boolean; lines: { description: string; quantity: number; amount: number }[] }

const VIEWS: Record<PayState, { art: string; title: string; text: string }> = {
  due: { art: "invoice", title: "Your invoice from Graphland", text: "Check the items, then pay by card, mobile wallet or bank." },
  cancel: { art: "invoice", title: "You cancelled the payment", text: "Nothing was charged. You can pay whenever you are ready." },
  fail: { art: "invoice", title: "The payment did not go through", text: `You can try again with another method. If money left your account, write to ${site.email} with the invoice number.` },
  waiting: { art: "clock", title: "We are confirming your payment", text: `This usually takes a minute. Please do not pay again. If this page still says so later, write to ${site.email} with the invoice number.` },
  paid: { art: "paid", title: "This invoice is paid, thank you", text: "Nothing more is due. You can keep this page as a record." },
};

/** What a client sees at /pay/<invoice id>. `preview` is for the design system. */
export function InvoiceView({ state, invoice: v, preview }: { state: PayState; invoice: PayInvoice; preview?: boolean }) {
  const Title = preview ? "h3" : "h1";
  const view = VIEWS[state];
  const sum = (n: number) => `${n < 0 ? "−" : ""}${v.currency} ${new Intl.NumberFormat("en-US", { minimumFractionDigits: Number.isInteger(n) ? 0 : 2, maximumFractionDigits: 2 }).format(Math.abs(n))}`;
  const settled = state === "paid";
  const open = !settled && state !== "waiting";
  const rows = [["Subtotal", v.subtotal, v.tax || v.discount], ["Discount", -v.discount, v.discount], ["VAT", v.tax, v.tax], ["Total", v.total, true], ["Already paid", -v.paid, v.paid && !settled]] as const;
  return (
    <div className={`wrap grid items-center gap-x-16 gap-y-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,480px)] ${preview ? "py-10" : "py-14 lg:min-h-[80vh] lg:py-20"}`}>
      <div>
        <Art name={view.art} size={150} className="h-auto w-[104px] lg:w-[150px]" />
        <Title className={`${preview ? "t-section" : "t-page"} mt-7 max-w-[16ch]`}>{view.title}</Title>
        <p className="t-lead mt-5 max-w-[34rem]">{view.text}</p>
        <div className="mt-7"><More href="/contact">Ask about this invoice</More></div>
      </div>
      <section aria-label={`Invoice ${v.uid}`} className="rounded-[24px] bg-white p-6 ring-1 ring-lime-700/10 sm:p-8">
        <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1"><p className="t-card break-all">{v.uid}</p>{v.dueDate && open ? <p className="text-[15px] text-gray-500">Due {longDate(v.dueDate)}</p> : null}</div>
        <ul className="mt-5 grid gap-3 border-t pt-5 text-[15px]">
          {v.lines.map((l, i) => <li key={i} className="flex justify-between gap-6"><span className="min-w-0 break-words">{l.description}{l.quantity !== 1 ? <span className="text-gray-500"> × {l.quantity}</span> : null}</span><span className="whitespace-nowrap font-medium text-gray-900 tabular-nums">{sum(l.amount)}</span></li>)}
        </ul>
        <dl className="mt-5 grid gap-3 border-t pt-5 text-[15px] tabular-nums">
          {rows.filter(([, , show]) => show).map(([k, n]) => <div key={k} className="flex justify-between gap-6"><dt>{k}</dt><dd className="whitespace-nowrap font-medium text-gray-900">{sum(n)}</dd></div>)}
          <div className="mt-2 flex flex-wrap items-baseline justify-between gap-x-4 rounded-2xl bg-lime-100 px-4 py-3 text-ink"><dt className="font-medium">{settled ? "Paid" : state === "waiting" ? "Being confirmed" : "To pay now"}</dt><dd className="text-[26px] font-medium tracking-[-0.03em]">{sum(settled ? v.total : v.due)}</dd></div>
        </dl>
        {open && v.online ? <><PayButton id={v.id} label={`Pay ${sum(v.due)}`} /><p className="mt-4 text-[13px] text-gray-500">You pay on the Graphland payment page. This site never sees your card details.</p></> : null}
        {open && !v.online ? <p className="mt-5 text-[15px]">This invoice cannot be paid online. Write to <a className="link" href={`mailto:${site.email}`}>{site.email}</a> and we will send you the bank details.</p> : null}
        {state === "waiting" ? <Button href={`/pay/${v.id}?from=success`} tone="ink" className="mt-6 w-full" prefetch={false}>Check again</Button> : null}
      </section>
    </div>
  );
}
