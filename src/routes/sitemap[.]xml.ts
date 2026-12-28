import { createFileRoute } from "@tanstack/react-router";
import { site } from "@/lib/content";
import { caseStudies, industries, pages, posts, products, services } from "@/lib/content.server";

function get() {
  const url = (path: string, date?: string) => `<url>\n<loc>${site.url}${path}</loc>\n${date ? `<lastmod>${date}</lastmod>\n` : ""}</url>\n`;
  const urls = [
    ...["", "/products", "/services", "/industries", "/work", "/pricing", "/blog", "/about", "/process", "/tools", "/careers", "/faq", "/contact", "/order", "/legal", "/verify"].map((p) => url(p)),
    ...products.map((p) => url(`/products/${p.slug}`)), ...services.map((p) => url(`/services/${p.slug}`)), ...industries.map((p) => url(`/industries/${p.slug}`)),
    ...caseStudies.map((p) => url(`/work/${p.slug}`, p.published_at)), ...posts.map((p) => url(`/blog/${p.slug}`, p.published_at)), ...pages.map((p) => url(`/${p.slug}`, p.updated_at)),
  ];
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join("")}</urlset>\n`, { headers: { "Content-Type": "application/xml" } });
}

export const Route = createFileRoute("/sitemap.xml")({ server: { handlers: { GET: get } } });
