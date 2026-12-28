import { site } from "./content";

/** Where the payment gateway sends people back to. Local development keeps its own address. */
export const siteOrigin = (request: Request) =>
  import.meta.env.PROD ? process.env.SITE_URL || process.env.NEXT_PUBLIC_SITE_URL || site.url : new URL(request.url).origin;

/** A Set-Cookie header that only this site, under one path, can read back. */
export const privateCookie = (name: string, value: string, path: string, days: number) => {
  const age = days * 24 * 60 * 60;
  return `${name}=${encodeURIComponent(value)}; Path=${path}; Expires=${new Date(Date.now() + age * 1000).toUTCString()}; Max-Age=${age}; HttpOnly; SameSite=lax${import.meta.env.PROD ? "; Secure" : ""}`;
};
