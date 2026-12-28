import { ArtNotFound } from "@/components/glass/illustrations/not-found";
import { Button, More } from "./ui";

const PLACES = [["Products", "/products"], ["Services", "/services"], ["Pricing", "/pricing"], ["Blog", "/blog"]] as const;

/** The missing page. `preview` is for the design system: no full height, and no second page title. */
export function NotFoundView({ preview }: { preview?: boolean }) {
  const Title = preview ? "h3" : "h1";
  return (
    <div className={`wrap flex flex-col items-center justify-center py-14 text-center ${preview ? "" : "min-h-[calc(100svh-var(--header))]"}`}>
      <ArtNotFound title="404" className="unplugged h-auto w-full max-w-[600px]" />
      <Title className="t-page mt-8 max-w-[18ch]">Nothing is <em className="font-display">plugged in</em> here</Title>
      <p className="t-lead mt-4 max-w-[44ch]">The page may have moved, or the link has a typing mistake.</p>
      <div className="mt-8 flex flex-wrap justify-center gap-3"><Button href="/">Go to the home page</Button><Button href="/work" tone="line">See our work</Button><Button href="/contact" tone="line">Contact us</Button></div>
      <ul className="mt-8 flex flex-wrap justify-center gap-x-6 gap-y-3">{PLACES.map(([l, h]) => <li key={h}><More href={h}>{l}</More></li>)}</ul>
    </div>
  );
}
