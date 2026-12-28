import { Await, createFileRoute, notFound } from "@tanstack/react-router";
import { createIsomorphicFn } from "@tanstack/react-start";
import { Suspense, type ReactNode } from "react";
import { InvoiceView } from "@/components/order/InvoiceView";
import { LoadingBlock } from "@/components/site/Loading";
import { Button } from "@/components/site/ui";
import { site } from "@/lib/content";
import { wholePage } from "@/lib/fresh";
import { payView, type PayView } from "@/lib/payments.server";
import { privateMeta } from "@/lib/seo";

type Query = { from?: string };
const isInvoiceId = (id: string) => /^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i.test(id);
const load = createIsomorphicFn()
  .server((id: string, from: string | undefined): { view: Promise<PayView> } => ({ view: payView(id, from) }))
  .client((_id: string, _from: string | undefined) => wholePage());

/** The link we send to a client: /pay/<invoice id from the ERP>. */
export const Route = createFileRoute("/pay/$id")({
  validateSearch: (query: Record<string, unknown>) => query as Query,
  loaderDeps: ({ search }) => ({ from: search.from }),
  staleTime: 0,
  loader: ({ params, deps }) => {
    if (!isInvoiceId(params.id)) throw notFound();
    return load(params.id.toLowerCase(), deps.from);
  },
  head: ({ loaderData }) => (loaderData ? privateMeta("Pay an invoice", "noindex, nofollow") : {}),
  component: Pay,
});

function Pay() {
  const { view } = Route.useLoaderData();
  const id = Route.useParams().id.toLowerCase();
  return (
    <div className="glass-rise pt-(--header)">
      <Suspense fallback={<LoadingBlock label="Opening your invoice" className="min-h-[80vh]" />}>
        <Await promise={view}>
          {(v) => "invoice" in v ? <InvoiceView state={v.state} invoice={v.invoice} />
            : v.problem === "missing" ? <Message title="We could not find this invoice" text={`Check that you copied the whole link. If it still does not open, write to ${site.email} and we will send a new one.`} action={<Button href="/contact">Contact us</Button>} />
              : <Message title="We cannot open this invoice right now" text={`Nothing is wrong with your link. Try again in a few minutes, or write to ${site.email}.`} action={<Button href={`/pay/${id}`}>Try again</Button>} />}
        </Await>
      </Suspense>
    </div>
  );
}

const Message = ({ title, text, action }: { title: string; text: string; action: ReactNode }) => (
  <div className="wrap flex min-h-[80vh] flex-col items-start justify-center py-14"><h1 className="t-page max-w-[18ch]">{title}</h1><p className="t-lead mb-8 mt-5 max-w-[38rem]">{text}</p>{action}</div>
);
