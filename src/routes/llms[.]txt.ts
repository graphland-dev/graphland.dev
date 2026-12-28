import { createFileRoute } from "@tanstack/react-router";
import { site, unitPrice } from "@/lib/content";
import { caseStudies, industries, packages, posts, products, services } from "@/lib/content.server";

const list = (title: string, rows: string[]) => `## ${title}\n\n${rows.join("\n")}\n`;

function get() {
  const l = (path: string, name: string, text: string) => `- [${name}](${site.url}${path}): ${text}`;
  return new Response([
    `# ${site.name}\n\n> ${site.description}\n`,
    list("Products", products.map((p) => l(`/products/${p.slug}`, p.name, p.tagline))),
    list("Case studies", caseStudies.map((p) => l(`/work/${p.slug}`, p.title, p.summary))),
    list("Services", services.map((p) => l(`/services/${p.slug}`, p.title, p.tagline))),
    list("Industries", industries.map((p) => l(`/industries/${p.slug}`, p.title, p.tagline))),
    list("Packages", packages.map((p) => l(`/order?package=${p.slug}`, p.name, unitPrice(p)))),
    list("Blog", posts.map((p) => l(`/blog/${p.slug}`, p.title, p.excerpt))),
    list("Company", [l("/about", "About", "The company and the team."), l("/pricing", "Pricing", "Packages and payment terms."), l("/contact", "Contact", `${site.email}, ${site.phone}`)]),
  ].join("\n"), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}

export const Route = createFileRoute("/llms.txt")({ server: { handlers: { GET: get } } });
