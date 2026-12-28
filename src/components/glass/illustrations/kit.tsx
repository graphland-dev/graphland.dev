/**
 * The drawing kit, v3: coloured glass.
 *
 *   back    One solid shape in a vivid two-stop gradient. It carries the colour.
 *   front   A frosted pane in the same hue. The back shape is really blurred through it.
 *   white   Marks: ticks, lines, dots. They sit where the pane is over the back shape.
 *   solid   A small part in full colour (a door, a head). It turns white on a dark ground.
 *
 * Each drawing has one hue, from `HUES`. On a dark ground (`.on-ink`) the pane turns to clear
 * glass by variable. Grid 64 x 64, forms inside 3 to 61, soft corners, round caps.
 */
import { useId, type ReactElement, type SVGProps } from "react";

export type GlassArtProps = Omit<SVGProps<SVGSVGElement>, "ref"> & {
  /** Rendered width and height in px. */
  size?: number;
  /** Accessible name. Without one the drawing is decorative. */
  title?: string;
};

export const INK = "#161a0e";
export const LIME = "#dff948";

export const HUES = {
  green: ["#b4ea1e", "#4fae12"], blue: ["#6db1ff", "#2b6cf6"], violet: ["#9c86ff", "#5b37ea"],
  coral: ["#ff8f7a", "#ee3b56"], orange: ["#ffc64a", "#ff7a1a"], teal: ["#46e3c6", "#0d9f97"],
} as const;

export interface Drawing {
  hue: keyof typeof HUES;
  back: string;
  front: string;
  /** White strokes, `w` wide (3.6). */
  white?: string;
  w?: number;
  /** White filled shapes. */
  fill?: string;
  /** Small forms in full colour. */
  solid?: string;
  /** A stroke in full colour behind the pane, such as a handle. */
  line?: string;
  lineW?: number;
  rotate?: number;
}

const FIELD = { x: -32, y: -32, width: 128, height: 128 } as const;

export function GlassDrawing({ drawing: d, size = 160, title, style, ...rest }: GlassArtProps & { drawing: Drawing }): ReactElement {
  const id = `g${useId().replace(/[^a-zA-Z0-9]/g, "")}`;
  const url = (name: string) => `url(#${id}${name})`;
  const [from, to] = HUES[d.hue];
  const hue = (
    <>
      <path d={d.back} fill={url("back")} fillRule="evenodd" />
      {d.line ? <path d={d.line} stroke={url("line")} strokeWidth={d.lineW ?? 5} strokeLinecap="round" /> : null}
    </>
  );
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width={size} height={size} fill="none" style={{ overflow: "visible", ...style }} {...(title ? { role: "img" } : { "aria-hidden": true })} {...rest}>
      {title ? <title>{title}</title> : null}
      <defs>
        <linearGradient id={`${id}back`} x1="0.15" y1="0" x2="0.85" y2="1"><stop stopColor={from} /><stop offset="1" stopColor={to} /></linearGradient>
        <linearGradient id={`${id}line`} gradientUnits="userSpaceOnUse" x1="10" y1="0" x2="54" y2="64"><stop stopColor={from} /><stop offset="1" stopColor={to} /></linearGradient>
        <linearGradient id={`${id}solid`} x1="0.15" y1="0" x2="0.85" y2="1">
          <stop style={{ stopColor: d.fill ? from : `var(--art-solid, ${from})` }} />
          <stop offset="1" style={{ stopColor: d.fill ? to : `var(--art-solid, ${to})` }} />
        </linearGradient>
        <linearGradient id={`${id}pane`} x1="0" y1="0" x2="0.7" y2="1">
          <stop style={{ stopColor: `var(--art-pane, ${from})`, stopOpacity: "var(--art-pane-from, 0.5)" }} />
          <stop offset="1" style={{ stopColor: `var(--art-pane, ${to})`, stopOpacity: "var(--art-pane-to, 0.3)" }} />
        </linearGradient>
        <linearGradient id={`${id}rim`} x1="0" y1="0" x2="1" y2="1"><stop stopColor="#fff" stopOpacity="0.95" /><stop offset="0.5" stopColor="#fff" stopOpacity="0.25" /><stop offset="1" stopColor="#fff" stopOpacity="0.6" /></linearGradient>
        <filter id={`${id}blur`} filterUnits="userSpaceOnUse" {...FIELD}><feGaussianBlur stdDeviation="3.6" /></filter>
        <filter id={`${id}glow`} filterUnits="userSpaceOnUse" {...FIELD}><feDropShadow dx="0" dy="3" stdDeviation="3" floodColor={to} floodOpacity="0.32" /></filter>
        <mask id={`${id}out`} maskUnits="userSpaceOnUse" {...FIELD}><rect {...FIELD} fill="#fff" /><path d={d.front} fill="#000" /></mask>
        <clipPath id={`${id}in`}><path d={d.front} /></clipPath>
      </defs>
      <g transform={d.rotate ? `rotate(${d.rotate} 32 32)` : undefined}>
        <g filter={url("glow")}><g mask={url("out")}>{hue}</g></g>
        <g clipPath={url("in")}>
          <path d={d.front} fill="#fff" style={{ fillOpacity: "var(--art-base, 0.55)" }} />
          <g filter={url("blur")}>{hue}</g>
          <path d={d.front} fill={url("pane")} />
          <path d={d.front} stroke={url("rim")} strokeWidth="1.8" />
        </g>
        {d.solid ? <path d={d.solid} fill={url("solid")} /> : null}
        {d.fill ? <path d={d.fill} fill="#fff" /> : null}
        {d.white ? <path d={d.white} stroke="#fff" strokeWidth={d.w ?? 3.6} strokeLinecap="round" strokeLinejoin="round" /> : null}
      </g>
    </svg>
  );
}

