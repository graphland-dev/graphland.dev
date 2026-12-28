/** Every drawing in the set. See `./kit.tsx` for what each part does. */
import { box, bubble, bust, disc, gear, heart, poly, seal, type Drawing } from "./kit";

/** One plate of a round stack. */
const plate = (y: number, h: number) => `M9 ${y + 6}a23 6.5 0 0 1 46 0v${h}a23 6.5 0 0 1 -46 0Z`;
/** A tick centred on a point. */
const tick = (x: number, y: number, s = 1) => `M${x - 7.4 * s} ${y + 0.6 * s}l${5.2 * s} ${5.2 * s}l${9.6 * s} ${-11 * s}`;

const HULL = "M32 2.5C42 10 45 24 41.5 41a2.5 2.5 0 0 1-2.5 2H25a2.5 2.5 0 0 1-2.5-2C19 24 22 10 32 2.5Z";
const SHIELD = "M26 5.5Q28 4.7 30 5.5L46 11.5Q49 12.7 49 16V29C49 42 40 50 28 55C16 50 7 42 7 29V16Q7 12.7 10 11.5Z";
const PIN = "M32 3c11 0 19 8 19 18.5C51 34 39 43 32 52C25 43 13 34 13 21.5C13 11 21 3 32 3Z";
const AWNING = "M14 7H50Q53 7 54 10L58 25a6.5 6.5 0 0 1-13 0a6.5 6.5 0 0 1-13 0a6.5 6.5 0 0 1-13 0a6.5 6.5 0 0 1-13 0L10 10Q11 7 14 7Z";
const RECEIPT = "M9 12a6 6 0 0 1 6-6h26a6 6 0 0 1 6 6V53l-6.33-4.5L34.33 53L28 48.5L21.67 53L15.33 48.5L9 53Z";
const BELL = "M28 7c10 0 16 7 16 16c0 11 3 13 6 17a2.5 2.5 0 0 1-2 4H8a2.5 2.5 0 0 1-2-4c3-4 6-6 6-17C12 14 18 7 28 7Z";

const rocket: Drawing = { hue: "coral", rotate: 42, back: HULL, front: poly([[32, 26, 4], [54, 40, 4], [54, 54, 4], [32, 46, 4], [10, 54, 4], [10, 40, 4]]), fill: disc(32, 18, 5.5), line: "M32 50v8", lineW: 6 };
const plant: Drawing = { hue: "green", back: "M33 41C33 20 42 7 58 7C58 29 48 41 33 41ZM31 43C31 26 22 17 6 17C6 35 17 43 31 43Z", front: poly([[11, 35, 6], [53, 35, 6], [47, 59, 8], [17, 59, 8]]), white: "M24 47h16" };
const sheet: Drawing = { hue: "blue", back: box(18, 5, 39, 44, 9), front: box(7, 15, 40, 44, 9), white: "M17 28h20M17 37h20M17 46h10" };

