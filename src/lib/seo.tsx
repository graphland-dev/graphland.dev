import type { Metadata } from "next";
import { addressLine, site } from "./content";

export function pageMeta({ title, description, path, image, type = "website", published }: { title: string; description: string; path: string; image?: string; type?: "website" | "article"; published?: string }): Metadata {
  const images = [{ url: image ?? "/og.png", width: 1200, height: 630 }];
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: path },
    openGraph: { title, description, url: path, siteName: site.name, type, images, locale: "en_US", ...(published && type === "article" ? { publishedTime: published } : {}) },
    twitter: { card: "summary_large_image", title, description, images },
  };
}

/** Structured data. `<` is escaped so text can never close the script element. */
export function JsonLd({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}

const abs = (path: string) => new URL(path, site.url).toString();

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
