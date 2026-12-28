import { names, SERVICE_GROUPS } from "@/lib/content";
import type { IconKey } from "@/lib/content-schema";
import type { MenuEntry } from "./Header";

const { caseStudies, industries, products, services } = names;
const PRODUCT_ICONS: Record<string, IconKey> = { storeos: "cart", banik: "ledger", flame: "chat", waland: "phone", envland: "key", naiveform: "file" };

export const MENU: MenuEntry[] = [
  {
    label: "Products",
    href: "/products",
    groups: [
      { title: "For shops and sellers", items: products.filter((p) => p.featured).map((p) => ({ label: p.name, href: `/products/${p.slug}`, text: p.category, icon: PRODUCT_ICONS[p.slug] ?? "app" })) },
      { title: "For developers and teams", items: products.filter((p) => !p.featured).map((p) => ({ label: p.name, href: `/products/${p.slug}`, text: p.category, icon: PRODUCT_ICONS[p.slug] ?? "app" })) },
    ],
    note: { text: "What each one does, who it suits and what it costs.", href: "/products", action: "Compare them" },
  },
  {
    label: "Services",
    href: "/services",
    groups: SERVICE_GROUPS.map((g) => ({ title: g.title, items: services.filter((s) => s.group === g.key).map((s) => ({ label: s.title, href: `/services/${s.slug}`, icon: s.icon })) })),
    note: { text: "Tell us what goes wrong on a busy day and we will suggest where to start.", href: "/contact", action: "Talk to us" },
  },
  {
    label: "Work",
    href: "/work",
    groups: [
      { title: "Case studies", items: caseStudies.map((c) => ({ label: c.client === "Graphland product" ? c.title.split(/[:,]/)[0]! : c.client, href: `/work/${c.slug}`, icon: c.icon })) },
      { title: "By industry", items: industries.map((i) => ({ label: i.title, href: `/industries/${i.slug}`, icon: i.icon })) },
    ],
    note: { text: "Six steps from the notebook on the counter to a live system.", href: "/process", action: "See the process" },
  },
  { label: "Pricing", href: "/pricing" },
  { label: "Blog", href: "/blog" },
  { label: "About", href: "/about" },
];
