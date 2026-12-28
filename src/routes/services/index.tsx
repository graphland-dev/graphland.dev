import { createFileRoute } from "@tanstack/react-router";
import { createServerFn } from "@tanstack/react-start";
import { Closing, ServiceCard } from "@/components/site/cards";
import { Button, Heading, PageHead, Section } from "@/components/site/ui";
import { SERVICE_GROUPS } from "@/lib/content";
import { serviceTile, services } from "@/lib/content.server";
import { pageMeta } from "@/lib/seo";

/** How many tiles take half a row, so that the rows of three after them are full. */
const wideTiles = (count: number) => (count % 3 === 0 ? 0 : count % 3 === 2 ? 2 : Math.min(4, count));

const load = createServerFn().handler(async () => ({ services: services.map((s) => ({ ...serviceTile(s), group: s.group })) }));

export const Route = createFileRoute("/services/")({
  head: () => pageMeta({ title: "Services | Graphland", description: "Websites, apps, online stores, hotel and accounting systems, messaging, payments, hosting and support from a software company in Dhaka.", path: "/services" }),
  loader: () => load(),
  component: Services,
});

function Services() {
  const { services } = Route.useLoaderData();
  return (
    <>
      <PageHead title="What we build, and what we look after" lead="Thirteen services in three groups. Most projects use two or three of them." scene="services"><Button href="/contact">Start a project</Button><Button href="/pricing" tone="line">See prices</Button></PageHead>
      {SERVICE_GROUPS.map((g, i) => (
        <Section key={g.key} tone={i === 1 ? "band" : "white"}>
          <Heading title={g.title} lead={g.text} />
          <ul className="grid gap-3 md:grid-cols-2 lg:grid-cols-6 lg:gap-4">{services.filter((s) => s.group === g.key).map((s, n, all) => <li key={s.slug} className={n < wideTiles(all.length) ? "lg:col-span-3" : "lg:col-span-2"}><ServiceCard service={s} /></li>)}</ul>
        </Section>
      ))}
      <Closing />
    </>
  );
}
