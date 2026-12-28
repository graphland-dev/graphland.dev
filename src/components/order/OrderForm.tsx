import { ArrowRight } from "lucide-react";
import { Link } from "@/components/site/Link";
import { useSearch } from "@tanstack/react-router";
import { useRef, useState, type FormEvent } from "react";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Textarea } from "@/components/ui/textarea";
import type { Package } from "@/lib/content-schema";
import { fieldErrors, orderSchema } from "@/lib/order-schema";
import { Busy } from "../site/Loading";
import { Alert, Field, invalid } from "./Field";

const taka = (n: number) => `BDT ${n.toLocaleString("en-US")}`;

export function OrderForm({ packages, terms }: { packages: Package[]; terms: { share: number; title: string }[] }) {
  const asked = useSearch({ strict: false }).package;
  const [slug, setSlug] = useState(packages.find((p) => p.slug === asked || (asked && p.aliases.includes(asked)))?.slug ?? packages[0]!.slug);
  const [hours, setHours] = useState("1");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [problem, setProblem] = useState("");
  const [busy, setBusy] = useState(false);
  const form = useRef<HTMLFormElement>(null);

  const pack = packages.find((p) => p.slug === slug)!;
  const count = pack.unit === "hour" ? Math.min(80, Math.max(1, Math.floor(Number(hours)) || 1)) : 1;
  const total = pack.price * count;
  const due = Math.max(1, Math.ceil((total * terms[0]!.share) / 100));
  const start = Math.round((total * terms[1]!.share) / 100);

  const fail = (fields: Record<string, string>, message: string) => {
    setErrors(fields);
    setProblem(message);
    const first = Object.keys(fields)[0];
    if (first) requestAnimationFrame(() => form.current?.querySelector<HTMLElement>(`#${first}`)?.focus());
  };

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (busy) return;
    const data = new FormData(e.currentTarget);
    const input = { ...Object.fromEntries(data), package: slug, hours: pack.unit === "hour" ? hours : 1, agree: data.get("agree") === "on" };
    const parsed = orderSchema.safeParse(input);
    if (!parsed.success) return fail(fieldErrors(parsed.error), "Please check the marked fields.");
    setErrors({});
    setProblem("");
    setBusy(true);
    try {
      const response = await fetch("/api/orders", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(parsed.data) });
      const answer = (await response.json().catch(() => ({}))) as { paymentUrl?: string; error?: string; fields?: Record<string, string> };
      if (!response.ok || !answer.paymentUrl) {
        setBusy(false);
        return fail(answer.fields ?? {}, answer.error ?? "Something went wrong. Nothing was charged. Please try again.");
      }
      window.location.assign(answer.paymentUrl);
    } catch {
      setBusy(false);
      fail({}, "We could not reach the server. Check your connection and try again.");
    }
  }

  return (
    <form ref={form} onSubmit={submit} noValidate className="grid items-start gap-x-14 gap-y-10 lg:grid-cols-[minmax(0,1fr)_420px]">
      <div className="grid gap-12">
        <fieldset>
          <legend className="mb-5 flex items-center gap-3 text-[20px] font-medium tracking-[-0.01em] text-gray-900"><span aria-hidden className="grid size-8 place-items-center rounded-full bg-gray-900 text-[14px] text-white">1</span>Choose a package</legend>
          <RadioGroup value={slug} onValueChange={setSlug} aria-label="Package" className="gap-2 sm:grid-cols-2">
            {packages.map((p) => (
              <Label key={p.slug} htmlFor={`package-${p.slug}`} className="cursor-pointer items-start gap-3.5 rounded-2xl bg-white p-4 ring-1 ring-gray-300 transition hover:ring-gray-500 has-data-[state=checked]:bg-lime-100 has-data-[state=checked]:ring-2 has-data-[state=checked]:ring-lime-600">
                <RadioGroupItem id={`package-${p.slug}`} value={p.slug} className="mt-0.5" />
                <span className="leading-snug"><b className="text-[15px] font-medium text-gray-900">{p.name}</b><span className="mt-0.5 block text-[14px] font-normal text-gray-600 tabular-nums">{taka(p.price)}{p.unit === "hour" ? " per hour" : ""}</span></span>
              </Label>
            ))}
          </RadioGroup>
          {pack.unit === "hour" ? (
            <div className="mt-6 max-w-60"><Field id="hours" label="How many hours?" error={errors.hours}><Input id="hours" name="hours" type="number" inputMode="numeric" min={1} max={80} value={hours} onChange={(e) => setHours(e.target.value)} {...invalid("hours", errors.hours)} /></Field></div>
          ) : null}
        </fieldset>
        <fieldset className="grid gap-5 sm:grid-cols-2">
          <legend className="mb-5 flex items-center gap-3 text-[20px] font-medium tracking-[-0.01em] text-gray-900"><span aria-hidden className="grid size-8 place-items-center rounded-full bg-gray-900 text-[14px] text-white">2</span>Your details</legend>
          <Field id="name" label="Name" error={errors.name}><Input id="name" name="name" autoComplete="name" {...invalid("name", errors.name)} /></Field>
          <Field id="email" label="Email" error={errors.email}><Input id="email" name="email" type="email" autoComplete="email" {...invalid("email", errors.email)} /></Field>
          <Field id="phone" label="Phone" hint="(optional)" error={errors.phone}><Input id="phone" name="phone" type="tel" autoComplete="tel" placeholder="+880" {...invalid("phone", errors.phone)} /></Field>
          <div className="sm:col-span-2"><Field id="note" label="What do you need?" hint="(optional)" error={errors.note}><Textarea id="note" name="note" rows={4} maxLength={2000} {...invalid("note", errors.note)} /></Field></div>
        </fieldset>
      </div>
      <aside className="glass-mist rounded-[24px] p-6 sm:p-8 lg:sticky lg:top-24" aria-label="Your order">
        <h2 className="t-card">{pack.name}</h2>
        <p className="mt-2 text-[15px]">{pack.summary}</p>
        <dl className="mt-6 grid gap-3 border-t border-lime-600/25 pt-5 text-[15px] tabular-nums" aria-live="polite">
          <div className="flex justify-between gap-4"><dt>Full price{pack.unit === "hour" ? `, ${count} ${count === 1 ? "hour" : "hours"}` : ""}</dt><dd className="whitespace-nowrap font-medium text-gray-900">{taka(total)}</dd></div>
          <div className="flex justify-between gap-4"><dt>When work begins, 59%</dt><dd className="whitespace-nowrap font-medium text-gray-900">{taka(start)}</dd></div>
          <div className="flex justify-between gap-4"><dt>On delivery</dt><dd className="whitespace-nowrap font-medium text-gray-900">{taka(total - due - start)}</dd></div>
          <div className="mt-2 flex items-baseline justify-between gap-4 rounded-2xl bg-white px-4 py-3 text-ink"><dt className="font-medium">Pay now, 1%</dt><dd className="text-[26px] font-medium tracking-[-0.03em]">{taka(due)}</dd></div>
        </dl>
        <div className="mt-6 grid grid-cols-[1.25rem_1fr] gap-3 text-[15px]">
          <Checkbox id="agree" name="agree" className="mt-0.5" {...invalid("agree", errors.agree)} />
          <label htmlFor="agree" className="cursor-pointer">I accept the <Link href="/terms" target="_blank" className="link">terms</Link> and the <Link href="/refund" target="_blank" className="link">refund policy</Link>.</label>
        </div>
        {errors.agree ? <p id="agree-error" className="mt-2 font-medium text-[#a11f17]">{errors.agree}</p> : null}
        {problem ? <div className="mt-5"><Alert>{problem}</Alert></div> : null}
        <button type="submit" disabled={busy} className="btn mt-6 w-full">
          <span>{busy ? "Opening the payment page…" : `Pay ${taka(due)}`}</span><i aria-hidden data-still={busy || undefined}>{busy ? <Busy /> : <ArrowRight size={16} />}</i>
        </button>
        <p className="mt-4 text-[13px] text-gray-500">You pay on the Graphland payment page, with a card, mobile wallet or bank through SSLCOMMERZ. This site never sees your card details.</p>
      </aside>
    </form>
  );
}
