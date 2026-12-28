import { createFileRoute, notFound } from "@tanstack/react-router";
import { createServerFn } from "@tanstack/react-start";
import { Minus } from "lucide-react";
import { Closing, PackageCard, ProductCard, ServiceCard, ToolChips, WorkCard } from "@/components/site/cards";
import { Button, Checks, Faqs, Heading, More, PageHead, Section, Split, Steps } from "@/components/site/ui";
import { cn } from "@/lib/cn";
import { getService, pickPackages, pickProducts, pickServices, pickTools, pickWork, productTile, serviceTile, toolTile, workTile } from "@/lib/content.server";
import { JsonLd, abs, crumbsLd, faqLd, pageMeta } from "@/lib/seo";

const load = createServerFn().validator((slug: string) => slug).handler(async ({ data: slug }) => {
  const s = getService(slug);
  if (!s) return null;
  const work = pickWork(s.work_slugs).slice(0, 2);
  // A product whose case study is already shown is not shown again. Two tiles at most.
  const own = pickProducts(s.product_slugs).slice(0, work.length === 1 ? 1 : 2);
  return {
    s,
    packs: pickPackages(s.package_slugs),
    work: work.map(workTile),
    own: own.filter((p) => !work.some((w) => w.product_slug === p.slug)).slice(0, 2 - work.length).map(productTile),
    tools: pickTools(s.tools).map(toolTile),
    related: pickServices(s.related).slice(0, 3).map(serviceTile),
  };
});

export const Route = createFileRoute("/services/$slug")({
  loader: async ({ params }) => (await load({ data: params.slug })) ?? Promise.reject(notFound()),
  head: ({ loaderData }) => (loaderData ? pageMeta({ title: loaderData.s.seo_title, description: loaderData.s.seo_description, path: `/services/${loaderData.s.slug}` }) : {}),
  component: ServicePage,
});

function ServicePage() {
  const { s, packs, work, own, tools, related } = Route.useLoaderData();
  const trail = [{ label: "Services", href: "/services" }];
  return (
    <>
      <JsonLd data={{ "@context": "https://schema.org", "@type": "Service", name: s.title, description: s.summary, url: abs(`/services/${s.slug}`), provider: { "@id": abs("/#organization") }, areaServed: "Worldwide" }} />
      <JsonLd data={faqLd(s.faqs)} />
      <JsonLd data={crumbsLd([...trail, { label: s.title, href: `/services/${s.slug}` }])} />
      <PageHead trail={trail} title={s.title} lead={s.tagline} scene={s.slug}>
        <Button href="/contact">Talk about your project</Button>
        {packs[0] ? <Button href="#packages" tone="line">See the price</Button> : null}
      </PageHead>
      <Section>
        <div className="grid gap-x-16 gap-y-12 lg:grid-cols-[minmax(0,1fr)_400px]">
          <div>
            <p className="t-sub max-w-[36ch] text-gray-900 sm:max-w-[44ch]">{s.summary}</p>
            <div className="prose mt-8 max-w-[68ch]">{s.body.split(/\n\n+/).map((t) => <p key={t.slice(0, 40)}>{t}</p>)}</div>
          </div>
          <aside className="grid content-start gap-4">
            <div className="glass-mist rounded-2xl p-6 sm:p-7"><h2 className="t-card mb-4">A good fit when</h2><Checks items={s.good_fit} /></div>
            <div className="rounded-2xl border p-6 sm:p-7"><h2 className="t-card mb-4">Choose something else when</h2><ul className="grid gap-3">{s.not_fit.map((t) => <li key={t} className="grid grid-cols-[1.25rem_1fr] gap-3"><span aria-hidden className="mt-[0.18em] grid size-5 place-items-center rounded-full bg-gray-100 text-gray-600"><Minus size={12} strokeWidth={3} /></span>{t}</li>)}</ul></div>
          </aside>
        </div>
      </Section>
      <Section tone="band">
        <Heading title="What it can include" />
        <div className={cn("grid gap-3 lg:gap-4", s.capabilities.length % 3 === 0 ? "lg:grid-cols-3" : "lg:grid-cols-2")}>
          {s.capabilities.map((c) => (
            <div key={c.group} className="rounded-[24px] bg-white p-6 ring-1 ring-lime-700/10 sm:p-8">
              <h3 className="t-card">{c.group}</h3>
              <dl className="mt-4">{c.items.map((x) => <div key={x.title} className="border-t py-4 last:pb-0"><dt className="font-medium text-gray-900">{x.title}</dt><dd className="mt-0.5 text-[15px]">{x.text}</dd></div>)}</dl>
            </div>
          ))}
        </div>
      </Section>
      <Section>
        <Split title="How the work goes" lead={s.timeline}>
          <div className="glass-mist mb-8 rounded-[24px] p-6 sm:p-8"><h3 className="t-card mb-5">What you receive</h3><Checks items={s.deliverables} className="gap-x-8 sm:grid-cols-2" /></div>
          <Steps items={s.steps} />
          <h3 className="t-card mb-4 mt-10">Tools we use here</h3><ToolChips tools={tools} />
        </Split>
      </Section>
      {packs.length ? (
        <Section id="packages" tone="mist">
          <div className={packs.length === 1 ? "grid items-start gap-x-16 lg:grid-cols-[1fr_460px]" : ""}>
            <Heading title="Fixed prices you can book" lead="1% books the work, 59% is due when it begins and 40% on delivery." action={<More href="/pricing">All packages</More>} className={packs.length === 1 ? "flex-col !items-start" : ""} />
            <div className={packs.length === 1 ? "" : "grid gap-3 md:grid-cols-2 lg:gap-4 xl:grid-cols-3"}>{packs.map((p) => <PackageCard key={p.slug} pack={p} />)}</div>
          </div>
        </Section>
      ) : null}
      {work.length + own.length ? <Section><Heading title="Where we have done it" /><div className="grid gap-x-4 gap-y-10 md:grid-cols-2">{work.map((w) => <WorkCard key={w.slug} study={w} />)}{own.map((p) => <ProductCard key={p.slug} product={p} />)}</div></Section> : null}
      <Section className={work.length + own.length ? "!pt-0" : ""}><Split title="Questions" aside={<More href="/contact">Ask your own</More>}><Faqs items={s.faqs} /></Split></Section>
      <Section className="!pt-0"><Heading title="Often built together" /><ul className="grid gap-3 md:grid-cols-2 lg:grid-cols-3 lg:gap-4">{related.map((r) => <li key={r.slug}><ServiceCard service={r} /></li>)}</ul></Section>
      <Closing />
    </>
  );
}
