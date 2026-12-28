import { createFileRoute } from "@tanstack/react-router";
import { Image } from "@/components/site/Image";
import { Closing } from "@/components/site/cards";
import { Facts, Heading, PageHead, Points, Section, Split } from "@/components/site/ui";
import { addressLine, site } from "@/lib/content";
import { pageMeta } from "@/lib/seo";

export const Route = createFileRoute("/about")({
  head: () => pageMeta({ title: "About | Graphland", description: "Graphland is a software company in Dhaka that builds systems for clients and runs its own products.", path: "/about" }),
  component: About,
});

function About() {
  return (
    <>
      <PageHead title="A software company that also keeps shop" lead={`Graphland has been building software in Dhaka since ${site.founded}. We work for clients, and we own products that shops, sellers and developers can sign up for today.`} scene="about" />
      <Section>
        <Split title="Why we do both">
          <div className="prose max-w-[66ch]">
            <p>Client work puts us inside businesses we do not own: a hotel, a food delivery company, a recruiter. Running our own products shows us what happens to a decision after the project is over.</p>
            <p>The two feed each other. The ledger, the payment step and the order screen come up in almost every system, and we have to live with our own versions of them.</p>
            <p>It also makes it easier to tell you when not to build. If one of our products, or somebody else&apos;s, already does the job, we will tell you.</p>
          </div>
        </Split>
      </Section>
      <Section tone="band"><Heading title="What we hold ourselves to" /><Points items={site.values.map((v, i) => ({ ...v, icon: ["organization", "retail", "accounting", "verified"][i] }))} className="[&>li]:bg-white [&>li]:bg-none [&>li>span]:bg-mist" /></Section>
      <Section>
        <div className="grid gap-4 lg:grid-cols-2">
          <Facts title="Where we are" items={[{ label: "Office", value: addressLine }, { label: "Trade licence", value: <>{site.trade_license.number}. <a className="link" href={site.trade_license.file} target="_blank" rel="noopener noreferrer">See the document</a></> }]} />
          <div className="rounded-2xl border p-6 sm:p-7"><h2 className="t-card mb-7">Companies we have built for</h2><ul className="flex flex-wrap items-center gap-x-10 gap-y-7">{site.clients.map((c) => <li key={c.name}><Image src={c.logo} alt={c.name} width={150} height={40} className="client-logo" style={{ width: "auto", height: c.tall ? "3.25rem" : "1.75rem" }} /></li>)}</ul></div>
        </div>
      </Section>
      <Closing more={{ label: "See how we work", href: "/process" }} />
    </>
  );
}
