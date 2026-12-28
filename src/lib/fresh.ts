import { redirect } from "@tanstack/react-router";

/**
 * The payment pages read a cookie that belongs to their own address, so only a request for that address
 * can answer. Reaching one inside the browser (its back button, for example) loads the whole page.
 */
export const wholePage = (): never => { throw redirect({ href: location.href, reloadDocument: true }); };
