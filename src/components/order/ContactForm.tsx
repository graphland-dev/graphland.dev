"use client";

import { ArrowRight } from "lucide-react";
import { useSearchParams } from "next/navigation";
import { useRef, useState, type FormEvent } from "react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { contactSchema, fieldErrors } from "@/lib/order-schema";
import { Art } from "../glass/Art";
import { Busy } from "../site/Loading";
import { Alert, Field, invalid } from "./Field";
import { Pick } from "./Pick";

const BUDGETS = ["Under BDT 200,000", "BDT 200,000 to 500,000", "BDT 500,000 to 1,500,000", "Over BDT 1,500,000", "I do not know yet"];

export const MessageSent = () => <div role="status" className="glass-mist rounded-2xl p-8 sm:p-10"><Art name="email" size={140} /><h2 className="t-sub mt-6">Your message is with us</h2><p className="t-lead mt-3">We reply within one business day, usually with a few questions.</p></div>;

export function ContactForm({ topics }: { topics: string[] }) {
  const asked = useSearchParams().get("topic") ?? "";
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [problem, setProblem] = useState("");
  const [state, setState] = useState<"idle" | "busy" | "sent">("idle");
  const form = useRef<HTMLFormElement>(null);

  const fail = (fields: Record<string, string>, message: string) => {
    setErrors(fields);
    setProblem(message);
    setState("idle");
    const first = Object.keys(fields)[0];
    if (first) requestAnimationFrame(() => form.current?.querySelector<HTMLElement>(`#${first}`)?.focus());
  };
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (state === "busy") return;
    const parsed = contactSchema.safeParse(Object.fromEntries(new FormData(e.currentTarget)));
    if (!parsed.success) return fail(fieldErrors(parsed.error), "Please check the marked fields.");
    setErrors({});
    setProblem("");
    setState("busy");
    try {
      const response = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(parsed.data) });
      const answer = (await response.json().catch(() => ({}))) as { error?: string; fields?: Record<string, string> };
      if (!response.ok) return fail(answer.fields ?? {}, answer.error ?? "Your message could not be sent. Please try again.");
      setState("sent");
    } catch {
      fail({}, "We could not reach the server. Check your connection and try again.");
    }
  }
  if (state === "sent") return <MessageSent />;
  return (
    <form ref={form} onSubmit={submit} noValidate className="grid gap-5 sm:grid-cols-2">
      <Field id="name" label="Name" error={errors.name}><Input id="name" name="name" autoComplete="name" {...invalid("name", errors.name)} /></Field>
      <Field id="email" label="Email" error={errors.email}><Input id="email" name="email" type="email" autoComplete="email" {...invalid("email", errors.email)} /></Field>
      <Field id="company" label="Company" hint="(optional)"><Input id="company" name="company" autoComplete="organization" /></Field>
      <Field id="topic" label="What is it about?" hint="(optional)"><Pick id="topic" name="topic" options={topics} value={topics.includes(asked) ? asked : undefined} /></Field>
      <div className="sm:col-span-2"><Field id="message" label="How does the work happen today, and what goes wrong?" error={errors.message}><Textarea id="message" name="message" rows={6} maxLength={5000} {...invalid("message", errors.message)} /></Field></div>
      <div className="sm:col-span-2"><Field id="budget" label="Budget" hint="(optional)"><Pick id="budget" name="budget" options={BUDGETS} /></Field></div>
      <div hidden><label>Leave this empty<input name="website" tabIndex={-1} autoComplete="off" /></label></div>
      <div className="grid justify-items-start gap-4 sm:col-span-2">
        {problem ? <Alert>{problem}</Alert> : null}
        <button type="submit" disabled={state === "busy"} className="btn"><span>{state === "busy" ? "Sending…" : "Send the message"}</span><i aria-hidden data-still={state === "busy" || undefined}>{state === "busy" ? <Busy /> : <ArrowRight size={16} />}</i></button>
      </div>
    </form>
  );
}
