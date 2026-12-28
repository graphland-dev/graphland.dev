import { ArrowRight, ArrowUpRight, Check, ChevronLeft, Plus } from "lucide-react";
import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { HeroScene } from "@/components/bento/HeroScene";
import { Spot } from "@/components/glass/Art";
import { cn } from "@/lib/cn";
import { Flutes, Roll } from "./Mark";

export { Flutes, Mark } from "./Mark";

const outside = (href: string) => (/^https?:/.test(href) ? { target: "_blank", rel: "noopener noreferrer" } : {});

type Tone = "lime" | "ink" | "line";
export function Button({ href, tone = "lime", size, children, className = "", ...rest }: { href: string; tone?: Tone; size?: "nav"; children: ReactNode; className?: string } & Omit<ComponentProps<typeof Link>, "href">) {
  return (
    <Link href={href} data-tone={tone} data-size={size} className={cn("btn", className)} {...outside(href)} {...rest}>
      <Roll>{children}</Roll>
      <i aria-hidden><ArrowRight size={16} strokeWidth={2} /></i>
    </Link>
  );
}

export function More({ href, children, className = "" }: { href: string; children: ReactNode; className?: string }) {
  return (
    <Link href={href} {...outside(href)} className={cn("link group inline-flex w-fit items-center gap-1.5 text-[15px]", className)}>
      {children}
      <ArrowUpRight aria-hidden size={16} className="transition-transform duration-500 ease-studio group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
    </Link>
  );
}

const TONES = { white: "", mist: "bg-mist", band: "glass-band", rise: "glass-rise", ink: "glass-ink on-ink" };
export function Section({ children, tone = "white", id, className }: { children: ReactNode; tone?: keyof typeof TONES; id?: string; className?: string }) {
  return <section id={id} className={cn("band", TONES[tone], className)}><div className="wrap">{children}</div></section>;
}

export function Heading({ title, lead, action, className = "" }: { title: ReactNode; lead?: ReactNode; action?: ReactNode; className?: string }) {
  return (
    <div className={cn("mb-10 flex flex-wrap items-end justify-between gap-x-12 gap-y-6 sm:mb-14", className)}>
      <div>
        <h2 className="t-section max-w-[24ch]">{title}</h2>
        {lead ? <p className="t-lead mt-4 max-w-[52ch]">{lead}</p> : null}
      </div>
      {action}
    </div>
  );
}

/** A heading that stays beside a long list. */
export function Split({ title, lead, aside, children, className }: { title: ReactNode; lead?: ReactNode; aside?: ReactNode; children: ReactNode; className?: string }) {
  return (
    <div className={cn("grid gap-x-16 gap-y-10 lg:grid-cols-[34%_minmax(0,1fr)]", className)}>
      <div className="lg:sticky lg:top-28 lg:self-start">
        <h2 className="t-section max-w-[16ch]">{title}</h2>
        {lead ? <p className="t-lead mt-4 max-w-[42ch]">{lead}</p> : null}
        {aside ? <div className="mt-7 grid justify-items-start gap-3">{aside}</div> : null}
      </div>
      <div className="min-w-0">{children}</div>
    </div>
  );
}

/** Numbered steps on ruled rows. */
export function Steps({ items }: { items: { title: string; text: string }[] }) {
  return (
    <ol className="border-t">
      {items.map((s, i) => (
        <li key={s.title} className="grid grid-cols-[2.5rem_1fr] gap-4 border-b py-6 sm:gap-6 sm:py-7">
          <span aria-hidden className="grid size-10 place-items-center rounded-full bg-lime-400 text-[15px] font-medium tabular-nums text-ink">{i + 1}</span>
          <div className="pt-1.5"><h3 className="t-card">{s.title}</h3><p className="mt-1.5 max-w-[60ch]">{s.text}</p></div>
        </li>
      ))}
    </ol>
  );
}

/** Label and value pairs on a glass card. */
export function Facts({ title, items, className, children }: { title?: string; items: { label: string; value: ReactNode }[]; className?: string; children?: ReactNode }) {
  return (
    <div className={cn("glass-mist rounded-2xl p-6 sm:p-7", className)}>
      {title ? <h2 className="t-card mb-3">{title}</h2> : null}
      <dl>{items.map((f) => <div key={f.label} className="border-b border-lime-600/20 py-3 last:border-0 last:pb-0"><dt className="text-[13px] text-gray-500">{f.label}</dt><dd className="mt-0.5 break-words text-[15px] font-medium text-gray-900">{f.value}</dd></div>)}</dl>
      {children}
    </div>
  );
}

