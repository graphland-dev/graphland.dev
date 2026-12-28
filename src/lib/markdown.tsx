import { Check } from "lucide-react";
import { imageSizes } from "@/data/content.generated";
import type { ReactNode } from "react";
import { Drawn } from "@/components/blocks/Drawn";

/**
 * A small, safe markdown renderer for the documents in `src/data/content` (server components only).
 *
 * Output is built as React elements, so every piece of source text is escaped by React and raw
 * HTML in the source is shown as literal text — nothing is ever injected as markup.
 *
 * Links: http, https, mailto, site-relative and #anchors only. Images: site-relative paths only.
 *
 * Supported: headings, paragraphs, bold / italic / strikethrough / inline code, links, images
 * (a paragraph that is only an image becomes a figure; its title, or a line in italics right under
 * it, is the caption), ordered,
 * unordered and nested lists, checklists (`- [ ]`, `- [x]`), blockquotes, callouts
 * (`> [!NOTE]`, `> [!TIP]`, `> [!WARNING]`…), fenced code, tables, horizontal rules and the drawn
 * blocks `flow`, `layers`, `compare`, `screen` and `bn` (a Bangla translation).
 */

function isRelative(u: string) {
  return u.startsWith("/") && !u.startsWith("//") && !u.startsWith("/\\");
}

export function safeLinkUrl(url: string): string | null {
  const u = url.trim();
  if (isRelative(u) || u.startsWith("#")) return u;
  if (/^(https?:\/\/|mailto:)/i.test(u)) return u;
  return null;
}

export function safeImageUrl(url: string): string | null {
  const u = url.trim();
  return isRelative(u) ? u : null;
}

const IMAGE_SRC = String.raw`!\[([^\]]*)\]\(\s*([^)\s]+)(?:\s+"([^"]*)")?\s*\)`;
const INLINE_RE = new RegExp(
  [
    `(${IMAGE_SRC})`, // 1: image, 2 alt, 3 src, 4 title
    String.raw`(\[([^\]]+)\]\(\s*([^)\s]+)(?:\s+"[^"]*")?\s*\))`, // 5: link, 6 text, 7 href
    "(`([^`]+)`)", // 8: code, 9
    String.raw`(\*\*([^*]+)\*\*)`, // 10: bold, 11
    String.raw`(__([^_]+)__)`, // 12: bold, 13
    String.raw`(~~([^~]+)~~)`, // 14: strike, 15
    String.raw`(\*([^*\s][^*]*)\*)`, // 16: em, 17
    String.raw`(\b_([^_\s][^_]*)_\b)`, // 18: em, 19
    String.raw`(<((?:https?:\/\/|mailto:)[^>\s]+)>)`, // 20: autolink, 21
  ].join("|"),
);
/**
 * Backslash escapes (`\\[`) and the entities editors write (`&amp;`) stand for plain characters.
 * They are held as private-use characters while marks are matched, so an escaped `[` cannot start a
 * link, and turned back by `plain` where text is written out.
 */
