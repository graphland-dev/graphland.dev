import { createFileRoute } from "@tanstack/react-router";
import { site } from "@/lib/content";
import { posts } from "@/lib/content.server";

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

function get() {
  const items = posts.map((p) => `<item><title>${esc(p.title)}</title><link>${site.url}/blog/${p.slug}</link><guid>${site.url}/blog/${p.slug}</guid><pubDate>${new Date(`${p.published_at}T06:00:00Z`).toUTCString()}</pubDate><category>${esc(p.category)}</category><description>${esc(p.excerpt)}</description></item>`).join("");
  return new Response(`<?xml version="1.0" encoding="UTF-8"?><rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom"><channel><title>Graphland blog</title><link>${site.url}/blog</link><description>Guides from the Graphland team.</description><language>en</language><atom:link href="${site.url}/blog/feed.xml" rel="self" type="application/rss+xml"/>${items}</channel></rss>`, { headers: { "Content-Type": "application/rss+xml; charset=utf-8" } });
}

export const Route = createFileRoute("/blog/feed.xml")({ server: { handlers: { GET: get } } });
