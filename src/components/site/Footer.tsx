import Link from "next/link";
import { addressLine, industries, phoneLabel, products, services, site } from "@/lib/content";
import { Mark } from "./Mark";
import { PayBar } from "./PayBar";

const COMPANY = [["About", "/about"], ["Work", "/work"], ["Process", "/process"], ["Tools", "/tools"], ["Pricing", "/pricing"], ["Blog", "/blog"], ["Careers", "/careers"], ["Questions", "/faq"], ["Contact", "/contact"], ["Company deck", "/deck"]] as const;
const LEGAL = [["Legal", "/legal"], ["Privacy", "/privacy"], ["Terms", "/terms"], ["Refunds", "/refund"], ["Verify an employee", "/verify"]] as const;

function Column({ title, items }: { title: string; items: readonly (readonly [string, string])[] }) {
  return (
    <div>
      <h2 className="mb-4 text-[13px] font-normal !text-gray-400">{title}</h2>
      <ul className="grid gap-2.5 text-[15px]">{items.map(([label, href]) => <li key={href}><Link href={href} prefetch={false} className="transition-colors hover:text-white">{label}</Link></li>)}</ul>
    </div>
  );
}

export function Footer() {
  return (
    <footer className="on-ink bg-gray-900">
      <div className="wrap pb-10 pt-16 lg:pt-24">
        <div className="grid gap-14 lg:grid-cols-[1.25fr_2.75fr]">
          <div className="max-w-sm">
            <Link href="/" aria-label="Graphland home" className="flex w-fit items-center gap-3 text-white"><span className="grid size-12 place-items-center rounded-full bg-lime-400 text-ink"><Mark className="size-[22px]" /></span><span className="text-[24px] font-semibold tracking-[-0.03em]">Graphland</span></Link>
            <address className="mt-7 grid gap-2 text-[15px] not-italic">
              <span>{addressLine}</span>
              <a href={`mailto:${site.email}`} className="link w-fit">{site.email}</a>
              <a href={`tel:${site.phone}`} className="link w-fit">{phoneLabel}</a>
            </address>
            <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-[15px]">{site.socials.map((s) => <li key={s.href}><a href={s.href} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-white">{s.label}</a></li>)}</ul>
          </div>
          <div className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-4">
            <Column title="Products" items={products.map((p) => [p.name, `/products/${p.slug}`])} />
            <Column title="Services" items={services.map((s) => [s.title, `/services/${s.slug}`])} />
            <Column title="Industries" items={industries.map((i) => [i.title, `/industries/${i.slug}`])} />
            <Column title="Company" items={COMPANY} />
          </div>
        </div>
        <PayBar className="mt-14" />
        <div className="mt-10 flex flex-wrap justify-between gap-x-10 gap-y-4 border-t border-white/10 pt-7 text-[14px] text-gray-400">
          <p>© {new Date().getFullYear()} {site.name}. Trade licence {site.trade_license.number}.</p>
          <ul className="flex flex-wrap gap-x-5 gap-y-2">{LEGAL.map(([label, href]) => <li key={href}><Link href={href} prefetch={false} className="transition-colors hover:text-white">{label}</Link></li>)}</ul>
        </div>
      </div>
    </footer>
  );
}
