import { useRouter, type ErrorComponentProps } from "@tanstack/react-router";
import { useEffect } from "react";
import { ErrorView } from "./ErrorView";

export function ErrorPage({ error }: ErrorComponentProps) {
  const router = useRouter();
  useEffect(() => { console.error(error); }, [error]);
  return <section className="pt-(--header)"><ErrorView onRetry={() => void router.invalidate()} /></section>;
}
