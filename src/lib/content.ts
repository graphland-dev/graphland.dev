/** Everything the pages read. The data itself is compiled from `src/data/content`. */
import { caseStudies, faqs, industries, packages, pages, posts, products, services, site, team, tools } from "@/data/content.generated";
import type { Package } from "./content-schema";

export { caseStudies, faqs, industries, packages, pages, posts, products, services, site, team, tools };
export type * from "./content-schema";

const find = <T extends { slug: string }>(rows: T[]) => (slug: string) => rows.find((row) => row.slug === slug);
/** The rows named by a list of slugs, in that order. */
const pick = <T extends { slug: string }>(rows: T[]) => (slugs: string[]) => slugs.flatMap((slug) => rows.find((row) => row.slug === slug) ?? []);

export const getProduct = find(products);
export const getService = find(services);
export const getIndustry = find(industries);
export const getCaseStudy = find(caseStudies);
export const getPost = find(posts);
export const getPage = find(pages);
export const getPackage = (slug: string) => packages.find((p) => p.slug === slug || p.aliases.includes(slug));

export const pickProducts = pick(products);
export const pickServices = pick(services);
export const pickPackages = pick(packages);
export const pickWork = pick(caseStudies);
export const pickTools = pick(tools);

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
