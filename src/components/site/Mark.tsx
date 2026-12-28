import type { ReactNode } from "react";

/** A button label that rolls up to a copy of itself on hover. */
export const Roll = ({ children }: { children: ReactNode }) => (
  <span className="roll"><span><span>{children}</span><span aria-hidden>{children}</span></span></span>
);

const MARK = ["m1203.700 230.200v-230.200h-973.700v226.300h-230v743.500 230.200h230 743.700v-230.200h-743.700v-739.600z", "m1203.700 481h-792.300v230.200h562.300v258.600h230z"];
/** The mark, drawn from its two paths so it can take any colour. */
export function Mark({ className }: { className?: string }) {
  return <svg viewBox="0 0 1204 1200" className={className} fill="currentColor" aria-hidden>{MARK.map((d) => <path key={d} d={d} />)}</svg>;
}

/** Light through fluted glass, as in the home page hero. A still ground for page heads and dark panels. */
export const Flutes = ({ dark }: { dark?: boolean }) => <div aria-hidden className="flutes" data-dark={dark || undefined} />;
