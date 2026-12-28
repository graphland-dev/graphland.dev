import type { MetadataRoute } from "next";
import { caseStudies, industries, pages, posts, products, services, site } from "@/lib/content";

export default function sitemap(): MetadataRoute.Sitemap {
  const url = (path: string, date?: string) => ({ url: `${site.url}${path}`, ...(date ? { lastModified: date } : {}) });
  return [
    ...["", "/products", "/services", "/industries", "/work", "/pricing", "/blog", "/about", "/process", "/tools", "/careers", "/faq", "/contact", "/order", "/legal", "/verify"].map((p) => url(p)),
    ...products.map((p) => url(`/products/${p.slug}`)), ...services.map((p) => url(`/services/${p.slug}`)), ...industries.map((p) => url(`/industries/${p.slug}`)),
    ...caseStudies.map((p) => url(`/work/${p.slug}`, p.published_at)), ...posts.map((p) => url(`/blog/${p.slug}`, p.published_at)), ...pages.map((p) => url(`/${p.slug}`, p.updated_at)),
  ];
}
