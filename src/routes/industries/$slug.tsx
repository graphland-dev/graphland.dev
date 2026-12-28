import { createFileRoute, notFound } from "@tanstack/react-router";
import { createServerFn } from "@tanstack/react-start";
import { Closing, ProductCard, WorkCard } from "@/components/site/cards";
import { Button, Faqs, Heading, More, PageHead, Points, Section, Split } from "@/components/site/ui";
import { getIndustry, getService, pickProducts, pickWork, productTile, workTile } from "@/lib/content.server";
import { JsonLd, crumbsLd, faqLd, pageMeta } from "@/lib/seo";

const load = createServerFn().validator((slug: string) => slug).handler(async ({ data: slug }) => {
  const i = getIndustry(slug);
  if (!i) return null;
  const work = pickWork(i.work_slugs);
  return {
    i,
    systems: i.systems.map((x) => ({ ...x, service: getService(x.service_slug)!.title })),
    work: work.map(workTile),
    own: pickProducts(i.product_slugs).filter((p) => !work.some((w) => w.product_slug === p.slug)).map(productTile),
  };
});

export const Route = createFileRoute("/industries/$slug")({
  loader: async ({ params }) => (await load({ data: params.slug })) ?? Promise.reject(notFound()),
  head: ({ loaderData }) => (loaderData ? pageMeta({ title: loaderData.i.seo_title, description: loaderData.i.seo_description, path: `/industries/${loaderData.i.slug}` }) : {}),
  component: IndustryPage,
});

function IndustryPage() {
  const { i, systems, work, own } = Route.useLoaderData();
  const trail = [{ label: "Industries", href: "/industries" }];
  return (
    <>
      <JsonLd data={faqLd(i.faqs)} />
      <JsonLd data={crumbsLd([...trail, { label: i.title, href: `/industries/${i.slug}` }])} />
      <PageHead trail={trail} title={i.title} lead={i.tagline} scene={i.slug}><Button href="/contact">Talk about your business</Button></PageHead>
      <Section>
            <p className="t-sub max-w-[36ch] text-gray-900 sm:max-w-[44ch]">{i.summary}</p>
            <div className="prose mt-8 max-w-[68ch]">{i.body.split(/\n\n+/).map((t) => <p key={t.slice(0, 40)}>{t}</p>)}</div>
      </Section>
      <Section tone="band"><Heading title="What usually goes wrong" /><Points items={i.problems} className={i.problems.length === 4 ? "lg:grid-cols-4 [&>li]:bg-white [&>li]:bg-none [&>li>span]:bg-mist" : "[&>li]:bg-white [&>li]:bg-none [&>li>span]:bg-mist"} /></Section>
      <Section><Split title="Systems worth building"><ul className="border-t">{systems.map((x) => <li key={x.title} className="border-b py-6"><h3 className="t-card">{x.title}</h3><p className="mt-1.5 max-w-[62ch]">{x.text}</p><More href={`/services/${x.service_slug}`} className="mt-3">{x.service}</More></li>)}</ul></Split></Section>
      {work.length + own.length ? <Section tone="mist"><Heading title="What we have already built here" /><div className="grid gap-x-4 gap-y-10 md:grid-cols-2">{work.map((w) => <WorkCard key={w.slug} study={w} />)}{own.map((p) => <ProductCard key={p.slug} product={p} />)}</div></Section> : null}
      <Section><Split title="Questions" aside={<More href="/contact">Ask your own</More>}><Faqs items={i.faqs} /></Split></Section>
      <Closing />
    </>
  );
}
