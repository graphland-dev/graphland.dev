import { createFileRoute } from "@tanstack/react-router";
import { createServerFn } from "@tanstack/react-start";
import { Art, Spot } from "@/components/glass/Art";
import { BuildBento } from "@/components/home/BuildBento";
import { ProcessRoute } from "@/components/home/ProcessRoute";
import { TileLight } from "@/components/home/TileLight";
import { ToolShelf } from "@/components/home/ToolShelf";
import { Image } from "@/components/site/Image";
import { Link } from "@/components/site/Link";
import { Shot } from "@/components/site/Shot";
import { Closing, PostCard, ProductCard, WorkCard } from "@/components/site/cards";
import { Button, Faqs, Heading, More, Section, Split } from "@/components/site/ui";
import { money, prebookAmount, site } from "@/lib/content";
import { caseStudies, faqs, packages, postTile, posts, productTile, products, toolTile, tools, workTile } from "@/lib/content.server";
import { pageMeta } from "@/lib/seo";

const WAYS = [
  { art: "check", title: "Use a product", text: "StoreOS, Banik, Flame and waland are live. Sign up and start this week.", href: "/products", action: "See the products" },
  { art: "payment", title: "Book a package", text: "A fixed price in taka for a website, an app, a store or a design. 1% books it.", href: "/pricing", action: "See the prices" },
  { art: "plan", title: "Plan something larger", text: "A hotel system or a delivery platform is scoped with you first. You approve the price in writing.", href: "/contact", action: "Describe it" },
];
const VALUE_ART = ["settings", "retail", "accounting", "lock"];
const TOOL_GROUPS = ["Languages", "Interface", "Mobile", "Backend", "Data"];

const load = createServerFn().handler(async () => ({
  own: products.filter((p) => p.featured).map(productTile),
  studies: caseStudies.map((s) => ({ ...workTile(s), summary: s.summary })),
  shelf: tools.filter((t) => TOOL_GROUPS.includes(t.group)).map((t) => ({ ...toolTile(t), group: t.group })),
  picked: [1, 2, 0, 4].map((i) => packages[i]!).map(({ slug, name, price }) => ({ slug, name, price })),
  latest: posts.slice(0, 3).map(postTile),
  questions: faqs.flatMap((g) => g.items.slice(0, 2)).slice(0, 7),
}));

export const Route = createFileRoute("/")({
  head: () => pageMeta({ title: site.title, description: site.description, path: "/" }),
  loader: () => load(),
  component: Home,
});

