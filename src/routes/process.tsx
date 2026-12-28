import { createFileRoute } from "@tanstack/react-router";
import { Spot } from "@/components/glass/Art";
import { stepArt } from "@/components/process/steps";
import { Closing, PaymentSplit } from "@/components/site/cards";
import { Checks, Heading, PageHead, Section } from "@/components/site/ui";
import { site } from "@/lib/content";
import { pageMeta } from "@/lib/seo";

export const Route = createFileRoute("/process")({
  head: () => pageMeta({ title: "How we work | Graphland", description: "The six steps of a Graphland project, what you approve at each one, and when the payments are due.", path: "/process" }),
  component: Process,
});

function Process() {
  return (
    <>
      <PageHead title="How a problem becomes a working system" lead="Six steps. You know what each one produces before it starts." scene="process" />
      <Section>
        <ol className="grid gap-3 lg:gap-4">
          {site.process.map((s, i) => (
            <li key={s.title} className="grid gap-x-12 gap-y-6 rounded-[24px] border p-6 sm:p-9 md:grid-cols-[7rem_1fr] lg:grid-cols-[7rem_1.5fr_1fr] lg:items-center">
              <Spot name={stepArt(i)} size={104} />
              <div><h2 className="t-sub">{i + 1}. {s.title}</h2><p className="mt-3 max-w-[56ch] sm:text-[17px]">{s.text}</p></div>
              <div className="glass-mist rounded-2xl p-6 md:col-start-2 lg:col-start-3"><h3 className="mb-3 text-[13px] font-normal !text-gray-500">You receive</h3><Checks items={s.outputs} className="font-medium text-gray-900" /></div>
            </li>
          ))}
        </ol>
      </Section>
      <Section tone="band"><Heading title="When you pay" lead="These terms apply to the packages on this site. Larger projects have their own schedule in the written scope." /><PaymentSplit terms={site.payment_terms} /></Section>
      <Closing />
    </>
  );
}
