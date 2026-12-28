"use client";

import type { IconKey } from "@/lib/content-schema";
import { GlassArt, illustrationNames } from "./illustrations";

/** The drawing that stands for each content icon. */
const FOR_ICON: Record<IconKey, string> = {
  globe: "website", app: "web-app", phone: "mobile-app", cart: "ecommerce", rocket: "startups", gear: "internal-tools", ledger: "accounting",
  pen: "ui-ux", server: "database", plug: "integrations", chat: "chat", cloud: "cloud", spark: "ai", shield: "shield", bug: "settings",
  review: "seo", teach: "education", hotel: "hospitality", bike: "logistics", shop: "retail", heart: "healthcare", seed: "growth", users: "users",
  box: "delivery", clock: "clock", key: "lock", chart: "analytics", receipt: "invoice", map: "location", bell: "megaphone", lock: "lock", file: "document",
};
const known = new Set<string>(illustrationNames);
const keyFor = (name: string) => {
  const key = FOR_ICON[name as IconKey] ?? name;
  return known.has(key) ? key : "website";
};

/** A glass illustration. Decorative unless a title is given. */
export function Art({ name, size = 160, title, className }: { name: string; size?: number; title?: string; className?: string }) {
  return <GlassArt name={keyFor(name)} size={size} title={title} className={className} />;
}
/** The same drawing at icon size. */
export function Spot({ name, size = 40, className }: { name: string; size?: number; className?: string }) {
  return <GlassArt name={keyFor(name)} size={size} className={className} />;
}
