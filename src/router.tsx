import { createRouter } from "@tanstack/react-router";
import { ErrorPage } from "@/components/site/ErrorPage";
import { NotFoundPage } from "@/components/site/NotFoundPage";
import { routeTree } from "./routeTree.gen";

/** Queries stay plain text, both ways, so an address is never rewritten. A repeated name keeps its first value. */
const parseSearch = (query: string) => Object.fromEntries([...new URLSearchParams(query)].reverse());
const stringifySearch = (search: Record<string, unknown>) => {
  const query = new URLSearchParams(Object.entries(search).flatMap(([k, v]) => (v === undefined || v === null ? [] : [[k, String(v)]]))).toString();
  return query && `?${query}`;
};

export function getRouter() {
  return createRouter({
    routeTree,
    parseSearch,
    stringifySearch,
    defaultPreload: "intent",
    // The content changes only with a release.
    defaultStaleTime: Infinity,
    defaultPreloadStaleTime: Infinity,
    scrollRestoration: true,
    scrollRestorationBehavior: "instant",
    defaultErrorComponent: ErrorPage,
    defaultNotFoundComponent: NotFoundPage,
  });
}

declare module "@tanstack/react-router" {
  interface Register {
    router: ReturnType<typeof getRouter>;
  }
}
