import { Art } from "@/components/glass/Art";
import { cn } from "@/lib/cn";

/** The picture on a post card or an article: its drawing on a quiet ground. */
export function Cover({ art, className }: { art: string; className?: string }) {
  return (
    <div className={cn("glass-tile grid aspect-[21/16] place-items-center overflow-hidden rounded-2xl", className)}>
      <Art name={art} size={240} className="h-auto w-[34%] transition-transform duration-500 ease-studio group-hover:-translate-y-1.5" />
    </div>
  );
}
