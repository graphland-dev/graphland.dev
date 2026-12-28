"use client";

import { useEffect, useRef } from "react";

type Rgb = [number, number, number];
/** Left to right. `deep` is the same hue at full strength, for the edges and the stars between tiles. */
const HUE: { at: number; tint: Rgb; deep: Rgb }[] = [
  { at: 0, tint: [104, 212, 168], deep: [22, 160, 116] },
  { at: 0.22, tint: [160, 228, 96], deep: [92, 178, 34] },
  { at: 0.5, tint: [216, 244, 74], deep: [168, 204, 12] },
  { at: 0.78, tint: [255, 218, 92], deep: [242, 178, 10] },
  { at: 1, tint: [255, 172, 96], deep: [242, 122, 38] },
];
const mix = (a: Rgb, b: Rgb, t: number) => a.map((v, i) => Math.round(v + (b[i]! - v) * t)).join(",");
function hueAt(x: number) {
  const n = Math.max(1, HUE.findIndex((h) => h.at >= x));
  const [a, b] = [HUE[n - 1]!, HUE[n]!];
  const t = Math.min(1, Math.max(0, (x - a.at) / (b.at - a.at)));
  return { tint: mix(a.tint, b.tint, t), deep: mix(a.deep, b.deep, t) };
}
/** A fixed scatter, so a resize draws the same picture again. */
const scatter = (a: number, b: number) => { const n = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return n - Math.floor(n); };

const STREAK = 512;
/** How strongly the strokes show over the colour. */
const TEXTURE = 0.38;
/** Fine horizontal strokes, like brushed metal. Tiled over the coloured parts only. */
function brushed() {
  const sheet = document.createElement("canvas");
  sheet.width = sheet.height = STREAK;
  const ctx = sheet.getContext("2d")!;
  for (let i = 0; i < 2600; i++) {
    const x = scatter(i, 1) * STREAK;
    const y = Math.floor(scatter(i, 2) * STREAK);
    const length = 40 + scatter(i, 3) * 260;
    const light = scatter(i, 4) > 0.38;
    const alpha = (light ? 0.42 : 0.1) * scatter(i, 5);
    // Drawn twice, so a stroke that leaves on the right comes back in on the left.
    for (const from of [x, x - STREAK]) {
      const fade = ctx.createLinearGradient(from, 0, from + length, 0);
      const ink = light ? "255,255,255" : "40,60,10";
      fade.addColorStop(0, `rgba(${ink},0)`);
      fade.addColorStop(0.5, `rgba(${ink},${alpha})`);
      fade.addColorStop(1, `rgba(${ink},0)`);
      ctx.fillStyle = fade;
      ctx.fillRect(from, y, length, 1);
    }
  }
  return sheet;
}

interface Cell { x: number; y: number; rest: number; glow: number; tint: string; deep: string; seed: number }

