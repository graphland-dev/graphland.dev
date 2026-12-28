import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { redirect } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { Art } from "@/components/glass/Art";
import { Roll } from "@/components/site/Mark";
import { PageHead } from "@/components/site/ui";
import { site } from "@/lib/content";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({ title: "Verify an employee | Graphland", description: "Check whether a person works at Graphland with the ID printed on their card.", path: "/verify" });

async function verify(data: FormData) {
  "use server";
  const id = String(data.get("id") ?? "").trim().toUpperCase().slice(0, 40);
  redirect(id ? `/emp/${encodeURIComponent(id)}` : "/verify");
}

export default function Verify() {
  return (
    <>
      <PageHead title="Does this person work here?" lead="Enter the ID printed on their Graphland card." aside={<Art name="identity" size={380} className="mx-auto h-auto w-full max-w-[380px]" />}>
        <form action={verify} className="flex w-full max-w-lg flex-wrap items-end gap-3">
          <div className="min-w-56 flex-1"><Label htmlFor="id" className="mb-1.5">Employee ID</Label><Input id="id" name="id" required placeholder="GL-00-XXX-000" autoCapitalize="characters" autoComplete="off" spellCheck={false} /></div>
          <button type="submit" className="btn"><Roll>Check</Roll><i aria-hidden><ArrowRight size={16} /></i></button>
        </form>
        <p className="mt-3 max-w-[52ch] text-[15px] text-gray-600">Graphland staff never ask for your passwords or one-time codes. If something feels wrong, write to <a className="link" href={`mailto:${site.email}`}>{site.email}</a>.</p>
      </PageHead>
    </>
  );
}
