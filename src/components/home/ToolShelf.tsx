import { ToolGlyph } from "@/components/site/cards";
import type { ToolTile } from "@/lib/content";

/** The tools by the job they do, one shelf for each group. */
export function ToolShelf({ tools, groups }: { tools: (ToolTile & { group: string })[]; groups: string[] }) {
  return (
    <dl className="border-t">
      {groups.map((g) => (
        <div key={g} className="grid gap-x-6 gap-y-4 border-b py-5 sm:grid-cols-[7rem_1fr] sm:py-6">
          <dt className="text-gray-900 sm:pt-3">{g}</dt>
          <dd><ul className="flex flex-wrap gap-x-6 gap-y-3">
            {tools.filter((t) => t.group === g).map((t) => (
              <li key={t.slug} className="flex items-center gap-2.5 text-[15px] font-medium text-gray-900"><span className="grid size-12 place-items-center rounded-full bg-[#eff1ea] text-ink"><ToolGlyph tool={t} className="size-5" /></span>{t.name}</li>
            ))}
          </ul></dd>
        </div>
      ))}
    </dl>
  );
}
