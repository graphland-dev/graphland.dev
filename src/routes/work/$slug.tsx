import { createFileRoute, notFound } from "@tanstack/react-router";
import { createServerFn } from "@tanstack/react-start";
import { Article } from "@/components/blocks/Article";
import { Image } from "@/components/site/Image";
import { Shot } from "@/components/site/Shot";
import { Closing, ToolChips, WorkCard } from "@/components/site/cards";
import { Button, Facts, Heading, More, PageHead, Section, Split } from "@/components/site/ui";
import { caseStudies, getCaseStudy, getIndustry, pickServices, pickTools, serviceTile, toolTile, workTile } from "@/lib/content.server";
import { JsonLd, articleLd, crumbsLd, pageMeta } from "@/lib/seo";

const load = createServerFn().validator((slug: string) => slug).handler(async ({ data: slug }) => {
  const s = getCaseStudy(slug);
  if (!s) return null;
  return {
    s,
    industry: getIndustry(s.industry)?.title,
    services: pickServices(s.service_slugs).map(serviceTile),
    tools: pickTools(s.tools).map(toolTile),
    others: caseStudies.filter((x) => x !== s).map(workTile),
  };
});

export const Route = createFileRoute("/work/$slug")({
  loader: async ({ params }) => (await load({ data: params.slug })) ?? Promise.reject(notFound()),
  head: ({ loaderData }) => (loaderData ? pageMeta({ title: loaderData.s.seo_title, description: loaderData.s.seo_description, path: `/work/${loaderData.s.slug}`, image: `/og/work-${loaderData.s.slug}.png`, type: "article", published: loaderData.s.published_at }) : {}),
  component: Study,
});

function Study() {
  const { s, industry, services, tools, others } = Route.useLoaderData();
  const trail = [{ label: "Work", href: "/work" }];
  const wide = s.logo?.includes("logo");
  return (
    <>
      <JsonLd data={articleLd({ title: s.title, description: s.seo_description, path: `/work/${s.slug}`, date: s.published_at, image: `/og/work-${s.slug}.png`, words: s.words })} />
      <JsonLd data={crumbsLd([...trail, { label: s.title, href: `/work/${s.slug}` }])} />
      <PageHead trail={trail} lead={s.summary} aside={<Shot slug={s.slug} priority />}
        title={<>{s.logo ? <Image src={s.logo} alt="" width={wide ? 150 : 88} height={wide ? 44 : 88} className={wide ? "mb-6 h-10 w-auto" : "-ml-0.5 mb-3 size-22"} /> : null}<span className="block max-w-[20ch] text-[clamp(2rem,3.5vw,3.1rem)]">{s.title}</span></>}>
        {s.url ? <Button href={s.url}>Visit {new URL(s.url).hostname.replace("www.", "")}</Button> : null}
        <span className="text-[14px] text-gray-600">{s.minutes} minute read</span>
      </PageHead>
      <Section>
        <div className="grid gap-x-16 gap-y-12 lg:grid-cols-[minmax(0,1fr)_380px]">
          <div>
            <h2 className="t-section">What stood in the way</h2>
            <ul className="mt-8 border-t">{s.challenges.map((c) => <li key={c.title} className="border-b py-6"><h3 className="t-card">{c.title}</h3><p className="mt-1.5 max-w-[64ch]">{c.text}</p></li>)}</ul>
          </div>
          <Facts title="Project facts" className="lg:sticky lg:top-28 lg:self-start" items={[...s.facts, { label: "Our role", value: s.role }, { label: "Status", value: s.status }].filter((f, i, all) => all.findIndex((x) => x.label.toLowerCase() === f.label.toLowerCase()) === i)} />
        </div>
      </Section>
      <Section tone="band">
        <Split title="The system, layer by layer">
          <ol className="grid gap-3">
            {s.layers.map((l) => (
              <li key={l.title} className="grid gap-x-10 gap-y-4 rounded-[24px] bg-white p-6 ring-1 ring-lime-700/10 sm:p-8 md:grid-cols-[1.2fr_1fr]">
                <div><h3 className="t-card">{l.title}</h3><p className="mt-2 text-[15px]">{l.text}</p></div>
                <ul className="flex flex-wrap content-start gap-2">{l.bullets.map((b) => <li key={b} className="rounded-xl bg-mist px-3 py-1.5 text-[14px] font-medium leading-snug text-gray-800">{b}</li>)}</ul>
              </li>
            ))}
          </ol>
        </Split>
        {s.results.length ? (
          <dl className="mt-14 grid grid-cols-2 gap-x-8 gap-y-8 border-t border-lime-600/25 pt-10 lg:grid-cols-4">
            {s.results.map((r) => <div key={r.label} className="flex flex-col-reverse justify-end"><dt className="mt-2 max-w-[17rem] text-[15px]">{r.label}</dt><dd className="text-[clamp(1.8rem,3.4vw,3.2rem)] font-medium leading-[1.05] tracking-[-0.03em] text-gray-900">{r.value}</dd></div>)}
          </dl>
        ) : null}
      </Section>
      <Article body={s.body}>
        <div className="glass-mist mt-16 rounded-[24px] p-6 sm:p-8">
          <h2 className="t-card mb-4">Built with</h2>
          <ToolChips tools={tools} />
          <div className="mt-7 flex flex-wrap gap-x-7 gap-y-3">
            {services.map((x) => <More key={x.slug} href={`/services/${x.slug}`}>{x.title}</More>)}
            {industry ? <More href={`/industries/${s.industry}`}>{industry}</More> : null}
            {s.product_slug ? <More href={`/products/${s.product_slug}`}>Product page</More> : null}
          </div>
        </div>
      </Article>
      <Section className="!pt-0"><Heading title="Other case studies" /><div className="grid gap-x-4 gap-y-10 md:grid-cols-3">{others.map((x) => <WorkCard key={x.slug} study={x} />)}</div></Section>
      <Closing title="Planning something similar?" />
    </>
  );
}
