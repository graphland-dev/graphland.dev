import { Closing, IndustryCard } from "@/components/site/cards";
import { PageHead, Section } from "@/components/site/ui";
import { industries } from "@/lib/content";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({ title: "Industries | Graphland", description: "Software for hotels, food delivery, shops, online sellers, healthcare teams and software startups.", path: "/industries" });

export default function Industries() {
  return (
    <>
      <PageHead title="Businesses we know from the inside" lead="Some we learned from clients, some by running our own product for them." scene="industries" />
      <Section><ul className="grid gap-3 md:grid-cols-2 lg:grid-cols-3 lg:gap-4">{industries.map((i) => <li key={i.slug}><IndustryCard industry={i} /></li>)}</ul></Section>
      <Closing />
    </>
  );
}
