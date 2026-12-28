import { addressLine, site } from "./content";

const abs = (path: string) => (path === "/" ? site.url : new URL(path, site.url).toString());

/** The head of a page that search engines should list. */
export function pageMeta({ title, description, path, image = "/og.png", type = "website", published }: { title: string; description: string; path: string; image?: string; type?: "website" | "article"; published?: string }) {
  return {
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: abs(path) },
      { property: "og:site_name", content: site.name },
      { property: "og:locale", content: "en_US" },
      { property: "og:type", content: type },
      { property: "og:image", content: abs(image) },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      ...(published ? [{ property: "article:published_time", content: published }] : []),
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
      { name: "twitter:image", content: abs(image) },
    ],
    links: [{ rel: "canonical", href: abs(path) }],
  };
}
/** The head of a page that stays out of search results. */
export const privateMeta = (title: string, robots = "noindex", description = site.description) => ({ meta: [{ title: `${title} | ${site.name}` }, { name: "description", content: description }, { name: "robots", content: robots }] });

/** Structured data. `<` is escaped so text can never close the script element. */
export function JsonLd({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}

export const organizationLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": abs("/#organization"),
  name: site.name,
  url: site.url,
  logo: abs("/icon.png"),
  email: site.email,
  telephone: site.phone,
  foundingDate: String(site.founded),
  address: { "@type": "PostalAddress", streetAddress: site.address.street, addressLocality: site.address.city, postalCode: site.address.postal_code, addressCountry: "BD" },
  sameAs: site.socials.map((s) => s.href),
};
export const websiteLd = { "@context": "https://schema.org", "@type": "WebSite", name: site.name, url: site.url, publisher: { "@id": abs("/#organization") } };

export const crumbsLd = (trail: { label: string; href: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: trail.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.label, item: abs(c.href) })),
});
export const faqLd = (items: { q: string; a: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: items.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
});
export const articleLd = (a: { title: string; description: string; path: string; date: string; image?: string; words: number }) => ({
  "@context": "https://schema.org",
  "@type": "Article",
  headline: a.title,
  description: a.description,
  datePublished: a.date,
  wordCount: a.words,
  image: abs(a.image ?? "/og.png"),
  mainEntityOfPage: abs(a.path),
  author: { "@id": abs("/#organization"), "@type": "Organization", name: site.name, url: site.url },
  publisher: { "@id": abs("/#organization") },
});
export { abs, addressLine };
