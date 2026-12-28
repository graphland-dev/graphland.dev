import { Art } from "@/components/glass/Art";

/** Shown when a page fails. `preview` is for the design system. */
export function ErrorView({ digest, onRetry, preview }: { digest?: string; onRetry?: () => void; preview?: boolean }) {
  const Title = preview ? "h3" : "h1";
  return (
    <div className={`wrap flex flex-col items-center justify-center py-14 text-center ${preview ? "" : "min-h-[calc(100svh-var(--header))]"}`}>
      <Art name="settings" size={150} />
      <Title className="t-page mt-8 max-w-[18ch]">Something on our side <em className="font-display">failed</em></Title>
      <p className="t-lead mt-4 max-w-[46ch]">Try again. If it keeps happening, write to <a className="link" href="mailto:contact@graphland.dev">contact@graphland.dev</a>{digest ? ` and mention ${digest}` : ""}.</p>
      <button type="button" onClick={onRetry} className="btn mt-8" data-plain><span>Try again</span></button>
    </div>
  );
}
