import { ArrowUpRight } from "lucide-react";
import { Link } from "./Link";
import { Art } from "@/components/glass/Art";
import { postArt } from "@/lib/art";
import { cn } from "@/lib/cn";
import { longDate, money, prebookAmount, unitPrice, type IndustryTile, type Package, type PostTile, type ProductTile, type ServiceTile, type ToolTile, type WorkTile } from "@/lib/content";
import { Cover } from "./Cover";
import { Shot } from "./Shot";
import { Button, Checks, More } from "./ui";

const go = "shrink-0 text-gray-500 transition-transform duration-500 ease-studio group-hover:-translate-y-0.5 group-hover:translate-x-0.5";

/** A tile that is one link: its drawing, then a title and a line at the foot. */
function LinkTile({ href, icon, title, text }: { href: string; icon: string; title: string; text: string }) {
  return (
    <article className="glass-halo glass-halo-hover h-full min-w-0">
      <Link href={href} className="glass-tile group flex h-full flex-col rounded-[24px] p-6 sm:p-7 [.glass-band_&]:bg-white">
        <Art name={icon} size={92} className="h-auto w-[76px] transition-transform duration-500 ease-studio group-hover:-translate-y-1 sm:w-[92px]" />
        <div className="mt-auto pt-12 sm:pt-16">
          <h3 className="t-card flex items-start justify-between gap-4">{title}<ArrowUpRight aria-hidden size={20} className={cn("mt-1", go)} /></h3>
          <p className="mt-1.5 max-w-[46ch] text-[15px] text-gray-600">{text}</p>
        </div>
      </Link>
    </article>
  );
}

export const ServiceCard = ({ service: s }: { service: ServiceTile }) => <LinkTile href={`/services/${s.slug}`} icon={s.icon} title={s.title} text={s.tagline} />;
export const IndustryCard = ({ industry: i }: { industry: IndustryTile }) => <LinkTile href={`/industries/${i.slug}`} icon={i.icon} title={i.title} text={i.tagline} />;
export function ProductCard({ product: p }: { product: ProductTile }) {
  return (
    <article>
      <Link href={`/products/${p.slug}`} className="group block">
        <Shot slug={p.slug} product={p.name} />
        <h3 className="t-card mt-5 underline-offset-4 group-hover:underline">{p.name}</h3>
        <p className="mt-1 max-w-[48ch]">{p.tagline}</p>
      </Link>
    </article>
  );
}

export function PostCard({ post, large }: { post: PostTile; large?: boolean }) {
  return (
    <article className="h-full">
      <Link href={`/blog/${post.slug}`} className={cn("group block", large && "grid items-center gap-x-12 lg:grid-cols-[1.1fr_1fr]")}>
        <Cover art={postArt(post.slug, post.category)} className={large ? "rounded-[24px]" : ""} />
        <div>
          <p className="mt-5 text-[13px] text-gray-500">{post.category}, <time dateTime={post.published_at}>{longDate(post.published_at)}</time>, {post.minutes} minute read</p>
          <h3 className={cn("mt-2 transition-colors group-hover:text-gray-600", large ? "t-sub lg:text-[2.1rem]" : "t-card")}>{post.title}</h3>
          <p className={cn("mt-2 text-gray-600", large ? "max-w-[52ch]" : "line-clamp-2 text-[15px]")}>{post.excerpt}</p>
        </div>
      </Link>
    </article>
  );
}

export function WorkCard({ study }: { study: WorkTile }) {
  return (
    <article>
      <Link href={`/work/${study.slug}`} className="group block">
        <Shot slug={study.slug} className="aspect-[3/2]" />
        <p className="mt-5 text-[15px] text-gray-500">{study.client}</p>
        <h3 className="t-card mt-1 underline-offset-4 group-hover:underline">{study.title}</h3>
      </Link>
    </article>
  );
}

