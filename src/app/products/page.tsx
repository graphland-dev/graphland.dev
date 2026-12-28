import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { Shot } from "@/components/site/Shot";
import { Closing, ProductCard } from "@/components/site/cards";
import { PageHead, Section, Split } from "@/components/site/ui";
import { products } from "@/lib/content";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({ title: "Products | Graphland", description: "Software Graphland owns and runs: StoreOS, Banik, Flame, waland, envland and NaiveForm.", path: "/products" });

export default function Products() {
  return (
    <>
      <PageHead title="Software you can start using today" lead="We own these products, run them and answer for them. If one of them does the job, you do not need a custom project." aside={<Shot slug="storeos" product="StoreOS" priority />} />
      <Section><div className="grid gap-3 md:grid-cols-2 lg:gap-4">{products.map((p) => <ProductCard key={p.slug} product={p} />)}</div></Section>
      <Section tone="band">
        <Split title="Which one do you need?">
          <ul className="border-t border-lime-600/25">
            {products.map((p) => (
              <li key={p.slug} className="border-b border-lime-600/25"><Link href={`/products/${p.slug}`} className="group grid grid-cols-[1fr_auto] gap-x-8 gap-y-1 py-5 sm:grid-cols-[10rem_1fr_auto] sm:items-center"><b className="t-card font-medium text-gray-900">{p.name}</b><span className="max-sm:row-start-2">{p.for.join(", ")}</span><ArrowUpRight aria-hidden size={20} className="text-gray-500 transition-transform duration-500 ease-studio group-hover:-translate-y-0.5 group-hover:translate-x-0.5" /></Link></li>
            ))}
          </ul>
        </Split>
      </Section>
      <Closing title="Need something none of these do?" text="We build custom systems too, and we connect them to the products you already use." more={{ label: "See services", href: "/services" }} />
    </>
  );
}
