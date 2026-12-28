import { createFileRoute } from "@tanstack/react-router";
import { createServerFn } from "@tanstack/react-start";
import { OrderForm } from "@/components/order/OrderForm";
import { Crumbs } from "@/components/site/ui";
import { site } from "@/lib/content";
import { packages } from "@/lib/content.server";
import { pageMeta } from "@/lib/seo";

const load = createServerFn().handler(async () => ({ packages }));

export const Route = createFileRoute("/order/")({
  validateSearch: (query: Record<string, unknown>) => query as { package?: string },
  head: () => pageMeta({ title: "Book a package | Graphland", description: "Choose a package and book it online with a 1% payment. The rest is due when work begins and on delivery.", path: "/order" }),
  loader: () => load(),
  component: Order,
});

function Order() {
  const { packages } = Route.useLoaderData();
  return (
    <div className="wrap pb-20 pt-[calc(var(--header)+2.5rem)] lg:pb-28 lg:pt-[calc(var(--header)+4rem)]">
      <Crumbs trail={[{ label: "Pricing", href: "/pricing" }]} />
      <h1 className="t-page mt-5">Book a package</h1>
      <p className="t-lead mb-12 mt-4 max-w-[52ch]">You pay 1% now. We write to you {site.reply_time} to agree the scope, and the next payment is due only when work begins.</p>
      <OrderForm packages={packages} terms={site.payment_terms} />
    </div>
  );
}
