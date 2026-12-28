import { Article } from "@/components/blocks/Article";
import { PageHead } from "@/components/site/ui";
import { longDate, site, type Page } from "@/lib/content";

export function LegalPage({ page: p }: { page: Page }) {
  return (
    <>
      <PageHead trail={[{ label: "Legal", href: "/legal" }]} title={p.title} lead={p.summary}><p>Last updated {longDate(p.updated_at)}. Questions: <a className="link" href={`mailto:${site.legal_email}`}>{site.legal_email}</a></p></PageHead>
      <Article body={p.body} />
    </>
  );
}