/** Points with a glass drawing each. */
export function Points({ items, className }: { items: { title: string; text: string; icon?: string }[]; className?: string }) {
  return (
    <ul className={cn("grid gap-3 sm:grid-cols-2 lg:gap-4", items.length % 4 === 0 ? "lg:grid-cols-4" : "lg:grid-cols-3", className)}>
      {items.map((f) => (
        <li key={f.title} className="glass-mist flex flex-col rounded-[24px] p-6 sm:p-7">
          {f.icon ? <span className="mb-8 grid size-16 place-items-center rounded-2xl bg-white"><Spot name={f.icon} size={44} /></span> : null}
          <h3 className="t-card">{f.title}</h3>
          <p className="mt-2 text-[15px]">{f.text}</p>
        </li>
      ))}
    </ul>
  );
}

export function Crumbs({ trail }: { trail: { label: string; href: string }[] }) {
  return (
    <nav aria-label="Breadcrumb" className="text-[14px] font-medium">
      <ol className="flex flex-wrap items-center gap-x-2">
        {trail.map((c, i) => (
          <li key={c.href} className="flex items-center gap-1">
            {i ? <span aria-hidden>/</span> : <ChevronLeft aria-hidden size={16} />}
            <Link href={c.href} className="text-gray-700 underline-offset-4 hover:text-gray-900 hover:underline">{c.label}</Link>
          </li>
        ))}
      </ol>
    </nav>
  );
}

/** The top of every page. `scene` is a key of SCENES and plays at the right edge; `aside` is any other picture. */
export function PageHead({ title, lead, trail, children, aside, scene }: { title: ReactNode; lead?: ReactNode; trail?: { label: string; href: string }[]; children?: ReactNode; aside?: ReactNode; scene?: string }) {
  const art = Boolean(aside || scene);
  return (
    <section className="glass-rise relative overflow-hidden pt-(--header)">
      <Flutes />
      <div className={cn("wrap relative grid gap-x-10 gap-y-10", art ? "lg:min-h-[540px] lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)]" : "")}>
        <div className={cn("flex flex-col pt-12 sm:pt-16", art ? "max-lg:pb-0 lg:justify-center lg:py-16" : "pb-14 sm:pb-20 lg:pt-24")}>
          {trail ? <div className="mb-5"><Crumbs trail={trail} /></div> : null}
          <h1 className={cn("t-page", art ? "max-w-[16ch]" : "max-w-[22ch]")}>{title}</h1>
          {lead ? <p className="t-lead mt-6 max-w-[48ch] text-gray-700">{lead}</p> : null}
          {children ? <div className="mt-8 flex flex-wrap items-center gap-3">{children}</div> : null}
        </div>
        {scene ? <div className="relative min-w-0"><div className="lg:absolute lg:bottom-0 lg:right-0 lg:w-full lg:max-w-[720px]"><HeroScene scene={scene} /></div></div> : null}
        {aside ? <div className="flex min-w-0 items-center pb-12 lg:py-14">{aside}</div> : null}
      </div>
    </section>
  );
}

export function Faqs({ items }: { items: { q: string; a: string }[] }) {
  return (
    <div className="border-t">
      {items.map((f) => (
        <details key={f.q} className="faq border-b">
          <summary className="flex items-start justify-between gap-6 py-5 text-[16px] font-medium leading-snug text-gray-900 hover:text-gray-600 sm:text-[18px]">
            <span className="pt-1">{f.q}</span>
            <span aria-hidden className="faq-sign grid size-8 shrink-0 place-items-center rounded-full bg-gray-100 text-ink"><Plus size={16} /></span>
          </summary>
          <p className="max-w-[62ch] pb-6 pr-10">{f.a}</p>
        </details>
      ))}
    </div>
  );
}

export function Checks({ items, className = "" }: { items: string[]; className?: string }) {
  return (
    <ul className={cn("grid gap-3", className)}>
      {items.map((t) => (
        <li key={t} className="grid grid-cols-[1.25rem_1fr] gap-3">
          <span aria-hidden className="mt-[0.18em] grid size-5 place-items-center rounded-full bg-lime-400 text-ink"><Check size={12} strokeWidth={3} /></span>
          <span>{t}</span>
        </li>
      ))}
    </ul>
  );
}
