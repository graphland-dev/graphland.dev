import { createFileRoute } from "@tanstack/react-router";
import { createServerFn } from "@tanstack/react-start";
import { Closing } from "@/components/site/cards";
import { Faqs, PageHead, Section } from "@/components/site/ui";
import { faqs } from "@/lib/content.server";
import { JsonLd, faqLd, pageMeta } from "@/lib/seo";

const load = createServerFn().handler(async () => ({ faqs }));

export const Route = createFileRoute("/faq")({
  head: () => pageMeta({ title: "Questions and answers | Graphland", description: "Answers about starting a project, prices and payment, how the work goes, support after launch and Graphland's own products.", path: "/faq" }),
  loader: () => load(),
  component: Faq,
});

function Faq() {
  const { faqs } = Route.useLoaderData();
  return (
    <>
      <JsonLd data={faqLd(faqs.flatMap((g) => g.items))} />
      <PageHead title="Questions and answers" lead="If yours is not here, ask us. We reply within one business day." scene="faq" />
      <Section><div className="grid gap-16">{faqs.map((g) => <section key={g.group} className="grid gap-x-16 gap-y-6 lg:grid-cols-[34%_1fr]"><h2 className="t-sub">{g.group}</h2><Faqs items={g.items} /></section>)}</div></Section>
      <Closing />
    </>
  );
}
