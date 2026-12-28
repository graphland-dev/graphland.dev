/** The drawn blocks writers can use in documents. See docs/content-guide.md. */
import { SCREENS, type ScreenKind } from "@/lib/content-schema";
import { Screen } from "../screens/Screen";

const split = (line: string) => {
  const [a = "", ...rest] = line.split("|");
  return [a.trim(), rest.join("|").trim()] as const;
};

export function Drawn({ kind, lines }: { kind: "flow" | "layers" | "compare" | "screen"; lines: string[] }) {
  if (kind === "screen") {
    const name = (SCREENS as readonly string[]).includes(lines[0] ?? "") ? (lines[0] as ScreenKind) : "webapp";
    return (
      <figure className="md-drawn">
        <Screen kind={name} className="rounded-[20px]" />
        {lines[1] ? <figcaption>{lines[1]}</figcaption> : null}
      </figure>
    );
  }
  const rows = lines.map(split);
  if (kind === "flow") {
    return (
      <div className="md-drawn @container">
        <ol className={`!list-none !p-0 grid gap-2 ${rows.length > 5 ? "@2xl:grid-cols-3 @2xl:gap-2" : "@2xl:auto-cols-fr @2xl:grid-flow-col @2xl:gap-2"}`}>
          {rows.map(([title, text], i) => (
            <li key={title} className="!m-0 relative flex flex-col rounded-2xl p-5 @2xl:p-4 @3xl:p-5" style={{ background: `color-mix(in srgb, #dff948 ${16 + (i / Math.max(1, rows.length - 1)) * 60}%, #f8fbea)` }}>
              <b className="text-[1rem] font-semibold leading-snug text-ink">{title}</b>
              {text ? <span className="mt-1.5 text-[0.95rem] leading-normal text-gray-700">{text}</span> : null}
              {i < rows.length - 1 ? (
                <svg aria-hidden viewBox="0 0 24 24" className={`${rows.length > 5 && i % 3 === 2 ? "@2xl:hidden " : ""}absolute -bottom-4 left-5 z-[1] size-6 rotate-90 rounded-full bg-ink p-1 text-lime-400 @2xl:-right-4 @2xl:bottom-auto @2xl:left-auto @2xl:top-4 @2xl:rotate-0`}>
                  <path d="M4 12h15M13 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="2.600" />
                </svg>
              ) : null}
            </li>
          ))}
        </ol>
      </div>
    );
  }
  if (kind === "layers") {
    return (
      <div className="md-drawn glass-ink rounded-[20px] p-3 sm:p-4">
        <dl className="grid gap-2">
          {rows.map(([layer, items]) => (
            <div key={layer} className="grid gap-3 rounded-xl bg-white/[0.07] p-4 sm:grid-cols-[9.5rem_1fr] sm:gap-5">
              <dt className="text-[1rem] font-semibold leading-snug text-lime-400">{layer}</dt>
              <dd className="flex flex-wrap gap-2">
                {items.split(",").map((x) => x.trim()).filter(Boolean).map((x) => (
                  <span key={x} className="rounded-lg bg-white/10 px-2.5 py-1 text-[0.9rem] leading-snug text-gray-100">{x}</span>
                ))}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    );
  }
  const [head, ...pairs] = rows;
  return (
    <div className="md-drawn grid gap-px overflow-hidden rounded-2xl bg-gray-200 text-[0.95rem] ring-1 ring-gray-200 leading-snug" role="table">
      <div role="row" className="grid grid-cols-2 gap-px font-semibold">
        <span role="columnheader" className="bg-gray-100 p-4 text-ink">{head?.[0]}</span>
        <span role="columnheader" className="bg-lime-400 p-4 text-ink">{head?.[1]}</span>
      </div>
      {pairs.map(([a, b]) => (
        <div role="row" key={a} className="grid grid-cols-2 gap-px">
          <span role="cell" className="bg-white p-4">{a}</span>
          <span role="cell" className="bg-lime-50 p-4 text-ink">{b}</span>
        </div>
      ))}
    </div>
  );
}
