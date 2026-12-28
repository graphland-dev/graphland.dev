"use client";

import { useId } from "react";
import { box, HUES, type GlassArtProps } from "./kit";

const FOUR = "M118 226V62L38 176H140";
const CENTRE = { x: 280, y: 145 };
/** The lead drops in from the upper left and leaves at the lower right. Each half turns about the centre. */
const LEAD = "M184 121C146 111 178 24 122 22C84 21 58 42 4 31";
const TURN = `rotate(180 ${CENTRE.x} ${CENTRE.y})`;
const TILT = `translate(${CENTRE.x} ${CENTRE.y}) rotate(14)`;
/** The two housings, on the connector's own axis. */
const PLUG = box(-101, -28, 74, 56, 20);
const SOCKET = box(27, -28, 74, 56, 20);
const COLLAR = box(-32, -34, 12, 68, 5);
const FACE = box(20, -34, 12, 68, 5);
/** A sleeve on the back of each housing. It moves with it, so the lead never shows a gap. */
const SLEEVES = { plug: box(-115, -9, 20, 18, 6), socket: box(95, -9, 20, 18, 6) };
const PINS = `${box(-22, -18, 27, 9, 4)}${box(-22, 9, 27, 9, 4)}`;

/**
 * "404" for missing pages, built like the icons: numerals in solid colour, and a frosted plug and
 * socket in front that the zero really blurs through. `data-part` marks what the page animates.
 */
export function ArtNotFound({ size = 560, title, ...rest }: GlassArtProps) {
  const id = `nf${useId().replace(/[^a-zA-Z0-9]/g, "")}`;
  const url = (name: string) => `url(#${id}${name})`;
  const field = { x: -40, y: -40, width: 640, height: 380 };
  const [from, to] = HUES.green;
  const numerals = (
    <g strokeWidth="40" strokeLinecap="round" strokeLinejoin="round" stroke={url("hue")}>
      <path d={FOUR} transform="translate(6)" />
      <circle cx={CENTRE.x} cy={CENTRE.y} r="78" />
      <path d={FOUR} transform="translate(376)" />
    </g>
  );
  const housing = (name: "plug" | "socket", d: string, marks: string) => (
    <g data-part={name}>
      <path d={SLEEVES[name]} fill={url("deep")} />
      <g clipPath={url(name)}>
        <path d={d} fill="#fff" fillOpacity="0.62" />
        <g filter={url("blur")}><g transform={`rotate(-14) translate(${-CENTRE.x} ${-CENTRE.y})`}>{numerals}</g></g>
        <path d={d} fill={url("pane")} />
        <path d={d} stroke={url("rim")} strokeWidth="4" />
      </g>
      <path d={marks} stroke="#fff" strokeWidth="6" strokeLinecap="round" />
      <path d={name === "plug" ? COLLAR : FACE} fill={url("deep")} />
      {name === "plug" ? <path d={PINS} fill={url("deep")} /> : <path d="M23 -13.500H28M23 13.500H28" stroke="#fff" strokeWidth="8" strokeLinecap="round" />}
    </g>
  );
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 560 300" width={size} height={(size * 300) / 560} fill="none" {...(title ? { role: "img" } : { "aria-hidden": true })} {...rest}>
      {title ? <title>{title}</title> : null}
      <defs>
        <linearGradient id={`${id}hue`} gradientUnits="userSpaceOnUse" x1="40" y1="40" x2="110" y2="250"><stop stopColor={from} /><stop offset="1" stopColor={to} /></linearGradient>
        <linearGradient id={`${id}deep`} x1="0" y1="0" x2="0.4" y2="1"><stop stopColor="#4fae12" /><stop offset="1" stopColor="#2c7a0c" /></linearGradient>
        <linearGradient id={`${id}lead`} gradientUnits="userSpaceOnUse" x1="4" y1="0" x2="130" y2="0"><stop stopColor="#3b930f" stopOpacity="0" /><stop offset="1" stopColor="#3b930f" /></linearGradient>
        <linearGradient id={`${id}pane`} x1="0" y1="0" x2="0.7" y2="1"><stop stopColor={from} stopOpacity="0.4" /><stop offset="1" stopColor={to} stopOpacity="0.4" /></linearGradient>
        <linearGradient id={`${id}rim`} x1="0" y1="0" x2="1" y2="1"><stop stopColor="#fff" stopOpacity="0.95" /><stop offset="0.5" stopColor="#fff" stopOpacity="0.35" /><stop offset="1" stopColor="#fff" stopOpacity="0.7" /></linearGradient>
        <filter id={`${id}blur`} filterUnits="userSpaceOnUse" x="-140" y="-80" width="280" height="160"><feGaussianBlur stdDeviation="9" /></filter>
        <filter id={`${id}glow`} filterUnits="userSpaceOnUse" {...field}><feDropShadow dx="0" dy="8" stdDeviation="9" floodColor={to} floodOpacity="0.24" /></filter>
        <clipPath id={`${id}plug`}><path d={PLUG} /></clipPath>
        <clipPath id={`${id}socket`}><path d={SOCKET} /></clipPath>
        <mask id={`${id}gap`} maskUnits="userSpaceOnUse" {...field}>
          <rect {...field} fill="#fff" />
          <g stroke="#000" strokeWidth="23" strokeLinecap="round"><path d={LEAD} /><path d={LEAD} transform={TURN} /></g>
          <g transform={TILT} fill="#000" stroke="#000" strokeWidth="10" strokeLinejoin="round"><path d={PLUG} /><path d={SOCKET} /><path d={COLLAR} /><path d={FACE} /></g>
        </mask>
      </defs>
      <g filter={url("glow")}><g mask={url("gap")}>{numerals}</g></g>
      <g stroke={url("lead")} strokeWidth="10" strokeLinecap="round"><path d={LEAD} /><path d={LEAD} transform={TURN} /></g>
      <g transform={TILT}>
        {housing("plug", PLUG, "M-80 -11V11M-66 -11V11M-52 -11V11")}
        {housing("socket", SOCKET, "M52 -11V11M66 -11V11M80 -11V11")}
        <path data-part="sparks" d="M10 -40V-52M-3 -41L-9 -51M23 -41L29 -51M10 40V52M-3 41L-9 51M23 41L29 51" stroke="#ffb52e" strokeWidth="5" strokeLinecap="round" />
      </g>
    </svg>
  );
}
