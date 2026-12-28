import { cn } from "@/lib/cn";

const TILES = ["#4fae12", "#c3e01f", "#ff9a2e", "#ffc64a"];

/** The loader: four tiles from the home page light up in turn. It sits still for people who ask for less motion. */
export function Loader({ size = 44, label = "Loading", className }: { size?: number; label?: string; className?: string }) {
  return (
    <span role="status" aria-label={label} className={cn("tile-loader", className)} style={{ width: size, height: size }}>
      {TILES.map((c, i) => <span key={c} aria-hidden style={{ background: c, animationDelay: `${i * 0.16}s` }} />)}
    </span>
  );
}

/** Holds the place of a part that is on its way. */
export function LoadingBlock({ label, className }: { label: string; className?: string }) {
  return (
    <div className={cn("flex min-h-[60vh] flex-col items-center justify-center gap-5 text-center", className)}>
      <Loader label={label} />
      <p aria-hidden className="font-medium text-gray-900">{label}</p>
    </div>
  );
}

/** A turning arc in the text colour, for the disc of a busy button. */
export const Busy = ({ size = 16 }: { size?: number }) => (
  <svg viewBox="0 0 16 16" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className="animate-spin" aria-hidden><circle cx="8" cy="8" r="6" strokeOpacity="0.25" /><path d="M8 2a6 6 0 0 1 6 6" /></svg>
);
