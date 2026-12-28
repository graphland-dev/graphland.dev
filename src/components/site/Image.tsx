import type { ComponentProps } from "react";

/** A picture from public/, already saved at the size it is needed. `priority` is for the one at the top of a page. */
export function Image({ priority, alt, ...rest }: { priority?: boolean; alt: string; width: number; height: number } & ComponentProps<"img">) {
  return <img alt={alt} loading={priority ? undefined : "lazy"} fetchPriority={priority ? "high" : undefined} decoding="async" {...rest} />;
}
