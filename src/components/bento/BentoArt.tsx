"use client";

import { cn } from "@/lib/cn";
import { Bar, Stage } from "@/components/stage";

import { auditLog, billing, chart, commandBar, dashboard, form, kanban, roleMatrix, table } from "./kinds/app";
import { cart, checkout, orderTimeline } from "./kinds/commerce";
import { extraction, figmaCanvas, tokens, userFlow } from "./kinds/design";
import { apiKeys, backup, pipeline, uptime, webhookLog } from "./kinds/infra";
import { mapTracking, phoneScreen, push } from "./kinds/mobile";
import { approval, invoice, payroll, report, tickets } from "./kinds/ops";
import { cmsEditor, scoreDials, search } from "./kinds/web";
import { article } from "./kinds/article";
import { slots } from "./kinds/booking";
import type { KindSpec } from "./shared";
import "./bento.css";

/* eslint-disable @typescript-eslint/no-explicit-any */
export const KINDS: Record<string, KindSpec<any>> = {
  dashboard,
  chart,
  table,
  kanban,
  form,
  "cms-editor": cmsEditor,
  "score-dials": scoreDials,
  "role-matrix": roleMatrix,
  billing,
  "command-bar": commandBar,
  "phone-screen": phoneScreen,
  push,
  "map-tracking": mapTracking,
  cart,
  checkout,
  "order-timeline": orderTimeline,
  invoice,
  payroll,
  approval,
  "audit-log": auditLog,
  "webhook-log": webhookLog,
  "api-keys": apiKeys,
  pipeline,
  uptime,
  backup,
  extraction,
  search,
  "figma-canvas": figmaCanvas,
  tokens,
  "user-flow": userFlow,
  tickets,
  report,
  slots,
  article,
};

/** Kinds that have a component. Anything else renders the generic tile (a quiet list window). */
export const IMPLEMENTED_KINDS = Object.keys(KINDS);

export type ArtSpan = "sm" | "wide" | "lg";

/** CMS tiles carry a title and caption but no variant: pick the closest sample from their words. */
const VARIANT_HINTS: Record<string, [RegExp, string][]> = {
  "phone-screen": [[/onboard|prototype|first screen|sign.?up/i, "prototype"]],
  table: [
    [/director|people|staff|employee|team/i, "directory"],
    [/mapping|field|import|migrat/i, "mapping"],
  ],
  chart: [
    [/speed|load|waterfall|performance|page weight/i, "speed"],
    [/sales|orders|revenue by week|store/i, "sales"],
  ],
  "audit-log": [
    [/dependenc|update/i, "updates"],
    [/alert|incident/i, "alerts"],
    [/model|call log|\bai\b|cost/i, "ai"],
  ],
  approval: [
    [/review|confidence|human/i, "review"],
    [/purchase|reorder|order request/i, "purchase"],
  ],
  kanban: [
    [/admission|student|enrol|school|class/i, "admissions"],
    [/hiring|candidate|interview|applicant/i, "hiring"],
    [/research|note|usability|finding|test session/i, "research"],
    [/pipeline|deal|lead|crm/i, "pipeline"],
  ],
  slots: [[/room|hotel|stay|hospitality|travel/i, "rooms"]],
  "api-keys": [[/env|variable|secret/i, "env"]],
  checkout: [[/gateway|methods|connected/i, "gateway"]],
  search: [[/site search|pages|website/i, "site"]],
  "cms-editor": [[/language|translat|bangla|multilingual/i, "translate"]],
  pipeline: [
    [/release|store|app review/i, "release"],
    [/sync/i, "sync"],
  ],
  backup: [[/migrat|import/i, "migration"]],
  report: [
    [/report card|marks|grade|result|exam|student/i, "grades"],
    [/sales|revenue|orders|store/i, "sales"],
  ],
};

export function inferVariant(kind: string, variant: string | undefined, text: string): string | undefined {
  if (variant) return variant;
  return VARIANT_HINTS[kind]?.find(([re]) => re.test(text))?.[1];
}

const SIZES: Record<ArtSpan, { width: number; height: number; compact?: { below: number; width: number; height: number } }> = {
  sm: { width: 420, height: 320 },
  wide: { width: 860, height: 320, compact: { below: 600, width: 420, height: 320 } },
  lg: { width: 860, height: 400, compact: { below: 600, width: 420, height: 340 } },
};

/** The generic tile for kinds without a component: a list panel with one real row. */
const generic: KindSpec<{ on: boolean }> = {
  label: () => "Sample application screen.",
  initial: { on: false },
  poster: { on: false },
  render: () => (
    <div className="zb-panel zb-main">
      <div className="zb-head">
        <Bar w={90} h={8} tone={3} />
      </div>
      {[150, 120, 170, 110, 140].map((w, i) => (
        <div key={i} className="zb-line">
          <Bar w={22} h={22} r={11} tone={2} />
          <Bar w={w} tone={3} />
        </div>
      ))}
    </div>
  ),
};

/**
 * One bento picture. A Stage per tile at its native design size: 420 × 320 for a one-column tile,
 * 860 wide for two columns (recomposed at 420 in a narrow slot). It plays its one event while the
 * pointer is over (or focus is inside) the nearest `[data-ss-hover]` ancestor, once in view on a
 * touch screen, and shows the finished poster under reduced motion.
 */
export function BentoArt({
  kind,
  variant: given,
  hint = "",
  span = "sm",
  tone = "light",
  className,
}: {
  kind: string;
  variant?: string;
  /** The tile's title and caption, used to choose a variant when none is given. */
  hint?: string;
  span?: ArtSpan;
  tone?: "light" | "dark";
  className?: string;
}) {
  const spec = KINDS[kind] ?? generic;
  const variant = inferVariant(kind, given, hint);
  const size = SIZES[span];
  return (
    <div className={cn("zb-ground", className)} data-tone={tone} role="img" aria-label={`Illustration with sample data. ${spec.label(variant)}`}>
      <Stage<any>
        width={size.width}
        height={size.height}
        compact={size.compact}
        fill
        theme={tone}
        accent="#dff948"
        initial={spec.initial}
        poster={spec.poster}
        script={spec.script}
        play="hover"
        className={`zb zb--${span}`}
      >
        {(s, _rect, layout) => spec.render(s, { wide: span !== "sm" && layout === "wide", variant })}
      </Stage>
    </div>
  );
}