/** Tiles of coloured light across the hero. They light up under the pointer and fade behind it. Nothing runs once the pointer has left. */
export function TileLight() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current;
    const area = canvas?.parentElement;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !area || !ctx) return;
    const still = matchMedia("(prefers-reduced-motion: reduce)");
    const strokes = brushed();
    let cells: Cell[] = [];
    let cols = 0;
    let size = 0;
    let width = 0;
    let height = 0;
    let frame = 0;
    let last = 0;
    let drift = 0;
    let pointer: { x: number; y: number } | null = null;

    const light = (c: Cell) => Math.min(1, c.rest + c.glow * (1 - c.rest * 0.55));

    function draw() {
      ctx!.clearRect(0, 0, width, height);
      for (const c of cells) {
        const l = light(c);
        if (l < 0.015) continue;
        ctx!.beginPath();
        ctx!.roundRect(c.x, c.y, size, size, size * 0.17);
        ctx!.fillStyle = `rgba(${c.tint},${l * 0.72})`;
        ctx!.fill();
        // A pale wash that sits differently in each tile.
        const wx = c.x + size * (0.15 + scatter(c.seed, 7) * 0.7);
        const wy = c.y + size * (0.35 + scatter(c.seed, 8) * 0.65);
        const wash = ctx!.createRadialGradient(wx, wy, 0, wx, wy, size * 0.75);
        wash.addColorStop(0, `rgba(255,255,255,${0.62 * (1 - c.glow * 0.6)})`);
        wash.addColorStop(1, "rgba(255,255,255,0)");
        ctx!.save();
        ctx!.clip();
        ctx!.fillStyle = wash;
        ctx!.fillRect(c.x, c.y, size, size);
        ctx!.strokeStyle = `rgba(${c.deep},${l * 0.06})`;
        for (const w of [size * 0.16, size * 0.08, 2]) { ctx!.lineWidth = w; ctx!.stroke(); }
        ctx!.restore();
      }
      // A four-point star in the gap where four lit tiles meet.
      for (let i = 0; i + cols < cells.length; i++) {
        if (i % cols === cols - 1) continue;
        const c = cells[i]!;
        const l = Math.min(light(c), light(cells[i + 1]!), light(cells[i + cols]!), light(cells[i + cols + 1]!));
        if (l < 0.06) continue;
        const [x, y, r] = [c.x + size, c.y + size, size * 0.15];
        ctx!.beginPath();
        ctx!.moveTo(x, y - r);
        ctx!.quadraticCurveTo(x, y, x + r, y);
        ctx!.quadraticCurveTo(x, y, x, y + r);
        ctx!.quadraticCurveTo(x, y, x - r, y);
        ctx!.quadraticCurveTo(x, y, x, y - r);
        ctx!.fillStyle = `rgba(${c.deep},${Math.min(0.5, l * 0.85)})`;
        ctx!.fill();
      }
      ctx!.globalCompositeOperation = "source-atop";
      ctx!.globalAlpha = TEXTURE;
      for (let x = -(drift % STREAK); x < width; x += STREAK) for (let y = 0; y < height; y += STREAK) ctx!.drawImage(strokes, x, y);
      ctx!.globalAlpha = 1;
      ctx!.globalCompositeOperation = "source-over";
    }

    function tick(now: number) {
      const step = Math.min(50, now - last) / 1000;
      last = now;
      let moving = false;
      for (const c of cells) {
        let aim = 0;
        if (pointer) {
          const d = Math.hypot(c.x + size / 2 - pointer.x, c.y + size / 2 - pointer.y) / size;
          aim = Math.exp(-(d * d) / 2.6) * (0.55 + scatter(c.seed, 9) * 0.45);
          if (aim < 0.02) aim = 0;
        }
        // Quick to light, slow to fade, so the pointer leaves a trail.
        c.glow += (aim - c.glow) * (1 - Math.exp(-step * (aim > c.glow ? 11 : 2.1)));
        if (Math.abs(aim - c.glow) > 0.004) moving = true;
        else c.glow = aim;
      }
      drift += step * 26;
      draw();
      frame = moving || pointer ? requestAnimationFrame(tick) : 0;
    }
    const wake = () => { if (!frame && !still.matches) { last = performance.now(); frame = requestAnimationFrame(tick); } };

    function build() {
      width = area!.clientWidth;
      height = area!.clientHeight;
      const density = Math.min(2, devicePixelRatio || 1);
      canvas!.width = Math.round(width * density);
      canvas!.height = Math.round(height * density);
      ctx!.setTransform(density, 0, 0, density, 0, 0);
      cols = width < 640 ? 7 : Math.max(12, Math.round(width / 72));
      size = width / cols;
      const reach = width < 640 ? 3.2 : 4.6;
      cells = Array.from({ length: cols * Math.ceil(height / size) }, (_, i) => {
        const c = i % cols;
        const r = Math.floor(i / cols);
        const across = (c + 0.5) / cols;
        const side = Math.abs(across - 0.5) * 2;
        // Deep at both sides, shallow over the headline.
        const depth = 2.1 + side * side * reach;
        const fade = Math.min(1, Math.max(0, (depth - r) / 2.6));
        return { x: c * size, y: r * size, rest: fade * (0.3 + scatter(c, r) * 0.7), glow: 0, ...hueAt(across), seed: i + 1 };
      });
      draw();
    }

    const move = (e: PointerEvent) => { const b = area.getBoundingClientRect(); pointer = { x: e.clientX - b.left, y: e.clientY - b.top }; wake(); };
    const leave = () => { pointer = null; wake(); };
    const sized = new ResizeObserver(build);
    sized.observe(area);
    // Scrolled away: let it settle and stop.
    const seen = new IntersectionObserver(([e]) => { if (!e?.isIntersecting) leave(); });
    seen.observe(area);
    area.addEventListener("pointermove", move);
    area.addEventListener("pointerleave", leave);
    area.addEventListener("pointercancel", leave);
    return () => {
      cancelAnimationFrame(frame);
      sized.disconnect();
      seen.disconnect();
      area.removeEventListener("pointermove", move);
      area.removeEventListener("pointerleave", leave);
      area.removeEventListener("pointercancel", leave);
    };
  }, []);
  return <canvas ref={ref} aria-hidden className="pointer-events-none absolute inset-0 size-full" />;
}
