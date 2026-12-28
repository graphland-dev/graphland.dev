import { createFileRoute } from "@tanstack/react-router";
import { Button, More, PageHead, Section, Split } from "@/components/site/ui";
import { site } from "@/lib/content";
import { pageMeta } from "@/lib/seo";

export const Route = createFileRoute("/careers")({
  head: () => pageMeta({ title: "Careers | Graphland", description: "Work at Graphland in Dhaka. There are no open roles right now, and we read every introduction.", path: "/careers" }),
  component: Careers,
});

function Careers() {
  return (
    <>
      <PageHead title="No open roles today" lead="We post roles here when we have them. If you would like to work with us later, introduce yourself and show us something you made." scene="careers">
        <Button href="/contact?topic=Careers">Introduce yourself</Button>
      </PageHead>
      <Section><Split title="What helps us remember you" aside={<More href="/about">Meet the team</More>}>
        <div className="prose max-w-[66ch]">
          <p>Send one thing you built, designed, tested or fixed, and tell us which decisions in it were yours. A small thing you can explain well is better than a long list.</p>
          <p>You can write in English or Bangla. Please do not send copies of your national ID, certificates or photographs. We do not need them to read an introduction.</p>
          <p>Graphland never asks applicants for money. If someone who claims to be from Graphland does, check their name on our <a href="/verify">verification page</a> and write to {site.email}.</p>
        </div>
      </Split></Section>
    </>
  );
}
