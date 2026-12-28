/**
 * The part of the content that the browser may have: the company's own details, the names in the menu,
 * and the helpers that format prices and dates. Everything else is in `content.server.ts`, and a page
 * receives only what its loader picks from there.
 */
import { imageSizes, names, site } from "@/data/shared.generated";
import type { Package } from "./content-schema";

export { imageSizes, names, site };
export type * from "./content-schema";

export const SERVICE_GROUPS = [
  { key: "build", title: "Things people use", text: "Websites, apps and stores your customers open." },
  { key: "systems", title: "Systems that run the business", text: "The part behind the counter: stock, money, staff and messages." },
  { key: "care", title: "Keeping it running", text: "Hosting, releases, fixes and advice." },
] as const;

const taka = new Intl.NumberFormat("en-US", { maximumFractionDigits: 2 });
export const money = (amount: number) => `BDT ${taka.format(amount)}`;
export const unitPrice = (p: Pick<Package, "price" | "unit">) => (p.unit === "hour" ? `${money(p.price)} per hour` : money(p.price));

/** The part paid online when a package is booked, in taka, rounded up to a whole taka. */
export const prebookAmount = (p: Pick<Package, "price">) => Math.max(1, Math.ceil((p.price * site.payment_terms[0]!.share) / 100));

export const longDate = (iso: string) => new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(new Date(`${iso}T00:00:00Z`));
export const phoneLabel = site.phone.replace(/^(\+880)(\d{4})(\d{6})$/, "$1 $2 $3");
export const addressLine = `${site.address.street}, ${site.address.city} ${site.address.postal_code}, ${site.address.country}`;
