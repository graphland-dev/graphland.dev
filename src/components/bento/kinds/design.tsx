
import { Badge, Bar, Button, Check, Count, Roll } from "@/components/stage";

import { define, Head, Panel, T } from "../shared";

/* ------------------------------------------------------------------ */
/* figma-canvas: a selected component resized to a new width            */
/* ------------------------------------------------------------------ */

export const figmaCanvas = define({
  label: () => "Sample design canvas: a selected pricing card is resized from 320 to 390 pixels wide.",
  initial: { w: 320 },
  poster: { w: 390 },
  script: async (a) => {
    await a.wait(450);
    await a.set({ w: 390 });
    await a.wait(2400);
  },
  render: (s, { wide }) => {
    const scale = wide ? 0.62 : 0.56;
    const width = s.w * scale;
    return (
      <div className="zb-canvas">
        {wide ? (
          <Panel className="zb-layers">
            <T className="zb-muted">Layers</T>
            {["Pricing", "Card / Pro", "Header", "Price", "Button"].map((l, i) => (
              <div key={l} className="zb-layer" data-on={i === 1 || undefined} style={{ paddingLeft: 10 + (i > 1 ? 14 : i === 1 ? 7 : 0) }}>
                <span className="zb-layer__glyph" aria-hidden />
                <T className={i === 1 ? "zb-strong" : "zb-text"}>{l}</T>
              </div>
            ))}
          </Panel>
        ) : null}
        <div className="zb-frame" style={{ left: wide ? 300 : 40, top: 64 }}>
          <T className="zb-frame__name">Card / Pro</T>
          <div className="zb-frame__box" style={{ width }}>
            <div className="zb-frame__card">
              <T className="zb-strong">Pro</T>
              <T className="zb-big zb-big--sm">৳4,900</T>
              <Bar w={Math.round(width * 0.6)} tone={3} />
              <Bar w={Math.round(width * 0.45)} tone={2} />
              <span className="zb-frame__btn" />
            </div>
            <span className="zb-handle" data-at="tl" />
            <span className="zb-handle" data-at="tr" />
            <span className="zb-handle" data-at="bl" />
            <span className="zb-handle" data-at="br" />
            <span className="zb-frame__dim">
              <Count value={s.w} className="zb-num" /> × 240
            </span>
          </div>
        </div>
        <div className="zb-frame zb-frame--ghost" style={{ left: wide ? 300 + 390 * scale + 48 : 40 + 390 * scale + 40, top: 64 }}>
          <Bar w={60} h={6} tone={2} />
          <div className="zb-frame__box" style={{ width: 200 }} />
        </div>
      </div>
    );
  },
});

/* ------------------------------------------------------------------ */
/* tokens: the accent token changes, the preview follows                 */
/* ------------------------------------------------------------------ */

const SWATCHES = [
  { name: "surface", hex: "#FFFFFF" },
  { name: "ink", hex: "#1C1C1F" },
  { name: "muted", hex: "#8A8A90" },
];

export const tokens = define({
  label: () => "Sample design tokens: the accent colour changes and the button preview follows.",
  initial: { alt: false },
  poster: { alt: true },
  script: async (a) => {
    await a.wait(450);
    await a.set({ alt: true });
    await a.wait(2400);
  },
  render: (s, { wide }) => {
    const accent = s.alt ? "#0F8F6A" : "#c3e01f";
    return (
      <Panel className="zb-main" data-wide={wide || undefined} style={wide ? { width: 640, left: 110 } : undefined}>
        <Head title="Tokens" sub="Shop UI kit" />
        <div className="zb-tokens" data-wide={wide || undefined}>
          <div className="zb-swatches">
            <div className="zb-swatch" data-focus>
              <span className="zb-swatch__chip" style={{ background: accent }} />
              <T className="zb-strong">accent</T>
              <T className="zb-mono zb-muted">
                <Roll>{accent}</Roll>
              </T>
            </div>
            {SWATCHES.map((t) => (
              <div key={t.name} className="zb-swatch">
                <span className="zb-swatch__chip" style={{ background: t.hex }} />
                <T className="zb-text">{t.name}</T>
                <T className="zb-mono zb-muted">{t.hex}</T>
              </div>
            ))}
          </div>
          <div className="zb-type">
            <T className="zb-type__display">Aa</T>
            <T className="zb-muted">Title 24 / 30</T>
            <T className="zb-muted">Body 15 / 22</T>
            <Button variant="primary" size="medium" className="zb-token-btn" style={{ ["--ss-accent" as string]: accent }}>
              Preview
            </Button>
          </div>
        </div>
      </Panel>
    );
  },
});

/* ------------------------------------------------------------------ */
/* user-flow: the main path lights up step by step                       */
/* ------------------------------------------------------------------ */

