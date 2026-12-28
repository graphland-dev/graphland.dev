import { Await, createFileRoute, notFound } from "@tanstack/react-router";
import { createIsomorphicFn } from "@tanstack/react-start";
import { Suspense } from "react";
import { OrderResult } from "@/components/order/OrderResult";
import { LoadingBlock } from "@/components/site/Loading";
import { wholePage } from "@/lib/fresh";
import { orderView, type OrderView } from "@/lib/payments.server";
import { privateMeta } from "@/lib/seo";

type Query = { ref?: string; invoice?: string };
const load = createIsomorphicFn()
  .server((status: string, query: Query): { view: Promise<OrderView> } => ({ view: orderView(status, query) }))
  .client((_status: string, _query: Query) => wholePage());

/** The buyer returns here from the gateway. */
export const Route = createFileRoute("/order/status/$status")({
  validateSearch: (query: Record<string, unknown>) => query as Query,
  loaderDeps: ({ search }) => ({ ref: search.ref, invoice: search.invoice }),
  staleTime: 0,
  loader: ({ params, deps }) => {
    if (!["success", "cancel", "fail"].includes(params.status)) throw notFound();
    return load(params.status, deps);
  },
  head: ({ loaderData }) => (loaderData ? privateMeta("Your order", "noindex, nofollow") : {}),
  component: OrderStatus,
});

function OrderStatus() {
  const { view } = Route.useLoaderData();
  return <div className="glass-rise pt-(--header)"><Suspense fallback={<LoadingBlock label="Checking your payment" className="min-h-[80vh]" />}><Await promise={view}>{(v) => <OrderResult {...v} />}</Await></Suspense></div>;
}
