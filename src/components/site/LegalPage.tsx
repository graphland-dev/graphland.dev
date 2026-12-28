import { Article } from "@/components/blocks/Article";
import { PageHead } from "@/components/site/ui";
import { getPage, longDate, site } from "@/lib/content";
import { pageMeta } from "@/lib/seo";

export const legalMeta = (slug: string) => { const p = getPage(slug)!; return pageMeta({ title: p.seo_title, description: p.seo_description, path: `/${slug}` }); };

export function LegalPage({ slug }: { slug: string }) {
  const p = getPage(slug)!;
  return (
    <>
      <PageHead trail={[{ label: "Legal", href: "/legal" }]} title={p.title} lead={p.summary}><p>Last updated {longDate(p.updated_at)}. Questions: <a className="link" href={`mailto:${site.legal_email}`}>{site.legal_email}</a></p></PageHead>
      <Article body={p.body} />
    </>
  );
}
