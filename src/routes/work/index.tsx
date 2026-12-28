import { createFileRoute } from "@tanstack/react-router";
import { createServerFn } from "@tanstack/react-start";
import { ArrowRight } from "lucide-react";
import { Link } from "@/components/site/Link";
import { Shot } from "@/components/site/Shot";
import { Closing } from "@/components/site/cards";
import { PageHead, Section } from "@/components/site/ui";
import { caseStudies } from "@/lib/content.server";
import { pageMeta } from "@/lib/seo";

const load = createServerFn().handler(async () => ({ caseStudies: caseStudies.map(({ slug, kind, client, minutes, title, summary, facts }) => ({ slug, kind, client, minutes, title, summary, facts: facts.slice(0, 3) })) }));

export const Route = createFileRoute("/work/")({
  head: () => pageMeta({ title: "Work and case studies | Graphland", description: "Long case studies of systems Graphland has built: a hotel system, a commerce platform, a food delivery platform and a shop ledger.", path: "/work" }),
  loader: () => load(),
  component: Work,
});

function Work() {
  const { caseStudies } = Route.useLoaderData();
  return (
    <>
      <PageHead title="Work we can explain in detail" lead="Four systems, each with its own reasons. The case studies are long because the useful part is in the decisions." scene="work" />
      <Section>
        <ul className="grid gap-4 lg:gap-6">
          {caseStudies.map((s) => (
            <li key={s.slug}>
              <Link href={`/work/${s.slug}`} className="glass-mist group grid overflow-hidden rounded-[28px] lg:grid-cols-[1.2fr_1fr]">
                <Shot slug={s.slug} className="rounded-none ring-0 lg:h-full" />
                <span className="flex flex-col p-6 sm:p-10">
                  <span className="text-[13px] text-gray-500">{s.kind === "client" ? `Built for ${s.client}` : "Our own product"}, {s.minutes} minute read</span>
                  <h2 className="t-sub mt-2 max-w-[24ch]">{s.title}</h2>
                  <span className="mt-4 max-w-[56ch]">{s.summary}</span>
                  <dl className="mt-7">{s.facts.slice(0, 3).map((f) => <div key={f.label} className="grid grid-cols-[7rem_1fr] gap-4 border-t border-lime-600/25 py-2.5 text-[15px]"><dt className="text-gray-500">{f.label}</dt><dd className="font-medium text-gray-900">{f.value}</dd></div>)}</dl>
                  <span className="mt-auto flex items-center gap-3 pt-7 font-medium text-gray-900"><span aria-hidden className="grid size-10 place-items-center rounded-full bg-lime-400 text-ink transition-transform duration-500 ease-studio group-hover:-rotate-45"><ArrowRight size={18} /></span>Read the case study</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </Section>
      <Closing />
    </>
  );
}
