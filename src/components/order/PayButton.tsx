"use client";
import { ArrowRight } from "lucide-react";
import { useEffect, useState } from "react";
import { Busy } from "../site/Loading";
import { Alert } from "./Field";

export function PayButton({ id, label }: { id: string; label: string }) {
  const [busy, setBusy] = useState(false);
  const [problem, setProblem] = useState("");
  // Coming back with the browser's back button restores the page as it was left.
  useEffect(() => { const reset = (e: PageTransitionEvent) => e.persisted && setBusy(false); addEventListener("pageshow", reset); return () => removeEventListener("pageshow", reset); }, []);
  async function pay() {
    setBusy(true); setProblem("");
    try {
      const response = await fetch(`/api/pay/${id}`, { method: "POST" });
      const answer = (await response.json()) as { url?: string; error?: string };
      if (answer.url) return window.location.assign(answer.url);
      setProblem(answer.error ?? "The payment page could not be opened. Please try again.");
    } catch {
      setProblem("We could not reach the server. Check your connection and try again.");
    }
    setBusy(false);
  }
  return (
    <>
      {problem ? <div className="mt-5"><Alert>{problem}</Alert></div> : null}
      <button type="button" onClick={pay} disabled={busy} className="btn mt-6 w-full"><span>{busy ? "Opening the payment page…" : label}</span><i aria-hidden data-still={busy || undefined}>{busy ? <Busy /> : <ArrowRight size={16} />}</i></button>
    </>
  );
}