export const drawings = {
  website: { hue: "violet", back: box(4, 8, 50, 38, 9), front: disc(41, 39, 18.5), fill: poly([[33, 30, 2.5], [52, 37, 2], [44, 41, 1], [40, 50, 2]]) },
  "web-app": { hue: "blue", back: box(5, 7, 45, 38, 9), front: box(17, 20, 42, 38, 9), white: "M28 48v-8M38 48v-17M48 48v-11", w: 4.2 },
  "mobile-app": { hue: "teal", back: box(10, 4, 32, 55, 9), front: box(21, 21, 39, 26, 9), white: "M31 31h18M31 38h10" },
  ecommerce: { hue: "coral", back: poly([[10, 18, 7], [48, 18, 7], [51, 52, 8], [7, 52, 8]]), line: "M20 20v-3a9 9 0 0 1 18 0v3", front: box(20, 29, 40, 29, 10), white: "M31 39a9 9 0 0 0 18 0" },
  startups: rocket,
  launch: rocket,
  "internal-tools": { hue: "teal", back: gear(24, 24, 15, 20.5), front: box(16, 24, 44, 33, 9), white: "M26 36h22M26 45h13" },
  accounting: { hue: "teal", back: box(18, 5, 39, 44, 9), front: box(7, 15, 40, 44, 9), white: "M17 28h20M17 37h20M17 46h10" },
  "ui-ux": { hue: "coral", back: box(5, 6, 43, 43, 10), white: "M15 17h16M15 25h7", front: poly([[23, 23, 5], [61, 36, 4.5], [46, 45, 3], [38, 61, 4.5]]) },
  database: { hue: "blue", back: plate(5, 21), front: plate(26, 20), white: "M18 24h.01M18 45h.01M28 47.5h13", w: 4 },
  integrations: { hue: "green", rotate: -38, back: box(2, 20, 37, 24, 12), front: box(25, 20, 37, 24, 12), white: "M20 32h24", w: 4.6 },
  chat: { hue: "blue", back: bubble(4, 7, 42, 31, 13), front: bubble(18, 20, 42, 31, 13, "right"), white: "M29 33h18M29 40h11" },
  cloud: { hue: "teal", back: disc(39, 22, 17.5), front: "M18 56a13.5 13.5 0 0 1-1.5-26.9A17 17 0 0 1 49 31.5A12.3 12.3 0 0 1 48 56Z", white: "M32 50v-14M26 41.5l6-6l6 6" },
  ai: { hue: "violet", back: `${disc(32, 8, 4.5)}${box(9, 16, 46, 41, 14)}`, front: box(3, 26, 58, 20, 10), white: "M23 34v4M41 34v4", w: 4.8 },
  shield: { hue: "green", back: SHIELD, front: disc(41, 41, 18), white: tick(41, 41) },
  settings: { hue: "orange", back: gear(25, 25, 16.5, 22), front: disc(40, 40, 19.5), white: disc(40, 40, 6.5) },
  seo: { hue: "coral", back: box(6, 5, 38, 47, 9), front: disc(38, 38, 18), line: "M51 51l7 7", lineW: 6, white: `M15 16h17${tick(38, 38, 0.9)}` },
  education: { hue: "violet", back: poly([[32, 7, 3], [62, 22, 3], [32, 37, 3], [2, 22, 3]]), line: "M56 25v16", lineW: 3.6, front: "M12 27v19c6 11 34 11 40 0V27Z", white: "M23 41h18" },
  hospitality: { hue: "orange", back: `${disc(32, 10, 5)}M9 44a23 26 0 0 1 46 0v3H9Z`, front: box(3, 34, 58, 21, 10), white: "M17 44.5h30" },
  logistics: { hue: "green", back: poly([[30, 21, 4], [49, 21, 5], [60, 34, 4], [60, 49, 5], [30, 49, 4]]), front: box(4, 12, 40, 34, 9), white: "M13 23h17M13 31h10", solid: `${disc(17, 49, 6.5)}${disc(47, 49, 6.5)}`, fill: `${disc(17, 49, 2.4)}${disc(47, 49, 2.4)}` },
  retail: { hue: "coral", back: AWNING, front: box(10, 19, 44, 39, 9), white: "M20 28.5a6 6 0 0 0 12 0a6 6 0 0 0 12 0", solid: box(26, 42, 12, 16, 4) },
  healthcare: { hue: "coral", back: heart(27, 8, 45), front: disc(42, 41, 18), white: "M42 33v16M34 41h16", w: 4.4 },
  growth: plant,
  care: plant,
  users: { hue: "orange", back: `${disc(40, 18, 11)}${bust(40, 32, 38, 54)}`, front: bust(24, 34, 38, 59), solid: disc(23, 24, 8.5) },
  delivery: { hue: "orange", back: box(6, 6, 42, 42, 9), front: box(16, 20, 42, 38, 9), white: "M37 20v11M26 48h9" },
  clock: { hue: "blue", back: disc(26, 26, 21), front: disc(38, 38, 21), white: "M38 26v12l8 5.5" },
  lock: { hue: "violet", back: `${disc(32, 21, 17)}${disc(32, 21, 10)}`, front: box(8, 25, 48, 34, 10), white: "M32 37.5v9", w: 5 },
  analytics: { hue: "orange", back: box(17, 5, 42, 42, 10), front: box(5, 17, 43, 42, 10), white: "M16 48v-8M26.5 48v-18M37 48v-12", w: 4.2 },
  invoice: { hue: "violet", back: RECEIPT, front: disc(42, 41, 18), white: "M18 17h18M35 38h14M35 45h8" },
  location: { hue: "coral", back: PIN, front: disc(32, 49, 28, 11), fill: disc(32, 21, 7.5) },
  megaphone: { hue: "violet", back: `${BELL}${disc(28, 51, 5.5)}`, front: disc(44, 20, 15), white: "M44 13v8M44 27h.01", w: 4 },
  document: sheet,
  journal: sheet,
  check: { hue: "green", back: disc(26, 26, 21), front: disc(38, 38, 21), white: tick(38, 38, 1.2), w: 4.2 },
  payment: { hue: "violet", rotate: -10, back: box(15, 8, 45, 32, 8), front: box(4, 21, 47, 33, 8), white: "M13 32h11M34 32h8", solid: box(12, 43, 14, 4.5, 2.2) },
  paid: { hue: "green", back: box(4, 9, 49, 36, 9), front: disc(43, 41, 18), white: `M13 19h15${tick(43, 41)}` },
  plan: { hue: "blue", back: box(5, 5, 36, 36, 10), front: box(20, 20, 39, 39, 10), white: "M39.5 30v19M30 39.5h19", w: 4.4 },
  organization: { hue: "violet", back: box(6, 5, 35, 52, 9), front: box(21, 23, 38, 36, 9), white: "M16 15h.01M27 15h.01M32 35h3M45 35h3M32 46h3M45 46h3", w: 4.6 },
  verified: { hue: "green", back: seal(27, 27, 20.5, 10), front: disc(41, 41, 18), white: tick(41, 41) },
  email: { hue: "blue", back: box(10, 5, 44, 40, 9), front: box(3, 20, 58, 38, 10), white: "M13 30l19 13.5l19-13.5" },
  identity: { hue: "violet", back: box(17, 9, 44, 36, 9), front: bust(22, 35, 36, 59), solid: disc(22, 24, 9), white: "M42 22h10M42 31h6" },
  discover: { hue: "blue", back: disc(26, 26, 21), front: disc(38, 38, 21), fill: poly([[49, 27, 2.5], [43, 43, 1], [27, 49, 2.5], [33, 33, 1]]) },
  define: { hue: "teal", back: box(5, 5, 40, 44, 9), front: box(16, 15, 43, 44, 9), white: `${tick(30, 30, 0.6)}M43 31h7${tick(30, 45, 0.6)}M43 46h7`, w: 3.4 },
  design: { hue: "coral", back: poly([[32, 61, 2], [12, 33, 7], [20, 9, 3], [44, 9, 3], [52, 33, 7]]), front: box(8, 3, 48, 21, 9), white: "M32 54V37M22 13.5h20" },
  build: { hue: "orange", back: box(5, 5, 36, 36, 10), front: box(20, 20, 39, 39, 10), white: "M35 32.5l-7 7l7 7M44 32.5l7 7l-7 7", w: 4 },
} satisfies Record<string, Drawing>;
