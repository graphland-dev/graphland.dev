/**
 * The shape of every record in `src/data/content`.
 *
 * `scripts/content.ts` checks the folder against these schemas and writes one generated module that
 * the site imports. Nothing on the site reads a database.
 */
import { z } from "zod";

const slug = z.string().regex(/^[a-z0-9]+(-[a-z0-9]+)*$/, "lowercase words joined by hyphens");
const text = z.string().trim().min(1);
const isoDate = z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "YYYY-MM-DD");
const faq = z.object({ q: text, a: text }).strict();
const card = z.object({ title: text, text }).strict();
const seo = { seo_title: text.max(70), seo_description: text.max(175) };

/** The product screens drawn in `src/components/screens`. */
export const SCREENS = [
  "storeos", "banik", "flame", "waland", "envland", "naiveform",
  "marcopolo", "dinebd", "remy",
  "website", "webapp", "mobile", "api", "design", "pipeline", "payment", "ledger", "chat",
] as const;
export const screen = z.enum(SCREENS);
export type ScreenKind = z.infer<typeof screen>;

export const ICONS = [
  "globe", "app", "phone", "cart", "rocket", "gear", "ledger", "pen", "server", "plug", "chat",
  "cloud", "spark", "shield", "bug", "review", "teach", "hotel", "bike", "shop", "heart", "seed",
  "users", "box", "clock", "key", "chart", "receipt", "map", "bell", "lock", "file",
] as const;
export const icon = z.enum(ICONS);
export type IconKey = z.infer<typeof icon>;

export const productSchema = z.object({
  slug, order: z.number(), name: text, category: text,
  tagline: text.max(120), summary: text.max(320),
  url: z.string().url().nullable(),
  status: z.enum(["live", "in-development"]),
  featured: z.boolean().default(false),
  logo: z.string().startsWith("/").nullable(),
  screen,
  for: z.array(text).min(2),
  body: text,
  features: z.array(z.object({ title: text, text, icon }).strict()).min(4),
  steps: z.array(card).min(3),
  facts: z.array(z.object({ label: text, value: text }).strict()).min(3),
  plans: z.array(z.object({
    name: text, price: text, period: text.nullable(), summary: text, features: z.array(text),
  }).strict()).default([]),
  plans_note: text.nullable().default(null),
  tools: z.array(slug).default([]),
  case_study: slug.nullable().default(null),
  service_slugs: z.array(slug).default([]),
  faqs: z.array(faq).min(3),
  ...seo,
}).strict();

export const serviceSchema = z.object({
  slug, order: z.number(), title: text, group: z.enum(["build", "systems", "care"]), icon, screen,
  tagline: text.max(130), summary: text.max(360), body: text,
  highlights: z.array(text).min(3).max(5),
  capabilities: z.array(z.object({ group: text, items: z.array(card).min(2) }).strict()).min(2),
  steps: z.array(card).min(3),
  deliverables: z.array(text).min(4),
  good_fit: z.array(text).min(2), not_fit: z.array(text).min(1),
  timeline: text,
  tools: z.array(slug).min(3),
  package_slugs: z.array(slug).default([]),
  work_slugs: z.array(slug).default([]),
  product_slugs: z.array(slug).default([]),
  related: z.array(slug).default([]),
  faqs: z.array(faq).min(3),
  ...seo,
}).strict();

export const industrySchema = z.object({
  slug, order: z.number(), title: text, icon, screen,
  tagline: text.max(130), summary: text.max(320), body: text,
  problems: z.array(z.object({ title: text, text, icon }).strict()).min(3),
  systems: z.array(z.object({ title: text, text, service_slug: slug }).strict()).min(3),
  work_slugs: z.array(slug).default([]),
  product_slugs: z.array(slug).default([]),
  faqs: z.array(faq).min(2),
  ...seo,
}).strict();

export const packageSchema = z.object({
  slug, order: z.number(), name: text, summary: text,
  service_slug: slug,
  price: z.number().int().positive(), currency: z.literal("BDT"),
  unit: z.enum(["project", "hour"]),
  badge: text.nullable().default(null),
  features: z.array(text).min(3),
  /** Names used by links to the old /gigs page. */
  aliases: z.array(slug).default([]),
}).strict();

