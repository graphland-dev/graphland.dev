import { createFileRoute } from "@tanstack/react-router";
import { site } from "@/lib/content";

const PRIVATE = ["/api/", "/order/status/", "/pay/", "/emp/"];
const robots = `User-Agent: *\nAllow: /\n${PRIVATE.map((path) => `Disallow: ${path}\n`).join("")}\nSitemap: ${site.url}/sitemap.xml\n`;

export const Route = createFileRoute("/robots.txt")({ server: { handlers: { GET: () => new Response(robots, { headers: { "Content-Type": "text/plain" } }) } } });
