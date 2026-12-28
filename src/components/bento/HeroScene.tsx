"use client";

import { Stage, type Act } from "@/components/stage";

import { KINDS } from "./BentoArt";
import { CH, CW, H, SCENES, W, type Layer } from "./hero-scenes";
import "./bento.css";
import "./hero-scene.css";

/* eslint-disable @typescript-eslint/no-explicit-any */

/**
 * A hero-scale product scene for a service page: two bento kinds composed on one transparent Stage,
 * the lead surface large and bleeding off the right and bottom, a second surface overlapping it.
 * The lead plays its event, then the second answers it, the result holds, and the scene fades and
 * resets so the loop seam has a visible cause. Reduced motion shows the poster (both finished).
 */
type St = { lead: any; second: any; fade: boolean };

/** An Act that reads and writes one key of the scene state, with long holds shortened. */
function sub(a: Act<St>, key: "lead" | "second", cap = 900): Act<any> {
  const wrap = (patch: any) => (s: St) => ({ [key]: { ...s[key], ...(typeof patch === "function" ? patch(s[key]) : patch) } }) as Partial<St>;
  return new Proxy(a, {
    get(target, prop) {
      if (prop === "set") return (p: any) => target.set(wrap(p));
      if (prop === "put") return (p: any) => target.put(wrap(p));
      if (prop === "snap") return (p: any) => target.snap(wrap(p));
      if (prop === "wait") return (ms: number) => target.wait(Math.min(ms, cap));
      const v = (target as any)[prop];
      return typeof v === "function" ? v.bind(target) : v;
    },
  }) as Act<any>;
}

function LayerView({ layer, state, sceneH, second, compact }: { layer: Layer; state: any; sceneH: number; second?: boolean; compact?: boolean }) {
  const spec = KINDS[layer.kind];
  if (!spec) return null;
  const scale = layer.scale ?? 1;
  const w = layer.wide ? 860 : 420;
  const h = Math.ceil((sceneH - layer.y) / scale) + 24;
  return (
    <div
      className={second ? "zh-layer zh-layer--second" : compact ? "zh-layer zh-layer--compact" : "zh-layer zh-layer--lead"}
      style={{ left: layer.x, top: layer.y, width: w, height: h, transform: scale !== 1 ? `scale(${scale})` : undefined }}
    >
      {spec.render(state, { wide: Boolean(layer.wide), variant: layer.variant })}
    </div>
  );
}

export function HeroScene({ scene: key, single = false, className }: { scene: string; single?: boolean; className?: string }) {
  const base = SCENES[key];
  if (!base) return null;
  // `single` keeps a page modest: the lead surface alone (journal posts, where the text leads).
  const scene = single ? { ...base, second: undefined } : base;
  const lead = KINDS[scene.lead.kind];
  const second = scene.second ? KINDS[scene.second.kind] : undefined;
  const initial: St = { lead: lead.initial, second: second?.initial ?? {}, fade: false };
  const poster: St = { lead: lead.poster, second: second?.poster ?? {}, fade: false };

  const script = async (a: Act<St>) => {
    await a.wait(700);
    a.mark("lead");
    if (lead.script) await lead.script(sub(a, "lead"));
    else await a.set({ lead: lead.poster });
    if (second) {
      a.mark("second");
      if (second.script) await second.script(sub(a, "second", 2600));
      else await a.set({ second: second.poster });
    } else {
      await a.wait(2200);
    }
    // The reset has a cause: the scene fades out, rewinds unseen and comes back.
    a.mark("reset");
    await a.set({ fade: true });
    await a.wait(450);
    await a.snap({ lead: lead.initial, second: second?.initial ?? {} });
    await a.set({ fade: false });
  };

  const compactLayer: Layer = scene.compact ?? { kind: scene.lead.kind, variant: scene.lead.variant, x: 0, y: 0 };

  return (
    <div className={className} data-scene={key} role="img" aria-label={`Illustration with sample data. ${scene.label}`}>
      <Stage<St>
        width={W}
        height={H}
        fill
        compact={{ below: 560, width: CW, height: CH }}
        theme="light"
        accent="#dff948"
        initial={initial}
        poster={poster}
        script={script}
        play="loop"
        className="zb zh"
      >
        {(s, _rect, layout) => (
          <div className="zh-scene" data-fade={s.fade || undefined}>
            {layout === "compact" ? (
              <LayerView layer={compactLayer} state={s.lead} sceneH={CH} compact />
            ) : (
              <>
                <LayerView layer={scene.lead} state={s.lead} sceneH={H} />
                {scene.second ? <LayerView layer={scene.second} state={s.second} sceneH={H} second /> : null}
              </>
            )}
          </div>
        )}
      </Stage>
    </div>
  );
}
