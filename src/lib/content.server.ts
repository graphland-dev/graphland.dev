/** Every record in `src/data/content`. The `.server` name keeps this file out of the browser: the build fails if a component imports it. */
import { caseStudies, faqs, industries, packages, pages, posts, products, services, team, tools } from "@/data/content.generated";
import type { CaseStudy, Industry, IndustryTile, Post, PostTile, Product, ProductTile, Service, ServiceTile, Tool, ToolTile, WorkTile } from "./content-schema";

export { caseStudies, faqs, industries, packages, pages, posts, products, services, team, tools };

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

export const productTile = ({ slug, name, tagline }: Product): ProductTile => ({ slug, name, tagline });
export const serviceTile = ({ slug, title, tagline, icon }: Service): ServiceTile => ({ slug, title, tagline, icon });
export const industryTile = ({ slug, title, tagline, icon }: Industry): IndustryTile => ({ slug, title, tagline, icon });
export const workTile = ({ slug, title, client }: CaseStudy): WorkTile => ({ slug, title, client });
export const postTile = ({ slug, title, excerpt, category, published_at, minutes }: Post): PostTile => ({ slug, title, excerpt, category, published_at, minutes });
export const toolTile = ({ slug, name, path }: Tool): ToolTile => ({ slug, name, path });
