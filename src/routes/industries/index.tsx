import { createFileRoute } from "@tanstack/react-router";
import { createServerFn } from "@tanstack/react-start";
import { Closing, IndustryCard } from "@/components/site/cards";
import { PageHead, Section } from "@/components/site/ui";
import { industries, industryTile } from "@/lib/content.server";
import { pageMeta } from "@/lib/seo";

const load = createServerFn().handler(async () => ({ industries: industries.map(industryTile) }));

export const Route = createFileRoute("/industries/")({
  head: () => pageMeta({ title: "Industries | Graphland", description: "Software for hotels, food delivery, shops, online sellers, healthcare teams and software startups.", path: "/industries" }),
  loader: () => load(),
  component: Industries,
});

function Industries() {
  const { industries } = Route.useLoaderData();
  return (
    <>
      <PageHead title="Businesses we know from the inside" lead="Some we learned from clients, some by running our own product for them." scene="industries" />
      <Section><ul className="grid gap-3 md:grid-cols-2 lg:grid-cols-3 lg:gap-4">{industries.map((i) => <li key={i.slug}><IndustryCard industry={i} /></li>)}</ul></Section>
      <Closing />
    </>
  );
}
