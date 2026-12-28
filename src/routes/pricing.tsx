import { createFileRoute } from "@tanstack/react-router";
import { createServerFn } from "@tanstack/react-start";
import { Closing, PackageCard, PaymentSplit } from "@/components/site/cards";
import { Button, Faqs, Heading, More, PageHead, Section, Split } from "@/components/site/ui";
import { site } from "@/lib/content";
import { faqs, packages } from "@/lib/content.server";
import { JsonLd, abs, faqLd, pageMeta } from "@/lib/seo";

const load = createServerFn().handler(async () => ({ packages, money: faqs.find((g) => /price|pay/i.test(g.group))?.items ?? [] }));

export const Route = createFileRoute("/pricing")({
  head: () => pageMeta({ title: "Pricing and packages | Graphland", description: "Fixed prices in taka for apps, websites, online stores, design and cloud setup, with hourly rates for fixes, reviews and workshops.", path: "/pricing" }),
  loader: () => load(),
  component: Pricing,
});

function Pricing() {
  const { packages, money } = Route.useLoaderData();
  const fixed = packages.filter((p) => p.unit === "project");
  const hourly = packages.filter((p) => p.unit === "hour");
  return (
    <>
      <JsonLd data={{ "@context": "https://schema.org", "@type": "OfferCatalog", name: "Graphland packages", itemListElement: packages.map((p) => ({ "@type": "Offer", name: p.name, description: p.summary, price: p.price, priceCurrency: p.currency, url: abs(`/order?package=${p.slug}`) })) }} />
      <JsonLd data={faqLd(money)} />
      <PageHead title="Prices in taka, on the page" lead="Seven packages with a fixed price and three hourly rates. Each one is booked with 1%." scene="pricing" />
      <Section className="!pb-0"><PaymentSplit terms={site.payment_terms} /></Section>
      <Section>
        <Heading title="Fixed price" />
        <div className="grid gap-3 md:grid-cols-2 lg:gap-4 xl:grid-cols-3">
          {fixed.map((p) => <PackageCard key={p.slug} pack={p} />)}
          <article className="glass-ink on-ink flex flex-col rounded-2xl p-7 sm:p-9 xl:col-span-2"><h3 className="t-sub">Something larger</h3><p className="mb-8 mt-4 max-w-[48ch]">A hotel system, a delivery platform, a product with several apps. We scope it with you first and give you a written price for the first release.</p><Button href="/contact" className="mt-auto self-start">Describe it</Button></article>
        </div>
      </Section>
      <Section tone="band"><Heading title="By the hour" lead="For work whose size nobody can know yet." /><div className="grid gap-3 md:grid-cols-3 lg:gap-4">{hourly.map((p) => <PackageCard key={p.slug} pack={p} />)}</div></Section>
      <Section><Split title="Price and payment questions" aside={<More href="/refund">Refund policy</More>}><Faqs items={money} /></Split></Section>
      <Closing title="Not sure which package fits?" more={{ label: "See services", href: "/services" }} />
    </>
  );
}
