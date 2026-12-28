import * as Dialog from "@radix-ui/react-dialog";
import { ArrowRight, ArrowUpRight, ChevronDown, Menu, Plus, X } from "lucide-react";
import { Link } from "./Link";
import { useLocation } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { Spot } from "@/components/glass/Art";
import { cn } from "@/lib/cn";
import type { IconKey } from "@/lib/content-schema";
import { Mark, Roll } from "./Mark";

export interface MenuItem { label: string; href: string; text?: string; icon?: IconKey }
export interface MenuGroup { title: string; items: MenuItem[] }
export interface MenuEntry { label: string; href: string; groups?: MenuGroup[]; note?: { text: string; href: string; action: string } }

export function Header({ menu }: { menu: MenuEntry[] }) {
  const path = useLocation({ select: (l) => l.pathname });
  const [open, setOpen] = useState<number | null>(null);
  const [drawer, setDrawer] = useState(false);
  const [moved, setMoved] = useState(false);
  const bar = useRef<HTMLElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => { setOpen(null); setDrawer(false); }, [path]);
  useEffect(() => {
    const read = () => setMoved(scrollY > 24);
    read();
    addEventListener("scroll", read, { passive: true });
    return () => removeEventListener("scroll", read);
  }, []);
  useEffect(() => {
    if (open === null) return;
    const key = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      bar.current?.querySelector<HTMLButtonElement>(`[data-menu="${open}"]`)?.focus();
      setOpen(null);
    };
    const down = (e: PointerEvent) => { if (!bar.current?.contains(e.target as Node)) setOpen(null); };
    document.addEventListener("keydown", key);
    document.addEventListener("pointerdown", down);
    return () => { document.removeEventListener("keydown", key); document.removeEventListener("pointerdown", down); };
  }, [open]);

  const later = (value: number | null, wait: number) => { clearTimeout(timer.current); timer.current = setTimeout(() => setOpen(value), wait); };
  const here = (href: string) => path === href || path.startsWith(`${href}/`);
  const active = open === null ? null : menu[open];

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5">
      <nav ref={bar} aria-label="Main" onMouseLeave={() => later(null, 180)} onMouseEnter={() => clearTimeout(timer.current)}
        onBlur={(e) => { if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget as Node)) setOpen(null); }}
        className={cn("pointer-events-auto relative mx-auto transition-[max-width] duration-700 ease-studio", moved ? "max-w-[1120px]" : "max-w-[1380px]")}>
        <div className="flex h-[54px] items-center rounded-full bg-white/95 p-[7px] shadow-[0_8px_30px_-12px_rgb(44_52_12/0.28)] ring-1 ring-lime-700/15 backdrop-blur-xl">
          <Link href="/" aria-label="Graphland home" className="flex items-center gap-2.5 rounded-full pr-3 text-ink">
            <span className="grid size-10 place-items-center rounded-full bg-lime-400"><Mark className="size-[18px]" /></span>
            <span className="text-[17px] font-semibold tracking-[-0.02em]">Graphland</span>
          </Link>
          <ul className="ml-3 hidden items-center gap-0.5 lg:flex">
            {menu.map((m, i) => {
              const style = cn("flex h-9 items-center gap-1 rounded-full px-3.5 text-[14px] font-medium text-gray-900 transition-colors hover:bg-gray-100", (here(m.href) || open === i) && "bg-gray-100");
              return (
                <li key={m.label}>
                  {m.groups ? (
                    <button type="button" data-menu={i} aria-expanded={open === i} aria-controls="site-menu" className={style} onClick={() => setOpen(open === i ? null : i)} onMouseEnter={() => later(i, open === null ? 90 : 40)}>
                      {m.label}<ChevronDown aria-hidden size={14} className={cn("text-gray-500 transition-transform duration-300", open === i && "rotate-180")} />
                    </button>
                  ) : (
                    <Link href={m.href} className={style} aria-current={here(m.href) ? "page" : undefined} onMouseEnter={() => later(null, 60)}>{m.label}</Link>
                  )}
                </li>
              );
            })}
          </ul>
          <Link href="/contact" data-tone="ink" data-size="nav" className="btn ml-auto !hidden sm:!inline-flex"><Roll>Start a project</Roll><i aria-hidden><ArrowRight size={15} /></i></Link>

          <Dialog.Root open={drawer} onOpenChange={setDrawer}>
            <Dialog.Trigger aria-label="Open menu" className="ml-auto flex h-10 items-center gap-2 rounded-full bg-gray-900 px-4 text-[14px] font-medium text-white sm:ml-2 lg:hidden"><Menu aria-hidden size={16} />Menu</Dialog.Trigger>
            <Dialog.Portal>
              <Dialog.Overlay className="fixed inset-0 z-50 bg-gray-900/40 backdrop-blur-sm data-[state=closed]:animate-out data-[state=closed]:fade-out data-[state=open]:animate-in data-[state=open]:fade-in" />
              <Dialog.Content aria-describedby={undefined} className="fixed inset-x-3 bottom-3 z-50 flex max-h-[calc(100svh-24px)] flex-col overflow-hidden rounded-[24px] bg-white duration-500 ease-sheet data-[state=closed]:animate-out data-[state=closed]:slide-out-to-bottom data-[state=open]:animate-in data-[state=open]:slide-in-from-bottom">
                <div className="flex shrink-0 items-center justify-between px-5 pt-4">
                  <Dialog.Title className="text-[14px] font-medium text-gray-500">Menu</Dialog.Title>
                  <Dialog.Close aria-label="Close menu" className="grid size-10 place-items-center rounded-full bg-gray-100 text-ink"><X aria-hidden size={18} /></Dialog.Close>
                </div>
                <nav aria-label="Mobile" className="flex-1 overflow-y-auto overscroll-contain px-5 pb-3">
                  {menu.map((m) => m.groups ? (
                    <details key={m.label} className="faq border-b">
                      <summary className="flex items-center justify-between py-3.5 text-[26px] font-medium tracking-[-0.02em] text-gray-900">{m.label}<span aria-hidden className="faq-sign grid size-8 place-items-center rounded-full bg-gray-100"><Plus size={16} /></span></summary>
                      <ul className="pb-4">
                        {[{ label: `All ${m.label.toLowerCase()}`, href: m.href }, ...m.groups.flatMap((g) => g.items)].map((x) => (
                          <li key={x.href + x.label}><Link href={x.href} onClick={() => setDrawer(false)} className="block py-2 text-[16px] font-medium text-gray-600">{x.label}</Link></li>
                        ))}
                      </ul>
                    </details>
                  ) : <Link key={m.label} href={m.href} onClick={() => setDrawer(false)} className="block border-b py-3.5 text-[26px] font-medium tracking-[-0.02em] text-gray-900 last:border-0">{m.label}</Link>)}
                </nav>
                <div className="shrink-0 border-t p-3"><Link href="/contact" onClick={() => setDrawer(false)} className="btn w-full"><Roll>Start a project</Roll><i aria-hidden><ArrowRight size={16} /></i></Link></div>
              </Dialog.Content>
            </Dialog.Portal>
          </Dialog.Root>
        </div>

        <div id="site-menu" hidden={!active?.groups} className="absolute left-0 top-full hidden pt-3 lg:[&:not([hidden])]:block">
          {active?.groups ? (
            <div key={open} className="w-max max-w-[calc(100vw-40px)] rounded-[24px] bg-white p-3 shadow-[0_30px_70px_-24px_rgb(44_52_12/0.4)] ring-1 ring-lime-700/15 animate-in fade-in slide-in-from-top-1 duration-200">
              <div className="grid gap-2" style={{ gridTemplateColumns: `repeat(${active.groups.length}, 270px)` }}>
                {active.groups.map((g) => (
                  <div key={g.title}>
                    <p className="px-3 pb-1 pt-2 text-[13px] text-gray-500">{g.title}</p>
                    <ul>
                      {g.items.map((x) => (
                        <li key={x.href}>
                          <Link href={x.href} aria-current={path === x.href ? "page" : undefined} className="flex items-center gap-3 rounded-xl px-2.5 py-1.5 text-gray-900 transition-colors hover:bg-gray-100 aria-[current]:bg-gray-100">
                            {x.icon ? <Spot name={x.icon} size={36} className="shrink-0" /> : null}
                            <span className="text-[14px] font-medium leading-snug">{x.label}{x.text ? <span className="block text-[13px] font-normal text-gray-500">{x.text}</span> : null}</span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
              {active.note ? (
                <Link href={active.note.href} className="glass-mist group mt-3 flex items-center justify-between gap-8 rounded-2xl px-5 py-4 text-[14px]">
                  <span>{active.note.text}</span>
                  <span className="flex shrink-0 items-center gap-1.5 font-medium text-gray-900">{active.note.action}<ArrowUpRight aria-hidden size={16} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" /></span>
                </Link>
              ) : null}
            </div>
          ) : null}
        </div>
      </nav>
    </header>
  );
}
