import { Suspense } from "react";
import { OrderForm } from "@/components/order/OrderForm";
import { LoadingBlock } from "@/components/site/Loading";
import { Crumbs } from "@/components/site/ui";
import { packages, site } from "@/lib/content";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({ title: "Book a package | Graphland", description: "Choose a package and book it online with a 1% payment. The rest is due when work begins and on delivery.", path: "/order" });

export default function Order() {
  return (
    <div className="wrap pb-20 pt-[calc(var(--header)+2.5rem)] lg:pb-28 lg:pt-[calc(var(--header)+4rem)]">
      <Crumbs trail={[{ label: "Pricing", href: "/pricing" }]} />
      <h1 className="t-page mt-5">Book a package</h1>
      <p className="t-lead mb-12 mt-4 max-w-[52ch]">You pay 1% now. We write to you {site.reply_time} to agree the scope, and the next payment is due only when work begins.</p>
      <Suspense fallback={<LoadingBlock label="Loading the order form" />}><OrderForm packages={packages} terms={site.payment_terms} /></Suspense>
    </div>
  );
}
