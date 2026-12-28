import "server-only";
import { GraphlandPGWClient } from "@graphland/pgw-merchant";

export const gatewayReady = () => Boolean(process.env.GRAPHLAND_PGW_API_KEY && process.env.GRAPHLAND_PGW_CLIENT_ID);

export const pgw = () => new GraphlandPGWClient({ apiKey: process.env.GRAPHLAND_PGW_API_KEY ?? "", clientId: process.env.GRAPHLAND_PGW_CLIENT_ID ?? "" });

/**
 * The amount as the gateway receives it. The gateway counts in whole taka (its ADR-0003). The SDK's
 * README still describes minor units ("1000 = 10.00") and is out of date.
 */
export const toGateway = (taka: number) => taka;
export const fromGateway = (amount: number) => amount;

/** Remembers, in the buyer's own browser, which invoice belongs to which order reference. */
export const ORDER_COOKIE = "gl_order";
/** The last gateway invoice this browser opened for an ERP invoice: "<erp id>~<paid before>~<gateway uid>". */
export const PAY_COOKIE = "gl_pay";
export interface OrderCookie { ref: string; uid: string; pack: string }
export function readOrderCookie(value: string | undefined): OrderCookie | null {
  if (!value) return null;
  try {
    const o = JSON.parse(value) as OrderCookie;
    return typeof o.ref === "string" && typeof o.uid === "string" && typeof o.pack === "string" ? o : null;
  } catch {
    return null;
  }
}
