import type { ReactNode } from "react";
import { Markdown, outline } from "@/lib/markdown";
import { Outline } from "./Outline";

/** A long document with its outline beside it. */
export function Article({ body, children }: { body: string; children?: ReactNode }) {
  const items = outline(body);
  return (
    <div className="wrap grid gap-x-16 gap-y-8 py-16 lg:grid-cols-[17rem_minmax(0,1fr)] lg:py-24">
      <aside className="hidden lg:block"><div className="sticky top-28 max-h-[calc(100svh-var(--header)-4rem)] overflow-y-auto pr-2"><Outline items={items} /></div></aside>
      <details className="faq glass-mist rounded-2xl px-5 lg:hidden">
        <summary className="flex items-center justify-between py-4 font-medium text-gray-900">On this page<svg aria-hidden viewBox="0 0 20 20" className="faq-sign size-5"><path d="M10 2v16M2 10h16" stroke="currentColor" strokeWidth="1.6" /></svg></summary>
        <ul className="grid gap-2 pb-5">{items.map((h) => <li key={h.id}><a href={`#${h.id}`} className="underline-offset-4 hover:underline">{h.title}</a></li>)}</ul>
      </details>
      <div className="min-w-0 max-w-[70ch]"><Markdown source={body} className="prose-wide" />{children}</div>
    </div>
  );
}
