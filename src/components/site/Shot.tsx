import Image from "next/image";
import { cn } from "@/lib/cn";

/** Real pictures of the systems, from public/work. Nothing here is drawn: a new entry needs a real screenshot. */
const SHOTS: Record<string, { src: string; alt: string; width: number; height: number }> = {
  "marco-polo-hms": { src: "/deck/assets/mp-desktop.webp", alt: "The Marco Polo hotel desktop, with its menu bar and applications.", width: 1500, height: 707 },
  storeos: { src: "/work/storeos-store.webp", alt: "A StoreOS shop selling a linen overshirt, with cash on delivery.", width: 1200, height: 799 },
  dinebd: { src: "/work/dinebd-app.webp", alt: "The DineBD customer app on three phones.", width: 1040, height: 693 },
  banik: { src: "/work/banik-dashboard.webp", alt: "The Banik dashboard, with revenue, expenses and a cash flow chart.", width: 1200, height: 800 },
};
const site = (slug: string, name: string) => ({ src: `/work/${slug}-site.webp`, alt: `The ${name} website.`, width: 1600, height: 1000 });

/** A case study's screenshot, or with `product` the front page of that product's own site. */
export function Shot({ slug, product, className, sizes = "(min-width: 1024px) 50vw, 100vw", priority }: { slug: string; product?: string; className?: string; sizes?: string; priority?: boolean }) {
  const shot = product ? site(slug, product) : SHOTS[slug];
  if (!shot) return null;
  return <Image {...shot} alt={shot.alt} sizes={sizes} priority={priority} className={cn("block h-auto w-full rounded-xl object-cover object-left-top ring-1 ring-black/10", className)} />;
}
