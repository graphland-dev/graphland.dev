/**
 * Which bento kinds each page hero composes, and where. Shared by server pages (to pick a scene and
 * to leave the hero's kinds out of a tile grid) and the client `HeroScene`.
 */

export type Layer = {
  kind: string;
  variant?: string;
  /** Use the kind's two-column composition (860 wide) instead of the one-column one (420). */
  wide?: boolean;
  x: number;
  y: number;
  scale?: number;
};

export type Scene = { label: string; lead: Layer; second?: Layer; compact?: Layer };

export const W = 720;
export const H = 540;
export const CW = 420;
export const CH = 380;

type K = [kind: string, variant?: string];

/** The usual composition: the lead at 1.3x pinned top-left, a second surface overlapping lower right. */
function pair(label: string, lead: K, second?: K, secondY = 250): Scene {
  return {
    label,
    lead: { kind: lead[0], variant: lead[1], x: 0, y: 36, scale: 1.3 },
    second: second ? { kind: second[0], variant: second[1], x: 300, y: secondY } : undefined,
  };
}

export const SCENES: Record<string, Scene> = {
  /* Services */
  websites: {
    label: "A page is published in the site editor, then the audit targets are checked again.",
    lead: { kind: "cms-editor", wide: true, x: 0, y: 30, scale: 1.05 },
    second: { kind: "score-dials", x: 0, y: 290 },
  },
  "web-apps": pair("Monthly revenue ticks up on a dashboard, then the plan switches to yearly.", ["dashboard"], ["billing"], 260),
  "mobile-apps": {
    label: "A field app syncs its offline changes, then a push notification arrives.",
    lead: { kind: "phone-screen", x: 10, y: 30, scale: 1.2 },
    second: { kind: "push", x: 360, y: 150 },
  },
  ecommerce: pair("The payment goes through at checkout, then a bag is added to the next cart.", ["checkout"], ["cart"]),
  "ui-ux-design": {
    label: "A pricing card is resized on the design canvas and its size label follows the handles.",
    lead: { kind: "figma-canvas", wide: true, x: 0, y: 20, scale: 1.05 },
  },
  "internal-tools": pair("A payroll run is checked and approved, then an invoice is marked paid and its ledger entry posts.", ["payroll"], ["invoice"]),
  "accounting-pos": pair("An invoice is marked paid and its ledger entry posts, then the monthly report is sent.", ["invoice"], ["report"]),
  "backend-apis": pair("A failed webhook is retried and delivered, then an API key is copied.", ["webhook-log"], ["api-keys"]),
  "payments-integrations": pair("A missing payment method is connected, then a failed payment webhook is retried and delivered.", ["checkout", "gateway"], ["webhook-log"]),
  "messaging-automation": pair("A customer's question is answered and closed, then a notification arrives.", ["tickets"], ["push"], 270),
  "ai-features": pair("Fields are read from an invoice, then a person confirms the one the model was unsure of.", ["extraction"], ["approval", "review"]),
  "cloud-devops": pair("A deploy pipeline goes green, then the uptime monitor logs a new healthy check.", ["pipeline"], ["uptime"]),
  support: pair("An urgent support request is resolved, then the uptime monitor logs a new check.", ["tickets"], ["uptime"]),

  /* Industries */
  hospitality: pair("A free room is reserved and the booking confirms, then the payment goes through.", ["slots", "rooms"], ["checkout"]),
  "food-delivery": pair("A rider moves along the route and the arrival time drops, then the order flips to delivered.", ["map-tracking"], ["order-timeline"]),
  "retail-wholesale": pair("A low stock item is restocked, then a purchase request is approved.", ["table", "stock"], ["approval", "purchase"]),
  "online-sellers": pair("An item is added to a cart, then the order moves to delivered.", ["cart"], ["order-timeline"]),
  healthcare: {
    label: "A free appointment slot is booked and confirmed, then the confirmation arrives on the patient's phone.",
    lead: { kind: "slots", variant: "clinic", x: 0, y: 36, scale: 1.1 },
    second: { kind: "push", variant: "clinic", x: 360, y: 140 },
  },
  "software-startups": pair("Revenue ticks up and a new subscription lands, then the plan switches to yearly.", ["dashboard"], ["billing"], 260),

  /* Hubs */
  services: pair("Revenue ticks up on a dashboard, then a payroll run is approved.", ["dashboard"], ["payroll"]),
  industries: pair("A rider moves along a delivery route, then a low stock item is restocked.", ["map-tracking"], ["table", "stock"]),
  work: pair("An invoice is marked paid and posted, then a rider moves along a delivery route.", ["invoice"], ["map-tracking"]),
  careers: pair("A candidate moves from applied to interview, then a new person is added to the team directory.", ["kanban", "hiring"], ["table", "directory"]),
  blog: pair("A guide is read from start to finish, and its contents list keeps up.", ["article"]),
  tools: pair("A deploy pipeline goes green, then an API key is copied.", ["pipeline"], ["api-keys"]),
  process: pair("A card moves from in progress to review on the sprint board, then the release pipeline goes green.", ["kanban", "sprint"], ["pipeline"]),
  pricing: pair("A plan switches to yearly billing, then the first invoice is paid.", ["billing"], ["invoice"]),
  about: pair("A payroll run is approved, then a new person joins the team directory.", ["payroll"], ["table", "directory"]),
  faq: pair("Site search narrows its results as the question is typed.", ["search", "site"]),
};