const HOLD = 0xe000;
const hold = (character: string) => String.fromCharCode(HOLD + character.charCodeAt(0));
const ENTITIES: Record<string, string> = { "&amp;": "&", "&lt;": "<", "&gt;": ">", "&quot;": '"', "&#39;": "'" };
const protect = (text: string) =>
  text.replace(/\\([!-/:-@[-`{-~])/g, (_, character: string) => hold(character)).replace(/&(?:amp|lt|gt|quot|#39);/g, (entity) => hold(ENTITIES[entity]!));
const plain = (text: string) => text.replace(/[\ue021-\ue07e]/g, (character) => String.fromCharCode(character.charCodeAt(0) - HOLD));
const CAPTION_RE = /^\*([^*]+)\*$/;
const ONLY_IMAGE_RE = new RegExp(`^${IMAGE_SRC}$`);

function inline(text: string, keyPrefix: string): ReactNode[] {
  const out: ReactNode[] = [];
  let rest = protect(text);
  let i = 0;
  while (rest) {
    const m = INLINE_RE.exec(rest);
    if (!m) {
      out.push(plain(rest));
      break;
    }
    if (m.index > 0) out.push(plain(rest.slice(0, m.index)));
    const key = `${keyPrefix}-${i++}`;
    if (m[1]) {
      const src = safeImageUrl(plain(m[3]));
      out.push(
        src ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img key={key} src={src} alt={plain(m[2])} loading="lazy" className="inline-block max-w-full rounded-xl" />
        ) : (
          plain(m[2])
        ),
      );
    } else if (m[5] || m[20]) {
      const href = safeLinkUrl(plain(m[7] ?? m[21]));
      const label = m[6] ?? m[21];
      const external = href ? /^https?:\/\//i.test(href) : false;
      out.push(
        href ? (
          <a key={key} href={href} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
            {m[6] ? inline(label, key) : plain(label)}
          </a>
        ) : (
          label
        ),
      );
    } else if (m[8]) {
      out.push(<code key={key}>{plain(m[9])}</code>);
    } else if (m[10] || m[12]) {
      out.push(<strong key={key}>{inline(m[11] ?? m[13], key)}</strong>);
    } else if (m[14]) {
      out.push(<del key={key}>{inline(m[15], key)}</del>);
    } else {
      out.push(<em key={key}>{inline(m[17] ?? m[19], key)}</em>);
    }
    rest = rest.slice(m.index + m[0].length);
  }
  return out;
}

const UL_RE = /^(\s*)[-*+]\s+(.*)$/;
const OL_RE = /^(\s*)\d+[.)]\s+(.*)$/;
const HEADING_RE = /^(#{1,6})\s+(.*?)\s*#*\s*$/;
const HR_RE = /^\s*([-*_])(\s*\1){2,}\s*$/;
const FENCE_RE = /^\s*(```|~~~)\s*([\w-]*)/;
const QUOTE_RE = /^\s*>/;
const TABLE_DIVIDER_RE = /^\s*\|?\s*:?-{2,}:?\s*(\|\s*:?-{2,}:?\s*)*\|?\s*$/;
const CHECK_RE = /^\[( |x|X)\]\s+(.*)$/;
const CALLOUT_RE = /^\[!(NOTE|TIP|INFO|IMPORTANT|WARNING|CAUTION)\]\s*(.*)$/i;

function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[`*_~[\]()]/g, "")
    .replace(/[^\p{L}\p{M}\p{N}]+/gu, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);
}

function splitRow(line: string): string[] {
  const trimmed = line.trim().replace(/^\|/, "").replace(/\|$/, "");
  return trimmed.split(/(?<!\\)\|/).map((cell) => cell.trim().replace(/\\\|/g, "|"));
}

interface ListItem {
  text: string;
  children: string[];
}

/** Parse one list (all items at the indentation of the first line); deeper lines become children. */
function renderList(listLines: string[], key: string): ReactNode {
  const first = listLines[0];
  const ordered = OL_RE.test(first) && !UL_RE.test(first);
  const baseIndent = (ordered ? OL_RE : UL_RE).exec(first)![1].length;
  const items: ListItem[] = [];
  for (const line of listLines) {
    const m = UL_RE.exec(line) ?? OL_RE.exec(line);
    if (m && m[1].length <= baseIndent) {
      items.push({ text: m[2], children: [] });
    } else if (items.length) {
      const current = items[items.length - 1];
      if (m) current.children.push(line);
      else if (current.children.length) current.children[current.children.length - 1] += ` ${line.trim()}`;
      else current.text += ` ${line.trim()}`;
    }
  }
  const checklist = !ordered && items.length > 0 && items.every((item) => CHECK_RE.test(item.text));
  const children = items.map((item, n) => {
    const k = `${key}-${n}`;
    const nested = item.children.length ? renderList(item.children, `${k}-n`) : null;
    const check = checklist ? CHECK_RE.exec(item.text) : null;
    if (check) {
      const checked = check[1] !== " ";
      return (
        <li key={k}>
          <span className="md-check" data-checked={checked} role="img" aria-label={checked ? "Done" : "Not done"}>
            {checked ? <Check aria-hidden size={12} strokeWidth={3.5} /> : null}
          </span>
          <span>
            {inline(check[2], k)}
            {nested}
          </span>
        </li>
      );
    }
    return (
      <li key={k}>
        {inline(item.text, k)}
        {nested}
      </li>
    );
  });
  if (ordered) return <ol key={key}>{children}</ol>;
  return (
    <ul key={key} className={checklist ? "md-checklist" : undefined}>
      {children}
    </ul>
  );
}

function renderBlocks(source: string, keyPrefix: string, used: Map<string, number>): ReactNode[] {
  const lines = source.replace(/\r\n?/g, "\n").split("\n");
  const blocks: ReactNode[] = [];
  let i = 0;
  let key = 0;

  const isBlockStart = (line: string) =>
    HEADING_RE.test(line) || UL_RE.test(line) || OL_RE.test(line) || FENCE_RE.test(line) || HR_RE.test(line) || QUOTE_RE.test(line);

  while (i < lines.length) {
    const line = lines[i];
    const k = `${keyPrefix}${key++}`;

    if (!line.trim()) {
      i++;
      continue;
    }

    const fence = FENCE_RE.exec(line);
    if (fence) {
      const code: string[] = [];
      i++;
      while (i < lines.length && !lines[i].trim().startsWith(fence[1])) code.push(lines[i++]);
      i++;
      const lang = fence[2] ?? "";
      if (lang === "bn") {
        blocks.push(<div key={k} lang="bn" className="md-bn">{renderBlocks(code.join("\n"), `${k}bn`, used)}</div>);
      } else if (lang === "flow" || lang === "layers" || lang === "compare" || lang === "screen") {
        blocks.push(<Drawn key={k} kind={lang} lines={code.map((l) => l.trim()).filter(Boolean)} />);
      } else {
        blocks.push(
          <div key={k} className="md-code" tabIndex={0} role="region" aria-label={lang ? `${lang} code` : "Code"}>
            <pre>
              <code>{code.join("\n")}</code>
            </pre>
          </div>,
        );
      }
      continue;
    }

    if (HR_RE.test(line)) {
      blocks.push(<hr key={k} />);
      i++;
      continue;
    }

    const heading = HEADING_RE.exec(line);
    if (heading) {
      // The page already owns the <h1>; document headings start at <h2>.
      const level = Math.min(4, Math.max(2, heading[1].length));
      const content = inline(heading[2], k);
      const base = slugify(plain(protect(heading[2]))) || "section";
      const count = used.get(base) ?? 0;
      used.set(base, count + 1);
      const id = count ? `${base}-${count + 1}` : base;
      blocks.push(
        level === 2 ? (
          <h2 key={k} id={id}>
            {content}
          </h2>
        ) : level === 3 ? (
          <h3 key={k} id={id}>
            {content}
          </h3>
        ) : (
          <h4 key={k} id={id}>
            {content}
          </h4>
        ),
      );
      i++;
      continue;
    }

    if (QUOTE_RE.test(line)) {
      const quote: string[] = [];
      while (i < lines.length && QUOTE_RE.test(lines[i])) quote.push(lines[i++].replace(/^\s*>\s?/, ""));
      const callout = CALLOUT_RE.exec(quote[0] ?? "");
      if (callout) {
        const kind = callout[1].toLowerCase();
        const body = [callout[2], ...quote.slice(1)].join("\n").trim();
        blocks.push(
          <aside key={k} className="md-callout" data-kind={kind}>
            <p className="md-callout-title">{kind.charAt(0).toUpperCase() + kind.slice(1)}</p>
            {renderBlocks(body, `${k}c`, used)}
          </aside>,
        );
      } else {
        blocks.push(<blockquote key={k}>{renderBlocks(quote.join("\n"), `${k}q`, used)}</blockquote>);
      }
      continue;
    }

    // Table: a header row followed by a divider row.
    if (line.includes("|") && i + 1 < lines.length && TABLE_DIVIDER_RE.test(lines[i + 1]) && lines[i + 1].includes("-")) {
      const header = splitRow(line);
      const aligns = splitRow(lines[i + 1]).map((cell) =>
        cell.startsWith(":") && cell.endsWith(":") ? "center" : cell.endsWith(":") ? "right" : undefined,
      );
      i += 2;
      const rows: string[][] = [];
      while (i < lines.length && lines[i].trim() && lines[i].includes("|")) rows.push(splitRow(lines[i++]));
      blocks.push(
        <div key={k} className="md-table" tabIndex={0} role="region" aria-label="Table">
          <table>
            <thead>
              <tr>
                {header.map((cell, c) => (
                  <th key={c} scope="col" style={{ textAlign: aligns[c] }}>
                    {inline(cell, `${k}-h${c}`)}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((row, r) => (
                <tr key={r}>
                  {header.map((_, c) => (
                    <td key={c} style={{ textAlign: aligns[c] }}>
                      {inline(row[c] ?? "", `${k}-${r}-${c}`)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>,
      );
      continue;
    }

    if (UL_RE.test(line) || OL_RE.test(line)) {
      const listLines: string[] = [];
      while (i < lines.length && lines[i].trim() && (UL_RE.test(lines[i]) || OL_RE.test(lines[i]) || /^\s{2,}\S/.test(lines[i]))) {
        listLines.push(lines[i++]);
      }
      blocks.push(renderList(listLines, k));
      continue;
    }

    const para: string[] = [];
    while (i < lines.length && lines[i].trim() && !(para.length && isBlockStart(lines[i]))) para.push(lines[i++].trim());
    const text = para.join(" ");
    const figure = ONLY_IMAGE_RE.exec(text);
    if (figure) {
      const src = safeImageUrl(figure[2]);
      if (src) {
        // The block editor drops image titles, so a caption is usually an italic line under the image.
        let caption = figure[3];
        let next = i;
        while (next < lines.length && !lines[next].trim()) next++;
        const italic = CAPTION_RE.exec(lines[next]?.trim() ?? "");
        if (!caption && italic && !lines[next + 1]?.trim()) {
          caption = italic[1];
          i = next + 1;
        }
        blocks.push(
          <figure key={k} className="md-figure">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={src} alt={plain(protect(figure[1]))} loading="lazy" width={imageSizes[src]?.[0]} height={imageSizes[src]?.[1]} style={(imageSizes[src]?.[1] ?? 0) > (imageSizes[src]?.[0] ?? 0) ? { maxWidth: "24rem" } : undefined} />
            {caption ? <figcaption>{inline(caption, `${k}-cap`)}</figcaption> : null}
          </figure>,
        );
        continue;
      }
    }
    blocks.push(<p key={k}>{inline(text, k)}</p>);
  }
  return blocks;
}

export function Markdown({ source, className }: { source: string; className?: string }) {
  return <div className={`prose ${className ?? ""}`}>{renderBlocks(source, "b", new Map())}</div>;
}

/** The `##` headings of a document, with the ids the renderer gives them. */
export function outline(source: string): { id: string; title: string }[] {
  const used = new Map<string, number>();
  const out: { id: string; title: string }[] = [];
  for (const line of source.replace(/```[\s\S]*?```/g, "").split("\n")) {
    const m = HEADING_RE.exec(line);
    if (!m) continue;
    const base = slugify(plain(protect(m[2]))) || "section";
    const count = used.get(base) ?? 0;
    used.set(base, count + 1);
    if (m[1].length <= 2) out.push({ id: count ? `${base}-${count + 1}` : base, title: m[2].replace(/[`*_]/g, "") });
  }
  return out;
}
