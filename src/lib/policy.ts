import { createServerFn } from "@tanstack/react-start";
import type { Page } from "./content";
import { getPage } from "./content.server";
import { pageMeta } from "./seo";

type Policy = "privacy" | "terms" | "refund";
/** /privacy, /terms and /refund are the same page with a different document. */
export const loadPolicy = createServerFn().validator((slug: Policy) => slug).handler(async ({ data }) => getPage(data)!);
export const policyMeta = (p?: Page) => (p ? pageMeta({ title: p.seo_title, description: p.seo_description, path: `/${p.slug}` }) : {});
