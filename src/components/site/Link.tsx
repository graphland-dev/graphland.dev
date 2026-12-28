import { Link as RouterLink } from "@tanstack/react-router";
import type { ComponentProps } from "react";

/**
 * Addresses that need a whole new page: files, the deck, and the two pages that read a cookie the
 * browser sends only to their own address.
 */
const WHOLE_PAGE = /^\/(deck|legal-papers|pay|order\/status)(\/|\?|$)/;

/** A link by address. Pages of this site open without a reload; everything else is an ordinary link. */
export function Link({ href, ...rest }: { href: string } & Omit<ComponentProps<"a">, "href">) {
  if (!href.startsWith("/") || WHOLE_PAGE.test(href)) return <a href={href} {...rest} />;
  const { pathname, searchParams, hash } = new URL(href, "http://site");
  return <RouterLink to={pathname as "/"} search={Object.fromEntries(searchParams) as never} hash={hash.slice(1) || undefined} activeOptions={{ exact: true, includeSearch: false }} {...rest} />;
}
