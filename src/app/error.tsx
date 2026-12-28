"use client";
import { useEffect } from "react";
import { ErrorView } from "@/components/site/ErrorView";

export default function ErrorPage({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => { console.error(error); }, [error]);
  return <section className="pt-(--header)"><ErrorView digest={error.digest} onRetry={reset} /></section>;
}
