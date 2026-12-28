/** The illustration set (v3): coloured glass. The system is described in `./kit.tsx`. */
import type { ReactElement } from "react";
import { drawings } from "./drawings";
import { GlassDrawing, type GlassArtProps } from "./kit";

export type { GlassArtProps };
export type GlassArtName = keyof typeof drawings;

export const illustrationNames = Object.keys(drawings) as GlassArtName[];

/** Renders a drawing by key; renders nothing for an unknown key. */
export function GlassArt({ name, ...props }: Omit<GlassArtProps, "name"> & { name: GlassArtName | (string & {}) }): ReactElement | null {
  return Object.prototype.hasOwnProperty.call(drawings, name) ? <GlassDrawing drawing={drawings[name as GlassArtName]} {...props} /> : null;
}