/* ------------------------------------------------------------------- path data -- */

const f = (value: number) => String(Math.round(value * 100) / 100);

/** Rounded rectangle. */
export function box(x: number, y: number, w: number, h: number, r = 4): string {
  const q = Math.min(r, w / 2, h / 2);
  const c = `a${f(q)} ${f(q)} 0 0 1 `;
  return `M${f(x + q)} ${f(y)}h${f(w - 2 * q)}${c}${f(q)} ${f(q)}v${f(h - 2 * q)}${c}${f(-q)} ${f(q)}h${f(2 * q - w)}${c}${f(-q)} ${f(-q)}v${f(2 * q - h)}${c}${f(q)} ${f(-q)}Z`;
}

/** Ellipse; a circle when `ry` is left out. */
export function disc(cx: number, cy: number, rx: number, ry = rx): string {
  const a = `A${f(rx)} ${f(ry)} 0 0 1 `;
  return `M${f(cx - rx)} ${f(cy)}${a}${f(cx + rx)} ${f(cy)}${a}${f(cx - rx)} ${f(cy)}Z`;
}

/** A point; the optional third number rounds that corner. */
export type Pt = readonly [number, number, number?];

/** Closed polygon with softly rounded corners. */
export function poly(pts: readonly Pt[], soft = 2.5): string {
  const count = pts.length;
  let d = "";
  pts.forEach((p, i) => {
    const a = pts[(i - 1 + count) % count]!;
    const b = pts[(i + 1) % count]!;
    const la = Math.hypot(a[0] - p[0], a[1] - p[1]) || 1;
    const lb = Math.hypot(b[0] - p[0], b[1] - p[1]) || 1;
    const r = Math.min(p[2] ?? soft, la * 0.48, lb * 0.48);
    d += `${i ? "L" : "M"}${f(p[0] + ((a[0] - p[0]) / la) * r)} ${f(p[1] + ((a[1] - p[1]) / la) * r)}`;
    d += `Q${f(p[0])} ${f(p[1])} ${f(p[0] + ((b[0] - p[0]) / lb) * r)} ${f(p[1] + ((b[1] - p[1]) / lb) * r)}`;
  });
  return `${d}Z`;
}