export const caseStudySchema = z.object({
  slug, order: z.number(), title: text.max(110), client: text, kind: z.enum(["client", "product"]),
  summary: text.max(320), industry: slug, icon, screen,
  logo: z.string().startsWith("/").nullable(),
  url: z.string().url().nullable(),
  role: text, status: text,
  facts: z.array(z.object({ label: text, value: text }).strict()).min(4).max(7),
  challenges: z.array(card).min(3).max(4),
  layers: z.array(z.object({ title: text, text, bullets: z.array(text).min(2) }).strict()).min(3).max(5),
  /** Checkable facts about the system, never invented results. */
  results: z.array(z.object({ value: text, label: text }).strict()).max(4).default([]),
  tools: z.array(slug).min(4),
  service_slugs: z.array(slug).min(2),
  product_slug: slug.nullable().default(null),
  published_at: isoDate,
  ...seo,
}).strict();

export const postSchema = z.object({
  slug, title: text.max(110), excerpt: text.max(260),
  category: z.enum(["Commerce", "Engineering", "Messaging", "Operations", "Planning", "Payments"]),
  tags: z.array(text).min(2).max(5),
  featured: z.boolean().default(false),
  service_slugs: z.array(slug).default([]),
  product_slugs: z.array(slug).default([]),
  faqs: z.array(faq).min(3).max(6),
  published_at: isoDate,
  ...seo,
}).strict();

export const pageSchema = z.object({
  slug, title: text, summary: text, updated_at: isoDate, ...seo,
}).strict();

export const toolSchema = z.object({
  slug, name: text, icon: z.string().regex(/^si[A-Z0-9]/).nullable(), group: text, url: z.string().url(), used_for: text,
}).strict();

export const employeeSchema = z.object({
  id: text, name: text, designation: text, photo: z.string().startsWith("/").nullable(),
}).strict();

export const faqGroupSchema = z.object({ group: text, items: z.array(faq).min(2) }).strict();

const link = z.object({ label: text, href: text }).strict();
export const siteSchema = z.object({
  name: text, url: z.string().url(), title: text, description: text, founded: z.number(),
  email: z.string().email(), legal_email: z.string().email(), phone: text, whatsapp: text,
  address: z.object({ street: text, city: text, postal_code: text, country: text }).strict(),
  trade_license: z.object({ number: text, file: text }).strict(),
  cal_link: text,
  socials: z.array(link),
  hours: text, reply_time: text,
  payment_terms: z.array(z.object({ share: z.number(), title: text, text }).strict()),
  values: z.array(card),
  process: z.array(z.object({ title: text, text, outputs: z.array(text) }).strict()),
  clients: z.array(z.object({ name: text, logo: text, url: z.string().url().nullable(), invert: z.boolean().default(false), tall: z.boolean().default(false) }).strict()),
}).strict();

export type Product = z.infer<typeof productSchema>;
export type Service = z.infer<typeof serviceSchema>;
export type Industry = z.infer<typeof industrySchema>;
export type Package = z.infer<typeof packageSchema>;
export type CaseStudyMeta = z.infer<typeof caseStudySchema>;
export type PostMeta = z.infer<typeof postSchema>;
export type PageMeta = z.infer<typeof pageSchema>;
export type Tool = z.infer<typeof toolSchema> & { path: string | null };
export type Employee = z.infer<typeof employeeSchema>;
export type FaqGroup = z.infer<typeof faqGroupSchema>;
export type Site = z.infer<typeof siteSchema>;
export type Written = { body: string; words: number; minutes: number };
export type CaseStudy = CaseStudyMeta & Written;
export type Post = PostMeta & Written;
export type Page = PageMeta & Written;

/** What the menu and the footer need of each record. */
export interface Names {
  products: Pick<Product, "slug" | "name" | "category" | "featured">[];
  services: Pick<Service, "slug" | "title" | "group" | "icon">[];
  industries: Pick<Industry, "slug" | "title" | "icon">[];
  caseStudies: Pick<CaseStudy, "slug" | "title" | "client" | "icon">[];
}
/** What the cards show. Pages send these to the browser, never the whole record. */
export type ProductTile = Pick<Product, "slug" | "name" | "tagline">;
export type ServiceTile = Pick<Service, "slug" | "title" | "tagline" | "icon">;
export type IndustryTile = Pick<Industry, "slug" | "title" | "tagline" | "icon">;
export type WorkTile = Pick<CaseStudy, "slug" | "title" | "client">;
export type PostTile = Pick<Post, "slug" | "title" | "excerpt" | "category" | "published_at" | "minutes">;
export type ToolTile = Pick<Tool, "slug" | "name" | "path">;
