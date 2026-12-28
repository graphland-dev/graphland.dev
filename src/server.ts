import handler, { createServerEntry } from "@tanstack/react-start/server-entry";

/** Addresses of the old site. Links to them are still out there. */
const MOVED: Record<string, string> = { "/gigs": "/pricing", "/projects": "/work", "/services/web": "/services/websites", "/products/pos": "/products/banik" };
const HEADERS = { "X-Content-Type-Options": "nosniff", "Referrer-Policy": "strict-origin-when-cross-origin", "X-Frame-Options": "SAMEORIGIN" };

function redirect({ pathname, search }: URL) {
  // One slash only: "//host" would send people to another site.
  const path = `/${pathname.replace(/^\/+|\/+$/g, "")}`;
  const to = (target: string, status: number) => new Response(null, { status, headers: { Location: target + search } });
  if (MOVED[path]) return to(MOVED[path], 308);
  // Payment pages opened before this version of the site come back here.
  const booking = /^\/bookings-status\/([\w-]+)$/.exec(path);
  if (booking) return to(`/order/status/${booking[1]}`, 307);
  return path !== pathname ? to(path, 308) : null;
}

/** Everything that is not a file in dist/client. Files get the same headers from public/_headers. */
export default createServerEntry({
  async fetch(request, opts) {
    const moved = redirect(new URL(request.url));
    if (moved) return moved;
    const answer = await handler.fetch(request, opts);
    const response = new Response(answer.body, answer);
    for (const [name, value] of Object.entries(HEADERS)) response.headers.set(name, value);
    return response;
  },
});
