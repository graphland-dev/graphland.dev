import { createFileRoute, notFound } from "@tanstack/react-router";
import { createServerFn } from "@tanstack/react-start";
import { Image } from "@/components/site/Image";
import { Shot } from "@/components/site/Shot";
import { Closing, ProductCard, ToolChips } from "@/components/site/cards";
import { Button, Checks, Facts, Faqs, Heading, More, PageHead, Points, Section, Split, Steps } from "@/components/site/ui";
import { cn } from "@/lib/cn";
import { getProduct, pickServices, pickTools, productTile, products, serviceTile, toolTile } from "@/lib/content.server";
import { JsonLd, abs, crumbsLd, faqLd, pageMeta } from "@/lib/seo";

const load = createServerFn().validator((slug: string) => slug).handler(async ({ data: slug }) => {
  const p = getProduct(slug);
  if (!p) return null;
  return {
    p,
    services: pickServices(p.service_slugs).slice(0, 3).map(serviceTile),
    tools: pickTools(p.tools).map(toolTile),
    others: products.filter((x) => x !== p).slice(0, 3).map(productTile),
  };
});

export const Route = createFileRoute("/products/$slug")({
  loader: async ({ params }) => (await load({ data: params.slug })) ?? Promise.reject(notFound()),
  head: ({ loaderData }) => (loaderData ? pageMeta({ title: loaderData.p.seo_title, description: loaderData.p.seo_description, path: `/products/${loaderData.p.slug}` }) : {}),
  component: ProductPage,
});

function ProductPage() {
  const { p, services, tools, others } = Route.useLoaderData();
  const trail = [{ label: "Products", href: "/products" }];
  const host = p.url ? new URL(p.url).hostname.replace("www.", "") : null;
  return (
    <>
      <JsonLd data={{ "@context": "https://schema.org", "@type": "SoftwareApplication", name: p.name, description: p.summary, applicationCategory: "BusinessApplication", operatingSystem: "Web", url: p.url ?? abs(`/products/${p.slug}`), publisher: { "@id": abs("/#organization") } }} />
      <JsonLd data={faqLd(p.faqs)} />
      <JsonLd data={crumbsLd([...trail, { label: p.name, href: `/products/${p.slug}` }])} />
      <PageHead trail={trail} aside={<Shot slug={p.slug} product={p.name} priority />} title={<>{p.logo ? <Image src={p.logo} alt="" width={150} height={48} className="mb-6 h-11 w-auto" /> : null}{p.name}</>} lead={p.tagline}>
        {p.url ? <Button href={p.url}>Open {host}</Button> : null}
        <Button href="/contact" tone="line">Ask us about it</Button>
      </PageHead>
      <Section>
        <div className="grid gap-x-16 gap-y-12 lg:grid-cols-[minmax(0,1fr)_380px]">
          <div>
            <p className="t-sub max-w-[36ch] text-gray-900 sm:max-w-[44ch]">{p.summary}</p>
            <div className="prose mt-8 max-w-[68ch]">{p.body.split(/\n\n+/).map((t) => <p key={t.slice(0, 40)}>{t}</p>)}</div>
          </div>
          <aside className="grid content-start gap-4">
            <Facts title={`${p.name} at a glance`} items={p.facts} />
            <div className="rounded-2xl border p-6 sm:p-7"><h2 className="t-card mb-4">Who it suits</h2><Checks items={p.for} /></div>
          </aside>
        </div>
      </Section>
      <Section tone="band"><Heading title={`What ${p.name} does`} /><Points items={p.features} className="[&>li]:bg-white [&>li]:bg-none [&>li>span]:bg-mist" /></Section>
      <Section><Split title="Getting started"><Steps items={p.steps} /></Split></Section>
      {p.plans.length || p.plans_note ? (
        <Section tone="mist">
          <Heading title="What it costs" lead={p.plans_note ?? undefined} />
          {p.plans.length ? (
            <div className={cn("grid gap-3 sm:grid-cols-2 lg:gap-4", p.plans.length % 3 === 0 ? "lg:grid-cols-3" : p.plans.length === 5 ? "lg:grid-cols-3 xl:grid-cols-5" : "xl:grid-cols-4")}>
              {p.plans.map((plan) => (
                <article key={plan.name} className="rounded-2xl bg-white p-6 ring-1 ring-lime-700/10">
                  <h3 className="t-card">{plan.name}</h3>
                  <p className="mt-4 text-[28px] font-medium leading-tight tracking-[-0.03em] text-gray-900">{plan.price}{plan.period ? <span className="ml-1.5 text-[14px] tracking-normal text-gray-500">{plan.period === "month" ? "per month" : plan.period}</span> : null}</p>
                  <p className="mt-2 text-[15px]">{plan.summary}</p>
                  <Checks items={plan.features} className="mt-5 border-t pt-5 text-[15px]" />
                </article>
              ))}
            </div>
          ) : null}
          {p.url ? <More href={p.url} className="mt-8">Current prices on {host}</More> : null}
        </Section>
      ) : null}
      <Section>
        <Split title={`Questions about ${p.name}`} aside={<>{p.case_study ? <More href={`/work/${p.case_study}`}>Read the case study</More> : null}{services.map((s) => <More key={s.slug} href={`/services/${s.slug}`}>{s.title}</More>)}</>}>
          <Faqs items={p.faqs} />
          {tools.length ? <div className="mt-12"><h2 className="t-card mb-4">Built with</h2><ToolChips tools={tools} /></div> : null}
        </Split>
      </Section>
      <Section className="!pt-0"><Heading title="Other products" action={<More href="/products">All products</More>} /><div className="grid gap-3 md:grid-cols-3 lg:gap-4">{others.map((x) => <ProductCard key={x.slug} product={x} />)}</div></Section>
      <Closing title={`Want help setting up ${p.name}?`} text="Tell us how you work today. We will say whether it fits, including when it does not." more={{ label: "See services", href: "/services" }} />
    </>
  );
}