const NODES = [
  { id: "a", label: "Sign up", x: 0, y: 0 },
  { id: "b", label: "Verify email", x: 1, y: 0 },
  { id: "c", label: "Create workspace", x: 1, y: 1 },
  { id: "d", label: "Invite team", x: 2, y: 1 },
  { id: "e", label: "Skip for now", x: 2, y: 2 },
];
const EDGES: [string, string, number][] = [
  ["a", "b", 1],
  ["b", "c", 2],
  ["c", "d", 3],
  ["c", "e", 0],
];

export const userFlow = define({
  label: () => "Sample user flow: sign up, verify email, create a workspace, invite the team.",
  initial: { lit: 0 },
  poster: { lit: 3 },
  script: async (a) => {
    for (const lit of [1, 2, 3]) {
      await a.wait(lit === 1 ? 400 : 380);
      await a.set({ lit });
    }
    await a.wait(2400);
  },
  render: (s, { wide }) => {
    const colW = wide ? 250 : 128;
    const rowH = 92;
    const nodeW = wide ? 170 : 116;
    const ox = 28;
    const oy = 36;
    const pos = (id: string) => {
      const n = NODES.find((m) => m.id === id)!;
      return { x: ox + n.x * colW, y: oy + n.y * rowH };
    };
    return (
      <div className="zb-flow">
        <svg className="zb-flow__svg" width="100%" height="100%" aria-hidden>
          {EDGES.map(([f, t, step]) => {
            const a = pos(f);
            const b = pos(t);
            const x1 = a.x + nodeW / 2;
            const y1 = a.y + 20;
            const x2 = b.x + nodeW / 2;
            const y2 = b.y + 20;
            const d = a.y === b.y ? `M${a.x + nodeW} ${y1} H${b.x}` : `M${x1} ${a.y + 40} V${(y1 + y2) / 2} H${x2} V${b.y}`;
            const on = step > 0 && s.lit >= step;
            return <path key={f + t} d={d} className="zb-flow__edge" data-on={on || undefined} data-dashed={step === 0 || undefined} />;
          })}
        </svg>
        {NODES.map((n, i) => {
          const p = pos(n.id);
          const on = (n.id === "a" && s.lit >= 0) || (i > 0 && i < 4 && s.lit >= i);
          return (
            <div key={n.id} className="zb-node" data-on={on || undefined} data-quiet={n.id === "e" || undefined} style={{ left: p.x, top: p.y, width: nodeW }}>
              {n.id !== "e" ? <Check on={on} size={14} /> : null}
              <T className={n.id === "e" ? "zb-muted" : "zb-strong"}>{n.label}</T>
            </div>
          );
        })}
      </div>
    );
  },
});

/* ------------------------------------------------------------------ */
/* extraction: fields read from a document, then confirmed              */
/* ------------------------------------------------------------------ */

const FIELDS = [
  { k: "Vendor", v: "Karim Traders", top: 44, left: 22, w: 120 },
  { k: "Date", v: "12 Nov 2026", top: 74, left: 150, w: 70 },
  { k: "Total", v: "৳124,000", top: 214, left: 140, w: 80 },
];

export const extraction = define({
  label: () => "Sample document extraction: vendor, date and total are read from an invoice and confirmed.",
  initial: { at: 0 },
  poster: { at: 3 },
  script: async (a) => {
    for (const at of [1, 2, 3]) {
      await a.wait(at === 1 ? 400 : 450);
      await a.set({ at });
    }
    await a.wait(2400);
  },
  render: (s, { wide }) => (
    <>
      <div className="zb-paper" style={wide ? { left: 60 } : undefined}>
        <Bar w={90} h={10} tone={4} />
        <div className="zb-paper__lines">
          {[150, 120, 170, 140, 110, 160].map((w, i) => (
            <Bar key={i} w={w} h={6} tone={2} />
          ))}
        </div>
        {FIELDS.map((f, i) => (
          <span key={f.k} className="zb-hl" data-on={s.at > i || undefined} style={{ top: f.top, left: f.left, width: f.w }} />
        ))}
      </div>
      <Panel className="zb-sat" raised style={wide ? { left: 380, top: 44, width: 400 } : { left: 150, top: 120, width: 250 }}>
        <Head title="Extracted">
          <Badge tone={s.at === 3 ? "success" : "neutral"}>
            <Roll>{s.at === 3 ? "3 of 3" : `${s.at} of 3`}</Roll>
          </Badge>
        </Head>
        <div className="zb-list">
          {FIELDS.map((f, i) => (
            <div key={f.k} className="zb-xfield" data-on={s.at > i || undefined}>
              <T className="zb-muted">{f.k}</T>
              <T className="zb-strong zb-xfield__v">{f.v}</T>
              <Check on={s.at > i} size={14} />
            </div>
          ))}
        </div>
      </Panel>
    </>
  ),
});
