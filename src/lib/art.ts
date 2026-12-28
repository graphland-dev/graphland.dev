/** Which drawing stands for a blog post, on its card, its page and its share image. A post without one takes its category's. */
const POST_ART: Record<string, string> = {
  "accept-online-payments-bangladesh": "payment",
  "automate-messenger-replies": "chat",
  "cash-on-delivery-returns": "delivery",
  "choosing-hotel-management-software": "hospitality",
  "double-entry-ledger-in-software": "accounting",
  "facebook-page-to-online-store": "ecommerce",
  "mobile-app-cost-bangladesh": "mobile-app",
  "multi-tenant-saas-design": "database",
  "paper-khata-to-pos": "retail",
  "whatsapp-otp-and-order-updates": "lock",
};
const CATEGORY_ART: Record<string, string> = { Payments: "payment", Messaging: "chat", Commerce: "ecommerce", Operations: "settings", Engineering: "build", Planning: "plan" };
export const postArt = (slug: string, category: string) => POST_ART[slug] ?? CATEGORY_ART[category] ?? "journal";
