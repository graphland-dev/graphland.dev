/**
 * Compiles `src/data/content` into two modules:
 *
 *   src/data/content.generated.ts   everything, read only on the server (src/lib/content.server.ts)
 *   src/data/shared.generated.ts    the site's own details, the names in the menu and picture sizes; this one reaches the browser
 *
 *   bun scripts/content.ts            check everything and write the module
 *   bun scripts/content.ts --check    check only
 *   bun scripts/content.ts --watch    rebuild when a file changes
 */
import { imageSize } from "image-size";
import { existsSync, readdirSync, readFileSync, watch, writeFileSync } from "node:fs";
import { basename, join } from "node:path";
import { parse as parseJsonc, printParseErrorCode, type ParseError } from "jsonc-parser";
import * as simpleIcons from "simple-icons";
import { parse as parseYaml } from "yaml";
import { z } from "zod";
import * as S from "../src/lib/content-schema";

const ROOT = join(import.meta.dir, "..");
const DIR = join(ROOT, "src/data/content");
const OUT = join(ROOT, "src/data/content.generated.ts");
const SHARED = join(ROOT, "src/data/shared.generated.ts");
let problems: string[] = [];

function check<T extends z.ZodType>(schema: T, value: unknown, where: string): z.infer<T> | null {
  const result = schema.safeParse(value);
  if (result.success) return result.data;
  for (const issue of result.error.issues) problems.push(`${where}: ${issue.path.join(".") || "(root)"}: ${issue.message}`);
  return null;
}

function jsonc(path: string): unknown {
  const errors: ParseError[] = [];
  const value = parseJsonc(readFileSync(path, "utf8"), errors, { allowTrailingComma: true });
  for (const e of errors) problems.push(`${path.replace(ROOT, "")}: ${printParseErrorCode(e.error)} at offset ${e.offset}`);
  return value;
}

const list = (folder: string, ext: string) =>
  existsSync(join(DIR, folder)) ? readdirSync(join(DIR, folder)).filter((f) => f.endsWith(ext)).sort() : [];

function records<T extends z.ZodType>(folder: string, schema: T): z.infer<T>[] {
  return list(folder, ".jsonc").flatMap((file) => {
    const value = check(schema, jsonc(join(DIR, folder, file)), `${folder}/${file}`);
    if (value && (value as unknown as { slug: string }).slug !== basename(file, ".jsonc")) problems.push(`${folder}/${file}: slug does not match the file name`);
    return value ? [value] : [];
  });
}

export const countWords = (body: string) =>
  body.replace(/```[\s\S]*?```/g, " ").replace(/!\[[^\]]*\]\([^)]*\)/g, " ").replace(/\]\([^)]*\)/g, " ")
    .split(/\s+/).filter((w) => /[\p{L}\p{N}]/u.test(w)).length;

