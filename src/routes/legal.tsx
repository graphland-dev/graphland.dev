import { createFileRoute } from "@tanstack/react-router";
import { createServerFn } from "@tanstack/react-start";
import { Spot } from "@/components/glass/Art";
import { Link } from "@/components/site/Link";
import { Facts, PageHead, Section } from "@/components/site/ui";
import { addressLine, longDate, site } from "@/lib/content";
import { pages } from "@/lib/content.server";
import { pageMeta } from "@/lib/seo";

const load = createServerFn().handler(async () => ({ pages: pages.map(({ slug, title, summary, updated_at }) => ({ slug, title, summary, updated_at })) }));

export const Route = createFileRoute("/legal")({
  head: () => pageMeta({ title: "Legal | Graphland", description: "Graphland's privacy policy, terms, refund policy and trade licence, in English and Bangla.", path: "/legal" }),
  loader: () => load(),
  component: Legal,
});

function Legal() {
  const { pages } = Route.useLoaderData();
  return (
    <>
      <PageHead title="Legal" lead="Our policies in English and Bangla, and the papers of the company." />
      <Section>
        <ul className="grid gap-3 md:grid-cols-3 lg:gap-4">
          {pages.map((p, i) => <li key={p.slug} className="glass-halo glass-halo-hover"><Link href={`/${p.slug}`} className="glass-mist flex h-full flex-col rounded-[24px] p-7"><Spot name={["shield", "document", "invoice"][i] ?? "document"} size={56} /><h2 className="t-card mt-8">{p.title}</h2><p className="mb-6 mt-2 text-[15px]">{p.summary}</p><span className="mt-auto text-[13px] text-gray-500">Updated {longDate(p.updated_at)}</span></Link></li>)}
        </ul>
        <Facts title="Company papers" className="mt-4 bg-none ring-1 ring-gray-200" items={[{ label: "Trade licence", value: <>{site.trade_license.number}. <a className="link" href={site.trade_license.file} target="_blank" rel="noopener noreferrer">See the document</a></> }, { label: "Registered address", value: addressLine }]} />
      </Section>
    </>
  );
}
