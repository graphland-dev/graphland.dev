/** Every other method at an address that only takes POST. */
export const notAllowed = () => new Response(null, { status: 405, headers: { Allow: "POST" } });
