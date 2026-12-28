import { Download } from "lucide-react";
import { useState } from "react";
import { Busy } from "../site/Loading";

export interface InvoiceData { id: string; ref: string; status: string; amount: number; currency: string; description: string | null; name: string | null; email: string | null; phone: string | null; issuer: string; date: string }

/** Draws the invoice as a PDF in the browser. The PDF library loads only when it is asked for. */
export function InvoiceButton({ invoice: v }: { invoice: InvoiceData }) {
  const [state, setState] = useState<"idle" | "busy" | "failed">("idle");
  async function save() {
    if (import.meta.env.SSR) return; // keeps the PDF library out of the server bundle
    setState("busy");
    try {
      const [{ pdf }, { InvoiceDocument }] = await Promise.all([import("@react-pdf/renderer"), import("./InvoiceDocument")]);
      const blob = await pdf(<InvoiceDocument invoiceId={v.id} invoiceStatus={v.status} amount={v.amount} currency={v.currency} description={v.description} customer={{ name: v.name, email: v.email, phone: v.phone }} client={{ displayName: v.issuer }} identifier={v.ref} issueDate={v.date} />).toBlob();
      const url = URL.createObjectURL(blob);
      const a = Object.assign(document.createElement("a"), { href: url, download: `graphland-${v.ref}.pdf` });
      a.click();
      setTimeout(() => URL.revokeObjectURL(url), 2000);
      setState("idle");
    } catch {
      setState("failed");
    }
  }
  return (
    <div>
      <button type="button" onClick={save} disabled={state === "busy"} className="btn"><span>{state === "busy" ? "Preparing…" : "Download the invoice"}</span><i aria-hidden data-still>{state === "busy" ? <Busy /> : <Download size={16} />}</i></button>
      {state === "failed" ? <p role="alert" className="mt-2 text-[#a11f17]">The file could not be made. Please try again.</p> : null}
    </div>
  );
}
