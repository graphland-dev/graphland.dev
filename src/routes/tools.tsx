import { createFileRoute } from "@tanstack/react-router";
import { createServerFn } from "@tanstack/react-start";
import { Closing, ToolGlyph } from "@/components/site/cards";
import { PageHead, Section } from "@/components/site/ui";
import { tools } from "@/lib/content.server";
import { pageMeta } from "@/lib/seo";

const load = createServerFn().handler(async () => ({ tools }));

export const Route = createFileRoute("/tools")({
  head: () => pageMeta({ title: "Tools we use | Graphland", description: "The languages, frameworks, databases, payment gateways and cloud services Graphland builds with, and what we use each one for.", path: "/tools" }),
  loader: () => load(),
  component: Tools,
});

function Tools() {
  const { tools } = Route.useLoaderData();
  const groups = [...new Set(tools.map((t) => t.group))];
  return (
    <>
      <PageHead title="The tools on the bench" lead="We keep the list short and choose what your next developer will also know." scene="tools" />
      <Section>
        {groups.map((g) => (
          <section key={g} className="grid gap-x-14 gap-y-5 border-t py-9 lg:grid-cols-[14rem_1fr]">
            <h2 className="t-card">{g}</h2>
            <ul className="grid gap-3 md:grid-cols-2">
              {tools.filter((t) => t.group === g).map((t) => (
                <li key={t.slug} className="glass-mist flex gap-4 rounded-2xl p-5"><span className="grid size-12 shrink-0 place-items-center rounded-xl bg-white text-ink"><ToolGlyph tool={t} className="size-6" /></span><div><h3 className="text-[17px]"><a href={t.url} target="_blank" rel="noopener noreferrer" className="underline-offset-4 hover:underline">{t.name}</a></h3><p className="mt-0.5 text-[15px]">{t.used_for}</p></div></li>
              ))}
            </ul>
          </section>
        ))}
      </Section>
      <Closing />
    </>
  );
}
