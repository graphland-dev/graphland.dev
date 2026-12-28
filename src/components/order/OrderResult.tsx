import { Art } from "@/components/glass/Art";
import { Button, More } from "@/components/site/ui";
import { money, site } from "@/lib/content";
import { InvoiceButton, type InvoiceData } from "./InvoiceButton";

export type OrderState = "paid" | "waiting" | "cancel" | "fail";

const VIEWS: Record<OrderState, { art: string; title: string; text: string }> = {
  paid: { art: "paid", title: "Payment received, your booking is confirmed", text: `Thank you. We will write to you ${site.reply_time} to agree the scope.` },
  cancel: { art: "payment", title: "You cancelled the payment", text: "Nothing was charged. Your place is still free if you want to try again." },
  fail: { art: "settings", title: "The payment did not go through", text: `You can try again with another method. If money left your account, write to ${site.email} with the reference below.` },
  waiting: { art: "clock", title: "We are waiting for the payment to be confirmed", text: `The payment page sent you back, but we cannot confirm the payment here yet. Refresh in a minute. If this does not change, write to ${site.email} and include your reference.` },
};

/** What a buyer sees after the payment page. `preview` is for the design system. */
export function OrderResult({ state, reference, packageName, invoice, again, preview }: { state: OrderState; reference: string; packageName?: string; invoice?: InvoiceData | null; again: string; preview?: boolean }) {
  const Title = preview ? "h3" : "h1";
  const view = VIEWS[state];
  const rows = [["Reference", reference || "Not given"], ["Package", packageName], ["Amount", invoice ? money(invoice.amount) : null], ["Gateway status", invoice?.status], ["Name", invoice?.name], ["Email", invoice?.email]];
  return (
    <div className={`wrap grid items-center gap-x-16 gap-y-10 lg:grid-cols-[1.3fr_0.7fr] ${preview ? "py-10" : "py-14 lg:min-h-[80vh] lg:py-20"}`}>
      <div>
        <Title className={`${preview ? "t-section" : "t-page"} max-w-[18ch]`}>{view.title}</Title>
        <p className="t-lead mt-5 max-w-[40rem]">{view.text}</p>
        <dl className="mt-9 max-w-[40rem] rounded-2xl bg-white px-6 py-2 ring-1 ring-lime-700/10">
          {rows.filter(([, v]) => v).map(([k, v]) => (
            <div key={k} className="grid grid-cols-[6.5rem_1fr] gap-4 border-b py-3 last:border-0 sm:grid-cols-[9rem_1fr]"><dt className="text-gray-500">{k}</dt><dd className="break-words font-medium text-gray-900">{v}</dd></div>
          ))}
        </dl>
        <div className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-4">
          {state === "paid" && invoice ? <InvoiceButton invoice={invoice} /> : state === "waiting" ? <Button href="/contact">Contact us</Button> : <Button href={again}>Try again</Button>}
          <More href={state === "paid" ? "/process" : "/contact"}>{state === "paid" ? "What happens next" : "Get help"}</More>
        </div>
      </div>
      <Art name={view.art} size={preview ? 260 : 360} className={`mx-auto h-auto w-full max-lg:order-first max-lg:mx-0 ${preview ? "max-w-[260px] max-lg:max-w-[120px]" : "max-w-[360px] max-lg:max-w-[180px]"}`} />
    </div>
  );
}
