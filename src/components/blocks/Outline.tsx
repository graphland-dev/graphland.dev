"use client";
import { useEffect, useState } from "react";

/** The headings of a long document, with the one being read marked. */
export function Outline({ items }: { items: { id: string; title: string }[] }) {
  const [current, setCurrent] = useState(items[0]?.id);
  useEffect(() => {
    let frame = 0;
    const read = () => {
      frame = 0;
      let now = items[0]?.id;
      for (const { id } of items) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top < 160) now = id;
      }
      setCurrent(now);
    };
    const scroll = () => { frame ||= requestAnimationFrame(read); };
    read();
    addEventListener("scroll", scroll, { passive: true });
    return () => { removeEventListener("scroll", scroll); cancelAnimationFrame(frame); };
  }, [items]);
  return (
    <nav aria-label="On this page">
      <p className="mb-3 text-[13px] text-gray-500">On this page</p>
      <ul className="border-l text-[14px] leading-snug">
        {items.map((h) => (
          <li key={h.id}><a href={`#${h.id}`} aria-current={current === h.id ? "location" : undefined} className="-ml-px block border-l-2 border-transparent py-1.5 pl-4 transition-colors hover:text-gray-900 aria-[current]:border-lime-500 aria-[current]:font-medium aria-[current]:text-gray-900">{h.title}</a></li>
        ))}
      </ul>
    </nav>
  );
}
