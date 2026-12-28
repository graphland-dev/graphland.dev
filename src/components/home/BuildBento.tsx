import { ArrowUpRight } from "lucide-react";
import { Link } from "@/components/site/Link";
import { BentoArt, type ArtSpan } from "@/components/bento/BentoArt";
import { Button } from "@/components/site/ui";
import { cn } from "@/lib/cn";

interface Tile { service: string; kind: string; variant?: string; span: ArtSpan; dark?: boolean; lead: string; text: string; wideOnly?: boolean; middleOnly?: boolean }

/** One wide dark tile first, then single tiles that alternate, so no two dark tiles touch. */
const TILES: Tile[] = [
  { service: "web-apps", kind: "dashboard", span: "wide", dark: true, lead: "Web apps", text: "Accounts, billing and the numbers your team opens every morning." },
  { service: "internal-tools", kind: "slots", variant: "rooms", span: "sm", lead: "Hotel systems", text: "Rooms, bookings and bills that agree with each other." },
  { service: "mobile-apps", kind: "phone-screen", span: "sm", lead: "Mobile apps", text: "Work that carries on when the signal drops." },
  { service: "ecommerce", kind: "checkout", span: "sm", dark: true, lead: "Online stores", text: "Cards, mobile wallets and cash on delivery at one checkout." },
  { service: "accounting-pos", kind: "invoice", span: "sm", lead: "Accounting", text: "A payment arrives and the ledger entry posts with it.", wideOnly: true },
  { service: "messaging-automation", kind: "tickets", span: "sm", lead: "Messaging", text: "Replies that go out at midnight, and a person when it matters." },
  { service: "cloud-devops", kind: "pipeline", span: "sm", dark: true, lead: "Releases", text: "Tests that run before anything reaches your customers.", middleOnly: true },
  { service: "accounting-pos", kind: "table", variant: "stock", span: "wide", lead: "Stock", text: "Levels that warn you before a shelf runs empty.", wideOnly: true },
];

export function BuildBento() {
  return (
    <section aria-labelledby="build-title" className="glass-ink on-ink band">
      <div className="wrap">
        <div className="mb-10 flex flex-col gap-6 sm:mb-14 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <h2 id="build-title" className="t-display max-w-[14ch]">What we build</h2>
            <p className="t-lead mt-5 max-w-[46ch]">Websites, apps, stores and the systems behind them, designed and built by one team. Hover over a screen to see it work.</p>
          </div>
          <Button href="/services" className="self-start lg:self-auto">All services</Button>
        </div>
        <ul className="grid gap-3 md:grid-cols-2 lg:grid-cols-3 lg:gap-4">
          {TILES.map((t) => (
            <li key={`${t.service}-${t.kind}`} className={cn("glass-halo glass-halo-hover min-w-0", t.span !== "sm" && "md:col-span-2", t.wideOnly && "hidden md:block", t.middleOnly && "hidden md:block lg:hidden")}>
              <Link href={`/services/${t.service}`} data-ss-hover className={cn("group flex h-full flex-col overflow-hidden rounded-[24px]", t.dark ? "glass-tile-dark text-white" : "glass-tile text-gray-900")}>
                <BentoArt kind={t.kind} variant={t.variant} span={t.span} tone={t.dark ? "dark" : "light"} />
                <span className="flex items-start justify-between gap-4 px-6 pb-6 pt-4 sm:px-7 sm:pb-7">
                  <span className="max-w-[44ch] text-[17px] leading-[1.4] tracking-[-0.01em] sm:text-[19px]"><b className="font-medium">{t.lead}.</b> <span className={t.dark ? "text-gray-400" : "text-gray-500"}>{t.text}</span></span>
                  <ArrowUpRight aria-hidden size={20} className={cn("mt-1 shrink-0 transition-transform duration-500 ease-studio group-hover:-translate-y-0.5 group-hover:translate-x-0.5", t.dark ? "text-gray-400" : "text-gray-500")} />
                </span>
              </Link>
            </li>
          ))}
        </ul>
        <p className="mt-6 text-[13px] text-gray-400">The screens are illustrations with sample data, not client work.</p>
      </div>
    </section>
  );
}