function documents<T extends z.ZodType>(folder: string, schema: T): (z.infer<T> & S.Written)[] {
  return list(folder, ".mdx").flatMap((file) => {
    const where = `${folder}/${file}`;
    const match = /^---\n([\s\S]*?)\n---\n([\s\S]*)$/.exec(readFileSync(join(DIR, folder, file), "utf8"));
    if (!match) return problems.push(`${where}: no frontmatter`), [];
    let front: unknown;
    try { front = parseYaml(match[1]!); } catch (e) { return problems.push(`${where}: ${(e as Error).message}`), []; }
    const value = check(schema, front, where);
    if (!value) return [];
    if ((value as unknown as { slug: string }).slug !== basename(file, ".mdx")) problems.push(`${where}: slug does not match the file name`);
    const body = match[2]!.trim();
    if (/^# /m.test(body.replace(/```[\s\S]*?```/g, ""))) problems.push(`${where}: headings start at ##, the page owns the title`);
    const words = countWords(body);
    return [{ ...(value as object), body, words, minutes: Math.max(1, Math.round(words / 220)) } as z.infer<T> & S.Written];
  });
}

function build(write: boolean) {
  problems = [];
  const site = check(S.siteSchema, jsonc(join(DIR, "site.jsonc")), "site.jsonc");
  const team = check(z.array(S.employeeSchema), jsonc(join(DIR, "team.jsonc")), "team.jsonc") ?? [];
  const faqs = check(z.array(S.faqGroupSchema), jsonc(join(DIR, "faqs.jsonc")), "faqs.jsonc") ?? [];
  const tools = (check(z.array(S.toolSchema), jsonc(join(DIR, "tools.jsonc")), "tools.jsonc") ?? []).map((t) => {
    const found = t.icon ? (simpleIcons as unknown as Record<string, { path: string }>)[t.icon] : null;
    if (t.icon && !found) problems.push(`tools.jsonc: ${t.slug}: simple-icons has no ${t.icon}`);
    return { ...t, path: found?.path ?? null };
  });
  const byOrder = <T extends { order: number }>(rows: T[]) => rows.sort((a, b) => a.order - b.order);
  const products = byOrder(records("products", S.productSchema));
  const services = byOrder(records("services", S.serviceSchema));
  const industries = byOrder(records("industries", S.industrySchema));
  const packages = byOrder(records("packages", S.packageSchema));
  const caseStudies = byOrder(documents("case-studies", S.caseStudySchema));
  const posts = documents("posts", S.postSchema).sort((a, b) => b.published_at.localeCompare(a.published_at));
  const pages = documents("pages", S.pageSchema);

  // Every slug that one record uses to name another must exist.
  const has = (rows: { slug: string }[]) => new Set(rows.map((r) => r.slug));
  const known = { tool: has(tools), product: has(products), service: has(services), industry: has(industries), package: has(packages), work: has(caseStudies) };
  const ref = (where: string, kind: keyof typeof known, slugs: (string | null)[]) => {
    for (const s of slugs) if (s && !known[kind].has(s)) problems.push(`${where}: unknown ${kind} "${s}"`);
  };
  for (const p of products) { ref(`products/${p.slug}`, "tool", p.tools); ref(`products/${p.slug}`, "work", [p.case_study]); ref(`products/${p.slug}`, "service", p.service_slugs); }
  for (const s of services) {
    const w = `services/${s.slug}`;
    ref(w, "tool", s.tools); ref(w, "package", s.package_slugs); ref(w, "work", s.work_slugs); ref(w, "product", s.product_slugs); ref(w, "service", s.related);
  }
  for (const i of industries) { const w = `industries/${i.slug}`; ref(w, "service", i.systems.map((x) => x.service_slug)); ref(w, "work", i.work_slugs); ref(w, "product", i.product_slugs); }
  for (const p of packages) ref(`packages/${p.slug}`, "service", [p.service_slug]);
  for (const c of caseStudies) { const w = `case-studies/${c.slug}`; ref(w, "tool", c.tools); ref(w, "service", c.service_slugs); ref(w, "industry", [c.industry]); ref(w, "product", [c.product_slug]); }
  for (const p of posts) { const w = `posts/${p.slug}`; ref(w, "service", p.service_slugs); ref(w, "product", p.product_slugs); }

  // Links and images inside the writing.
  const imageSizes: Record<string, [number, number]> = {};
  const routes = new Set<string>(["/", "/work", "/products", "/services", "/industries", "/pricing", "/order", "/blog", "/about", "/process", "/tools", "/careers", "/faq", "/contact", "/verify", "/legal", "/privacy", "/terms", "/refund", "/deck"]);
  for (const p of products) routes.add(`/products/${p.slug}`);
  for (const p of services) routes.add(`/services/${p.slug}`);
  for (const p of industries) routes.add(`/industries/${p.slug}`);
  for (const p of caseStudies) routes.add(`/work/${p.slug}`);
  for (const p of posts) routes.add(`/blog/${p.slug}`);
  const written = [...caseStudies.map((d) => ["case-studies", d] as const), ...posts.map((d) => ["posts", d] as const), ...pages.map((d) => ["pages", d] as const)];
  for (const [folder, doc] of written) {
    const where = `${folder}/${doc.slug}`;
    for (const m of doc.body.matchAll(/(!?)\[[^\]]*\]\(\s*([^)\s]+)/g)) {
      const target = m[2]!;
      if (!target.startsWith("/")) continue;
      const path = target.split(/[?#]/)[0]!;
      if (!(m[1] ? existsSync(join(ROOT, "public", path)) : routes.has(path) || existsSync(join(ROOT, "public", path)))) problems.push(`${where}: broken link ${target}`);
      else if (m[1]) { const { width, height } = imageSize(readFileSync(join(ROOT, "public", path))); imageSizes[path] = [width, height]; }
    }
    for (const m of doc.body.matchAll(/```screen\s*\n?\s*([a-z]+)/g)) if (!(S.SCREENS as readonly string[]).includes(m[1]!)) problems.push(`${where}: unknown screen ${m[1]}`);
  }
  for (const p of [...products, ...caseStudies]) if (p.logo && !existsSync(join(ROOT, "public", p.logo))) problems.push(`${p.slug}: missing logo ${p.logo}`);

  for (const p of problems) console.error(`  ✗ ${p}`);
  console.log(`content: ${products.length} products, ${services.length} services, ${industries.length} industries, ${packages.length} packages, ${caseStudies.length} case studies, ${posts.length} posts, ${pages.length} pages, ${tools.length} tools, ${problems.length} problems`);
  if (process.argv.includes("--words")) for (const [folder, d] of written) console.log(`  ${String(d.words).padStart(5)}  ${folder}/${d.slug}`);
  if (write && !problems.length) {
    const constant = (name: string, type: string, value: unknown) => `export const ${name}: ${type} = ${JSON.stringify(value, null, 1)};\n`;
    const note = "// Written by scripts/content.ts. Edit src/data/content instead.\n/* eslint-disable */\n";
    writeFileSync(OUT, [
      note, 'import type { CaseStudy, Employee, FaqGroup, Industry, Package, Page, Post, Product, Service, Tool } from "@/lib/content-schema";\n\n',
      constant("team", "Employee[]", team), constant("faqs", "FaqGroup[]", faqs),
      constant("tools", "Tool[]", tools), constant("products", "Product[]", products), constant("services", "Service[]", services),
      constant("industries", "Industry[]", industries), constant("packages", "Package[]", packages),
      constant("caseStudies", "CaseStudy[]", caseStudies), constant("posts", "Post[]", posts), constant("pages", "Page[]", pages),
    ].join(""));
    const names: S.Names = {
      products: products.map(({ slug, name, category, featured }) => ({ slug, name, category, featured })),
      services: services.map(({ slug, title, group, icon }) => ({ slug, title, group, icon })),
      industries: industries.map(({ slug, title, icon }) => ({ slug, title, icon })),
      caseStudies: caseStudies.map(({ slug, title, client, icon }) => ({ slug, title, client, icon })),
    };
    writeFileSync(SHARED, [
      note, 'import type { Names, Site } from "@/lib/content-schema";\n\n',
      constant("site", "Site", site), constant("names", "Names", names), constant("imageSizes", "Record<string, [number, number]>", imageSizes),
    ].join(""));
  }
  return problems.length === 0;
}

const ok = build(!process.argv.includes("--check"));
if (process.argv.includes("--watch")) {
  let timer: ReturnType<typeof setTimeout> | undefined;
  watch(DIR, { recursive: true }, () => { clearTimeout(timer); timer = setTimeout(() => build(true), 150); });
} else if (!ok) process.exit(1);