/** Gear contour. */
export function gear(cx: number, cy: number, inner: number, outer: number, teeth = 8): string {
  const step = (Math.PI * 2) / teeth;
  const pts: Pt[] = [];
  for (let i = 0; i < teeth; i++) {
    const at = (turn: number, r: number): Pt => [cx + Math.sin(step * (i + turn)) * r, cy - Math.cos(step * (i + turn)) * r];
    pts.push(at(-0.3, inner), at(-0.2, outer), at(0.2, outer), at(0.3, inner));
  }
  return poly(pts, 1.6);
}

/** Scalloped seal. */
export function seal(cx: number, cy: number, r: number, lobes = 10): string {
  const step = (Math.PI * 2) / lobes;
  const at = (i: number) => `${f(cx + Math.sin(step * i) * r)} ${f(cy - Math.cos(step * i) * r)}`;
  const bump = f(r * Math.sin(step / 2) * 1.12);
  let d = `M${at(0)}`;
  for (let i = 1; i <= lobes; i++) d += `A${bump} ${bump} 0 0 1 ${at(i)}`;
  return `${d}Z`;
}

/** Head-and-shoulders: the shoulders, `w` wide from `top` down to `bottom`. */
export function bust(cx: number, top: number, w: number, bottom: number): string {
  const r = w / 2;
  const rise = Math.min(r, bottom - top - 2);
  const c = 2.5;
  return `M${f(cx - r)} ${f(top + rise)}A${f(r)} ${f(rise)} 0 0 1 ${f(cx + r)} ${f(top + rise)}V${f(bottom - c)}Q${f(cx + r)} ${f(bottom)} ${f(cx + r - c)} ${f(bottom)}H${f(cx - r + c)}Q${f(cx - r)} ${f(bottom)} ${f(cx - r)} ${f(bottom - c)}Z`;
}

/** Speech bubble with its tail at the bottom left or right. */
export function bubble(x: number, y: number, w: number, h: number, r: number, tail: "left" | "right" = "left"): string {
  const b = y + h;
  const R = x + w;
  const t = 7;
  const corner = `a${r} ${r} 0 0 1 `;
  const top = `M${f(x + r)} ${f(y)}H${f(R - r)}${corner}${r} ${r}`;
  return tail === "right"
    ? `${top}V${f(b + t - 2)}q0 2.6 -2.3 1.3L${f(R - t - 5)} ${f(b)}H${f(x + r)}${corner}${-r} ${-r}V${f(y + r)}${corner}${r} ${-r}Z`
    : `${top}V${f(b - r)}${corner}${-r} ${r}H${f(x + t + 5)}L${f(x + 2.3)} ${f(b + t - 0.7)}Q${f(x)} ${f(b + t + 0.6)} ${f(x)} ${f(b + t - 2)}V${f(y + r)}${corner}${r} ${-r}Z`;
}

/** Heart centred on `cx`, `w` wide, starting at `top`. */
export function heart(cx: number, top: number, w: number): string {
  const u = w / 2;
  const p = (x: number, y: number) => `${f(cx + x * u)} ${f(top + y * u)}`;
  return `M${p(0, 1.78)}C${p(-0.1, 1.78)} ${p(-1, 1.16)} ${p(-1, 0.56)}C${p(-1, 0.2)} ${p(-0.76, 0)} ${p(-0.5, 0)}C${p(-0.28, 0)} ${p(-0.1, 0.12)} ${p(0, 0.32)}C${p(0.1, 0.12)} ${p(0.28, 0)} ${p(0.5, 0)}C${p(0.76, 0)} ${p(1, 0.2)} ${p(1, 0.56)}C${p(1, 1.16)} ${p(0.1, 1.78)} ${p(0, 1.78)}Z`;
}