export function PackageCard({ pack }: { pack: Package }) {
  const top = pack.badge === "Popular";
  return (
    <article className={cn("flex h-full flex-col rounded-2xl border p-6 sm:p-7", top ? "glass-mist border-lime-600/40" : "bg-white")}>
      <div className="flex items-start justify-between gap-3">
        <h3 className="t-card">{pack.name}</h3>
        {pack.badge ? <span className={cn("shrink-0 rounded-full px-3 py-1 text-[12px] font-medium text-ink", top ? "bg-lime-400" : "bg-gray-100")}>{pack.badge}</span> : null}
      </div>
      <p className="mt-5 text-[32px] font-medium leading-none tracking-[-0.03em] text-gray-900 tabular-nums">{money(pack.price)}{pack.unit === "hour" ? <span className="ml-1.5 text-[15px] tracking-normal text-gray-500">per hour</span> : null}</p>
      <p className="mt-2.5 text-[13px] text-gray-500">{pack.unit === "hour" ? "1% of the hours you choose is paid now" : `${money(prebookAmount(pack))} now to book`}</p>
      <p className="mt-5 text-[15px]">{pack.summary}</p>
      <Checks items={pack.features} className="mb-8 mt-5 border-t border-lime-600/20 pt-5 text-[15px]" />
      <Button href={`/order?package=${pack.slug}`} tone={top ? "lime" : "ink"} className="mt-auto w-full" aria-label={`Book ${pack.name}, ${unitPrice(pack)}`}>Book this</Button>
    </article>
  );
}

export function ToolChips({ tools }: { tools: ToolTile[] }) {
  return <ul className="flex flex-wrap gap-2">{tools.map((t) => <li key={t.slug} className="chip !py-1.5"><ToolGlyph tool={t} className="size-4" />{t.name}</li>)}</ul>;
}
export function ToolGlyph({ tool, className = "size-6" }: { tool: ToolTile; className?: string }) {
  return tool.path
    ? <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden><path d={tool.path} /></svg>
    : <span aria-hidden className={cn("grid place-items-center rounded-[28%] bg-ink text-[0.65rem] font-semibold text-lime-400", className)}>{tool.name[0]}</span>;
}

export function PaymentSplit({ terms }: { terms: { share: number; title: string; text: string }[] }) {
  const tone = ["bg-ink", "bg-lime-500", "bg-lime-400"];
  return (
    <div className="glass-mist rounded-[24px] p-6 sm:p-8">
      <div className="flex h-14 gap-1.5" aria-hidden>
        {terms.map((t, i) => <span key={t.title} className={cn(tone[i], "flex items-center overflow-hidden rounded-full font-medium text-ink")} style={{ flex: `${t.share} 0 ${i === 0 ? "16px" : "0"}`, paddingInline: i === 0 ? 0 : "1.25rem" }}>{i === 0 ? "" : `${t.share}%`}</span>)}
      </div>
      <ol className="mt-7 grid gap-6 sm:grid-cols-3">
        {terms.map((t) => <li key={t.title}><b className="text-[17px] font-medium text-gray-900">{t.share}% {t.title.toLowerCase()}</b><p className="mt-1 text-[15px]">{t.text}</p></li>)}
      </ol>
    </div>
  );
}

export function Closing({ title = "Tell us about the busy day", text = "Send a few lines about how the work happens now and what goes wrong. We reply within one business day.", more = { label: "See packages and prices", href: "/pricing" } }: { title?: string; text?: string; more?: { label: string; href: string } }) {
  return (
    <section className="px-2 pb-2 sm:px-3 sm:pb-3">
      <div className="relative mx-auto max-w-[1416px] overflow-hidden rounded-[28px] bg-lime-400 text-gray-900 [--focus:var(--color-ink)]">
        <div className="relative grid items-center gap-x-12 gap-y-10 px-6 py-16 sm:px-12 sm:py-20 lg:grid-cols-[1fr_auto] lg:px-16 lg:py-24">
          <div>
            <h2 className="t-display max-w-[15ch]">{title}</h2>
            <p className="t-lead mt-6 max-w-[46ch]">{text}</p>
            <div className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-5"><Button href="/contact" tone="ink">Start a project</Button><More href={more.href}>{more.label}</More></div>
          </div>
          <Art name="chat" size={300} className="hidden lg:block" />
        </div>
      </div>
    </section>
  );
}
