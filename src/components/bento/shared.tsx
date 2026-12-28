
import type { CSSProperties, ReactNode } from "react";

import { Bar, Text, type Act } from "@/components/stage";

/** What a kind's render gets besides its scene state. */
export interface TileCtx {
  /** The tile has room for its wide composition (a two-column tile, not compacted). */
  wide: boolean;
  /** Content variant from the CMS tile, e.g. "stock" or "directory" for a table. */
  variant?: string;
}

/**
 * One bento kind: a self-contained miniature UI. `initial` is the resting picture (complete on its
 * own), the script plays one small event on hover or focus (or once in view on touch screens) and
 * `poster` is its end state, shown under reduced motion.
 */
export interface KindSpec<S extends object> {
  label: (variant?: string) => string;
  initial: S;
  poster: S;
  script?: (a: Act<S>) => Promise<void>;
  render: (s: S, ctx: TileCtx) => ReactNode;
}

/** A script from timed patches: wait, then apply, in order; the end holds. */
export function beats<S extends object>(...steps: [number, Partial<S>][]) {
  return async (a: Act<S>) => {
    for (const [ms, patch] of steps) {
      await a.wait(ms);
      await a.set(patch);
    }
    await a.wait(2400);
  };
}

export function define<S extends object>(spec: KindSpec<S>): KindSpec<S> {
  return spec;
}

/** A surface pinned in the stage. Positions are in stage pixels; omit right/bottom to bleed. */
export function Panel({
  children,
  className,
  style,
  raised,
  ...rest
}: {
  children?: ReactNode;
  className?: string;
  style?: CSSProperties;
  raised?: boolean;
} & Record<`data-${string}`, unknown>) {
  return (
    <div className={`zb-panel${raised ? " zb-panel--raised" : ""}${className ? ` ${className}` : ""}`} style={style} {...rest}>
      {children}
    </div>
  );
}

/** A panel's header: a real title and an optional trailing control. */
export function Head({ title, children, sub }: { title: string; children?: ReactNode; sub?: string }) {
  return (
    <div className="zb-head">
      <div className="zb-head__titles">
        <Text className="zb-title">{title}</Text>
        {sub ? <Text className="zb-sub">{sub}</Text> : null}
      </div>
      {children ? <div className="zb-head__end">{children}</div> : null}
    </div>
  );
}

/** Quiet filler rows: a disc, a line and a trailing short line, widths varying. */
export function FillerRows({ widths, disc = true }: { widths: [number, number][]; disc?: boolean }) {
  return (
    <>
      {widths.map(([a, b], i) => (
        <div key={i} className="zb-line">
          {disc ? <Bar w={22} h={22} r={11} tone={2} /> : null}
          <Bar w={a} tone={3} />
          <span className="zb-line__end">
            <Bar w={b} tone={2} />
          </span>
        </div>
      ))}
    </>
  );
}

/** Sample amounts are written small and shown in taka. */
export const money = (n: number) => `৳${Math.round(n * 100).toLocaleString("en-US")}`;

/** Real text in a tile (the kit's `Text` takes only strings; this also takes Roll, Count and spans). */
export function T({ children, className, wrap, style }: { children?: ReactNode; className?: string; wrap?: boolean; style?: CSSProperties }) {
  return (
    <span className={`ss-text${className ? ` ${className}` : ""}`} data-wrap={wrap || undefined} style={style}>
      {children}
    </span>
  );
}
