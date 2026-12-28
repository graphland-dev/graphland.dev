import { Check, ChevronDown, ChevronLeft, ChevronRight, Repeat } from "lucide-react";
import { Spot } from "@/components/glass/Art";
import { stepArt } from "@/components/process/steps";
import { cn } from "@/lib/cn";

/** What happens on the road after a step, by its place in the sequence. */
const NOTES: Record<number, { icon: typeof Check; text: string }> = {
  1: { icon: Check, text: "You approve the price" },
  3: { icon: Repeat, text: "Again for each slice" },
};
/** The second row runs right to left, so the road can turn and come back. */
const PLACE = ["", "", "", "xl:col-start-3", "xl:col-start-2 xl:row-start-2", "xl:col-start-1 xl:row-start-2"];

/** The six steps on one road: out along the top, round the bend and back. On small screens it runs straight down. */
export function ProcessRoute({ steps }: { steps: { title: string; text: string }[] }) {
  return (
    <div className="relative">
      <span aria-hidden className="absolute bottom-24 left-8 top-8 w-[3px] -translate-x-1/2 rounded-full bg-lime-500 xl:hidden" />
      <span aria-hidden className="absolute left-[16.667%] right-0 top-[52.5px] hidden h-[343px] rounded-r-[72px] border-[3px] border-l-0 border-lime-500 xl:block" />
      <span aria-hidden className="absolute right-0 top-[224px] hidden size-7 translate-x-[calc(50%-1.5px)] -translate-y-1/2 place-items-center rounded-full bg-lime-400 text-ink xl:grid"><ChevronDown size={18} /></span>
      <ol className="relative grid gap-y-10 xl:auto-rows-[340px] xl:grid-cols-3 xl:gap-y-0">
        {steps.map((s, i) => {
          const note = NOTES[i];
          const back = i > 2;
          const Arrow = back ? ChevronLeft : ChevronRight;
          return (
            <li key={s.title} className={cn("relative grid grid-cols-[64px_1fr] gap-x-5 xl:block xl:text-center", PLACE[i])}>
              <span className="grid size-16 place-items-center rounded-full bg-white ring-[3px] ring-lime-500 xl:mx-auto xl:size-[108px]"><Spot name={stepArt(i)} size={64} className="h-auto w-9 xl:w-16" /></span>
              <div className="pt-1 xl:pt-6">
                <h3 className="t-card">{i + 1}. {s.title}</h3>
                <p className="mt-2 max-w-[44ch] xl:mx-auto xl:max-w-[32ch]">{s.text}</p>
                {note ? (
                  <p className={cn("mt-4 flex w-fit items-center gap-2 rounded-full bg-ink py-2 pl-3 pr-4 text-[14px] font-medium leading-none text-white xl:absolute xl:top-[54px] xl:mt-0 xl:-translate-y-1/2 xl:whitespace-nowrap", back ? "xl:left-0 xl:-translate-x-1/2" : "xl:left-full xl:-translate-x-1/2")}>
                    <note.icon aria-hidden size={15} className="text-lime-400" />{note.text}
                  </p>
                ) : i === 0 || i === 4 ? (
                  <span aria-hidden className={cn("absolute top-[54px] hidden size-7 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-lime-400 text-ink xl:grid", back ? "left-0" : "left-full")}><Arrow size={18} /></span>
                ) : null}
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