function Home() {
  const { own, studies, shelf, picked, latest, questions } = Route.useLoaderData();
  const [lead, ...others] = studies;
  return (
    <>
      <section className="relative flex min-h-[min(100svh,900px)] flex-col overflow-hidden pt-(--header)">
        <TileLight />
        <div className="wrap relative my-auto pb-14 pt-44 text-center sm:pt-52">
          <h1 className="t-display mx-auto max-w-[15ch] lg:text-[clamp(3.6rem,5.2vw,5rem)]">Software your business can <em className="font-display">run on</em></h1>
          <p className="t-lead mx-auto mt-6 max-w-[52ch] text-gray-700">Graphland is a software company in Dhaka. We build systems for clients, and we run our own: StoreOS, Banik, Flame and waland.</p>
          <div className="mt-9 flex flex-wrap justify-center gap-3"><Button href="/contact">Start a project</Button><Button href="/work" tone="line">See our work</Button></div>
        </div>
        <div className="wrap relative pb-10">
          <h2 className="sr-only">Companies we have built for</h2>
          {/* The logos left of Marco Polo are narrower, so the row moves 20px to put it on the centre line. */}
          <ul className="flex flex-wrap items-center justify-center gap-x-12 gap-y-6 lg:translate-x-5">
            {site.clients.map((c) => <li key={c.name} className={c.tall ? "flex justify-center max-md:w-full" : undefined}><Image src={c.logo} alt={c.name} width={150} height={40} className="client-logo" style={{ width: "auto", height: c.tall ? "3.25rem" : "1.5rem" }} /></li>)}
          </ul>
        </div>
      </section>

      <BuildBento />

      <Section>
        <Heading title="Four products we own and run" lead="Use one as it is, or let us build around it." action={<More href="/products">All products</More>} />
        <div className="grid gap-x-4 gap-y-12 md:grid-cols-2 lg:gap-x-6">{own.map((p) => <ProductCard key={p.slug} product={p} />)}</div>
      </Section>

      <Section tone="ink">
        <Heading title="What we hold ourselves to" action={<More href="/about">About Graphland</More>} />
        <ul className="grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          {site.values.map((v, i) => <li key={v.title}><Art name={VALUE_ART[i] ?? "check"} size={128} className="h-auto w-[96px] lg:w-[128px]" /><h3 className="t-card mt-7">{v.title}</h3><p className="mt-2.5 max-w-[40ch]">{v.text}</p></li>)}
        </ul>
      </Section>

      <Section>
        <Heading title="From the first visit to a system that runs" lead="Every project goes through the same six steps. You approve the scope and the price before we write any code." action={<More href="/process">The process in detail</More>} />
        <ProcessRoute steps={site.process} />
      </Section>

      <Section className="!pt-0">
        <Heading title="Long looks at real systems" lead="Each case study explains what the business needed, how the system is put together, and what we gave up to get there." action={<More href="/work">All case studies</More>} />
        {lead ? (
          <Link href={`/work/${lead.slug}`} className="group grid items-center gap-x-12 gap-y-6 lg:grid-cols-[1.62fr_1fr]">
            <Shot slug={lead.slug} />
            <div><p className="text-[15px] text-gray-500">{lead.client}</p><h3 className="t-sub mt-1 underline-offset-4 group-hover:underline">{lead.title}</h3><p className="mt-4 max-w-[48ch]">{lead.summary}</p></div>
          </Link>
        ) : null}
        <div className="mt-14 grid gap-x-4 gap-y-10 md:grid-cols-3 lg:gap-x-6">{others.map((s) => <WorkCard key={s.slug} study={s} />)}</div>
      </Section>

      <Section>
        <Split title="Tools your next developer will also know" lead="We keep the list short and choose what is widely used, so the code is never tied to us." aside={<More href="/tools">What we use, and for what</More>}><ToolShelf tools={shelf} groups={TOOL_GROUPS} /></Split>
      </Section>

      <Section tone="mist">
        <Split title="Three ways to work with us">
          <ul className="border-t border-lime-600/25">
            {WAYS.map((w) => (
              <li key={w.title} className="grid gap-x-7 gap-y-4 border-b border-lime-600/25 py-7 sm:grid-cols-[4rem_1fr_auto] sm:items-center"><Spot name={w.art} size={60} /><div><h3 className="t-card">{w.title}</h3><p className="mt-1 max-w-[48ch]">{w.text}</p></div><More href={w.href}>{w.action}</More></li>
            ))}
          </ul>
          <ul className="mt-8 grid gap-3 sm:grid-cols-2">
            {picked.map((p) => (
              <li key={p.slug} className="glass-halo glass-halo-hover [--halo-r:16px]"><Link href={`/order?package=${p.slug}`} className="block h-full rounded-2xl bg-white p-6"><span className="text-[15px] font-medium text-gray-900">{p.name}</span><span className="mt-2 block text-[26px] font-medium leading-tight tracking-[-0.03em] text-gray-900 tabular-nums">{money(p.price)}</span><span className="text-[13px] text-gray-500">{money(prebookAmount(p))} now to book</span></Link></li>
            ))}
          </ul>
        </Split>
      </Section>

      <Section>
        <Heading title="From the blog" lead="Guides for people who run a shop, a hotel or a software team." action={<More href="/blog">All posts</More>} />
        <div className="grid gap-x-4 gap-y-10 md:grid-cols-3">{latest.map((p) => <PostCard key={p.slug} post={p} />)}</div>
      </Section>

      <Section className="!pt-0"><Split title="Questions people ask first" aside={<More href="/faq">All questions</More>}><Faqs items={questions} /></Split></Section>
      <Closing />
    </>
  );
}
