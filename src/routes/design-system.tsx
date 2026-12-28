import { createFileRoute } from "@tanstack/react-router";
import { createServerFn } from "@tanstack/react-start";
import { ArrowRight, Download } from "lucide-react";
import type { ReactNode } from "react";
import { GlassArt, illustrationNames } from "@/components/glass/illustrations";
import { drawings } from "@/components/glass/illustrations/drawings";
import { HUES } from "@/components/glass/illustrations/kit";
import { BuildBento } from "@/components/home/BuildBento";
import { ProcessRoute } from "@/components/home/ProcessRoute";
import { TileLight } from "@/components/home/TileLight";
import { MessageSent } from "@/components/order/ContactForm";
import { Alert, Field } from "@/components/order/Field";
import { InvoiceView, type PayState } from "@/components/order/InvoiceView";
import { OrderForm } from "@/components/order/OrderForm";
import { OrderResult, type OrderState } from "@/components/order/OrderResult";
import { Pick } from "@/components/order/Pick";
import { EmployeeCard } from "@/components/site/EmployeeCard";
import { ErrorView } from "@/components/site/ErrorView";
import { Image } from "@/components/site/Image";
import { Busy, Loader, LoadingBlock } from "@/components/site/Loading";
import { NotFoundView } from "@/components/site/NotFoundView";
import { PayBar } from "@/components/site/PayBar";
import { Closing, IndustryCard, PackageCard, PaymentSplit, PostCard, ProductCard, ServiceCard, ToolChips, ToolGlyph, WorkCard } from "@/components/site/cards";
import { Button, Checks, Crumbs, Facts, Faqs, Mark, More, Points, Steps } from "@/components/site/ui";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/cn";
import { privateMeta } from "@/lib/seo";
import { names, prebookAmount, site, type Package } from "@/lib/content";
import { caseStudies, faqs, industries, industryTile, packages, postTile, posts, productTile, products, serviceTile, services, toolTile, tools, workTile } from "@/lib/content.server";

const PARTS = [
  ["icons", "Icons"], ["colours", "Colours"], ["type", "Type"], ["logos", "Logos"], ["buttons", "Buttons and links"], ["forms", "Forms"], ["payments", "Payments"],
  ["loading", "Loading"], ["messages", "Errors and messages"], ["cards", "Cards"], ["blocks", "Blocks"],
] as const;
const LIME = [["50", "#fbffe6"], ["100", "#f4fdc4"], ["200", "#ecfb94"], ["300", "#e5fa6a"], ["400", "#dff948"], ["500", "#c3e01f"], ["600", "#93ac0c"], ["700", "#6b7d0b"], ["800", "#4b580d"], ["900", "#2c340c"]] as const;
const GRAY = [["50", "#fafbf4"], ["100", "#f3f6e8"], ["200", "#e4e9d3"], ["300", "#cfd6b8"], ["400", "#a3ac8b"], ["500", "#616a4b"], ["600", "#4d553b"], ["700", "#3a412b"], ["800", "#282e1b"], ["900", "#161a0e"]] as const;
const TYPE = [["t-display", "Software your business can run on"], ["t-page", "Book a package"], ["t-section", "Four products we own and run"], ["t-sub", "Marco Polo HMS"], ["t-card", "Accounting and POS"], ["t-lead", "We build systems for clients, and we run our own."]] as const;

const sampleFor = (pack: Package) => ({ id: "sample-invoice", ref: "GL-SAMPLE", status: "paid", amount: prebookAmount(pack), currency: "BDT", description: `${pack.name} (sample)`, name: "Sample Customer", email: "customer@example.com", phone: null, issuer: site.name, date: "1 January 2026" });
const RESULTS: { state: OrderState; label: string; when: string }[] = [
  { state: "paid", label: "Paid", when: "The gateway confirms the payment. The invoice can be downloaded." },
  { state: "waiting", label: "Waiting", when: "The buyer is back, and the gateway has not confirmed yet." },
  { state: "cancel", label: "Cancelled", when: "The buyer closed the payment page." },
  { state: "fail", label: "Failed", when: "The bank or wallet refused the payment." },
];

const bill = { id: "sample", uid: "INV-SAMPLE", subtotal: 120000, tax: 0, discount: 0, total: 120000, paid: 20000, due: 100000, currency: "BDT", dueDate: "2027-01-15", online: true, lines: [{ description: "Website design and development", quantity: 1, amount: 90000 }, { description: "Monthly support", quantity: 3, amount: 30000 }] };
const BILLS: { state: PayState; label: string; when: string }[] = [
  { state: "due", label: "To pay", when: "On /pay/<invoice id>, the link we send to a client. The invoice comes from the ERP." },
  { state: "waiting", label: "Being confirmed", when: "The client has paid, and the ERP has not recorded it yet. There is no pay button, so nobody pays twice." },
  { state: "paid", label: "Paid", when: "The ERP shows nothing left to pay." },
];

function Part({ id, title, lead, children }: { id: string; title: string; lead: string; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="border-t pt-10 [&:not(:first-child)]:mt-20">
      <h2 id={`${id}-title`} className="t-section">{title}</h2>
      <p className="t-lead mb-10 mt-3 max-w-[60ch]">{lead}</p>
      <div className="grid gap-12">{children}</div>
    </section>
  );
}
/** One specimen. `still` shows a working form or link without letting it act. */
function Show({ name, note, frame, still, className, children }: { name: string; note?: string; frame?: boolean; still?: boolean; className?: string; children: ReactNode }) {
  return (
    <div className="min-w-0">
      <h3 className="text-[17px] font-medium">{name}</h3>
      {note ? <p className="mt-0.5 max-w-[70ch] text-[15px] text-gray-500">{note}</p> : null}
      <div inert={still} className={cn("mt-5", frame && "overflow-hidden rounded-[24px] border", className)}>{children}</div>
    </div>
  );
}
const Ramp = ({ name, steps }: { name: string; steps: readonly (readonly [string, string])[] }) => (
  <ul className="grid grid-cols-5 gap-x-2 gap-y-4 sm:grid-cols-10">
    {steps.map(([n, c]) => <li key={n}><span className="block h-16 rounded-xl ring-1 ring-inset ring-black/5" style={{ background: c }} /><span className="mt-2 block text-[13px] text-gray-900">{name} {n}</span><span className="block text-[12px] text-gray-500">{c}</span></li>)}
  </ul>
);

const load = createServerFn().handler(async () => ({
  packages,
  tools: tools.map((t) => toolTile(t)),
  products: products.slice(0, 2).map(productTile),
  caseStudies: caseStudies.slice(0, 3).map(workTile),
  services: services.slice(0, 3).map(serviceTile),
  industries: industries.slice(0, 3).map(industryTile),
  posts: posts.slice(0, 3).map(postTile),
  questions: faqs[0]!.items.slice(0, 4),
}));

export const Route = createFileRoute("/design-system")({
  head: () => privateMeta("Design system", "noindex, nofollow", "Every colour, icon, block and page state of the Graphland site."),
  loader: () => load(),
  component: DesignSystem,
});

function DesignSystem() {
  const { packages, tools, products, caseStudies, services, industries, posts, questions } = Route.useLoaderData();
  const pack = packages[1]!;
  const sample = sampleFor(pack);
  return (
    <div className="wrap pb-24 pt-[calc(var(--header)+3rem)]">
      <h1 className="t-page">Design system</h1>
      <p className="t-lead mt-4 max-w-[56ch]">Every icon, block and page state in one place. These are the same components the site uses, so a change there shows here. Names and payments are samples.</p>
      <div className="mt-12 grid gap-x-14 lg:grid-cols-[11rem_minmax(0,1fr)]">
        <nav aria-label="Parts" className="mb-12 lg:sticky lg:top-28 lg:self-start">
          <ul className="flex flex-wrap gap-x-5 gap-y-2.5 text-[15px] lg:grid">{PARTS.map(([id, label]) => <li key={id}><a href={`#${id}`} className="text-gray-600 underline-offset-4 hover:text-gray-900 hover:underline">{label}</a></li>)}</ul>
        </nav>

        <div className="min-w-0">
          <Part id="icons" title="Icons" lead={`${illustrationNames.length} drawings. Each has one hue: a solid shape behind, and a frosted pane in front that blurs it.`}>
            <Show name="The set">
              <ul className="grid grid-cols-3 gap-x-3 gap-y-9 sm:grid-cols-4 md:grid-cols-6 xl:grid-cols-7">
                {illustrationNames.map((n) => <li key={n} className="flex flex-col items-center text-center"><GlassArt name={n} size={68} /><span className="mt-3.5 text-[14px] leading-tight text-gray-900">{n}</span><span className="text-[12px] text-gray-500">{drawings[n].hue}</span></li>)}
              </ul>
            </Show>
            <Show name="On a dark ground" note="Inside .on-ink the pane turns to clear glass.">
              <ul className="glass-ink on-ink grid grid-cols-5 place-items-center gap-6 rounded-[24px] p-6 sm:grid-cols-8 sm:p-9 xl:grid-cols-12">{illustrationNames.map((n) => <li key={n}><GlassArt name={n} size={48} title={n} className="h-auto w-full max-w-12" /></li>)}</ul>
            </Show>
            <Show name="Sizes" note="24, 40, 64, 96, 160 and 240 px."><div className="flex flex-wrap items-end gap-x-8 gap-y-6">{[24, 40, 64, 96, 160, 240].map((s) => <GlassArt key={s} name="payment" size={s} />)}</div></Show>
            <Show name="Hues"><ul className="grid grid-cols-3 gap-3 sm:grid-cols-6">{Object.entries(HUES).map(([n, [a, b]]) => <li key={n}><span className="block h-20 rounded-2xl" style={{ background: `linear-gradient(145deg, ${a}, ${b})` }} /><span className="mt-2 block text-[14px] text-gray-900">{n}</span><span className="block text-[12px] text-gray-500">{a} {b}</span></li>)}</ul></Show>
          </Part>

          <Part id="colours" title="Colours" lead="Lime is a surface and always carries ink text. It is never the colour of text on white.">
            <Ramp name="Lime" steps={LIME} />
            <Ramp name="Gray" steps={GRAY} />
            <Show name="Grounds"><ul className="grid gap-3 sm:grid-cols-3">{(["glass-mist", "glass-band", "glass-rise", "glass-tile", "glass-tile-dark on-ink", "glass-ink on-ink"]).map((c) => <li key={c} className={cn("flex h-28 items-end rounded-2xl p-5 text-[14px] ring-1 ring-inset ring-black/5", c)}><span className={c.includes("on-ink") ? "text-white" : "text-gray-900"}>{c.split(" ")[0]}</span></li>)}</ul></Show>
          </Part>

          <Part id="type" title="Type" lead="The system sans for everything. One phrase in a headline may take the serif italic.">
            <ul className="border-t">{TYPE.map(([c, t]) => <li key={c} className="grid items-baseline gap-x-8 gap-y-2 border-b py-6 sm:grid-cols-[6rem_1fr]"><span className="text-[13px] text-gray-500">{c}</span><span className={cn("text-gray-900", c, c !== "t-lead" && "font-medium")}>{t}</span></li>)}
              <li className="grid items-baseline gap-x-8 gap-y-2 border-b py-6 sm:grid-cols-[6rem_1fr]"><span className="text-[13px] text-gray-500">font-display</span><span className="t-display text-gray-900"><em className="font-display">run on</em></span></li>
            </ul>
          </Part>

          <Part id="logos" title="Logos" lead="Our mark, the companies we have built for, and the tools we use.">
            <Show name="Mark"><div className="flex flex-wrap items-center gap-6"><span className="grid size-24 place-items-center rounded-full bg-lime-400 text-ink"><Mark className="size-11" /></span><span className="grid size-24 place-items-center rounded-full bg-ink text-lime-400"><Mark className="size-11" /></span><Mark className="size-16 text-ink" /></div></Show>
            <Show name="Clients"><ul className="flex flex-wrap items-center gap-x-12 gap-y-6">{site.clients.map((c) => <li key={c.name}><Image src={c.logo} alt={c.name} width={150} height={40} className="client-logo" style={{ width: "auto", height: c.tall ? "3.25rem" : "1.5rem" }} /></li>)}</ul></Show>
            <Show name="Tools"><ul className="flex flex-wrap gap-x-6 gap-y-4 text-ink">{tools.map((t) => <li key={t.slug} className="flex items-center gap-2 text-[14px]"><ToolGlyph tool={t} className="size-6" />{t.name}</li>)}</ul></Show>
          </Part>

          <Part id="buttons" title="Buttons and links" lead="One lime button in view at a time. The others are ink or outlined.">
            <Show name="Tones"><div className="flex flex-wrap items-center gap-3"><Button href="#buttons">Start a project</Button><Button href="#buttons" tone="ink">Start a project</Button><Button href="#buttons" tone="line">See our work</Button><Button href="#buttons" size="nav" tone="ink">In the header</Button></div></Show>
            <Show name="States" note="Resting, busy and disabled." still><div className="flex flex-wrap items-center gap-3"><button type="button" className="btn"><span>Pay BDT 500</span><i><ArrowRight size={16} /></i></button><button type="button" className="btn"><span>Opening the payment page…</span><i data-still><Busy /></i></button><button type="button" disabled className="btn"><span>Download the invoice</span><i data-still><Download size={16} /></i></button><button type="button" className="btn" data-plain><span>Try again</span></button></div></Show>
            <Show name="On a dark ground"><div className="glass-ink on-ink flex flex-wrap items-center gap-x-6 gap-y-4 rounded-[24px] p-8"><Button href="#buttons">Start a project</Button><Button href="#buttons" tone="line">See our work</Button><More href="#buttons">All services</More></div></Show>
            <Show name="Links, breadcrumb and chips"><div className="grid gap-6"><More href="#buttons">All case studies</More><Crumbs trail={[{ label: "Services", href: "/services" }, { label: "Web apps", href: "/services/web-apps" }]} /><ToolChips tools={tools.slice(0, 8)} /></div></Show>
          </Part>

          <Part id="forms" title="Forms" lead="Labels stay above the field. An error says what to fix, under the field it belongs to.">
            <Show name="Fields">
              <div className="grid gap-5 sm:grid-cols-2">
                <Field id="ds-name" label="Name"><Input id="ds-name" autoComplete="off" /></Field>
                <Field id="ds-filled" label="Company" hint="(optional)"><Input id="ds-filled" defaultValue="Sample Traders" autoComplete="off" /></Field>
                <Field id="ds-email" label="Email" error="Enter an email address we can reply to."><Input id="ds-email" defaultValue="customer@" aria-invalid aria-describedby="ds-email-error" autoComplete="off" /></Field>
                <Field id="ds-topic" label="What is it about?"><Pick id="ds-topic" options={names.services.map((s) => s.title)} /></Field>
                <div className="sm:col-span-2"><Field id="ds-note" label="What do you need?" hint="(optional)"><Textarea id="ds-note" rows={4} placeholder="A few lines are enough" /></Field></div>
                <Label className="cursor-pointer gap-3 text-[15px] font-normal"><Checkbox defaultChecked />I accept the terms and the refund policy.</Label>
                <RadioGroup defaultValue="one" className="flex flex-wrap gap-x-7">{[["one", "One choice"], ["two", "Another choice"]].map(([v, l]) => <Label key={v} className="cursor-pointer gap-3 text-[15px] font-normal"><RadioGroupItem value={v!} />{l}</Label>)}</RadioGroup>
              </div>
            </Show>
            <Show name="Form error"><div className="max-w-xl"><Alert>Something went wrong. Nothing was charged. Please try again.</Alert></div></Show>
          </Part>

          <Part id="payments" title="Payments" lead="Everything a buyer sees from the price to the receipt. Nothing here can take a payment.">
            <Show name="Payment methods" note="In the footer of every page."><div className="rounded-[24px] bg-ink p-5 sm:p-8"><PayBar /></div></Show>
            <Show name="How a price is split" note="On /pricing."><PaymentSplit terms={site.payment_terms} /></Show>
            <Show name="Packages" note="On /pricing and the service pages."><div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">{packages.slice(0, 3).map((p) => <PackageCard key={p.slug} pack={p} />)}</div></Show>
            <Show name="Order form" note="On /order. Shown here for looking only." still frame className="p-5 sm:p-8"><OrderForm packages={packages} terms={site.payment_terms} /></Show>
            {BILLS.map((b) => <Show key={b.state} name={`Invoice link: ${b.label.toLowerCase()}`} note={b.when} still frame className="glass-rise"><InvoiceView preview state={b.state} invoice={bill} /></Show>)}
            {RESULTS.map((r) => <Show key={r.state} name={`After the payment page: ${r.label.toLowerCase()}`} note={r.when} frame className="glass-rise"><OrderResult preview state={r.state} reference={sample.ref} packageName={pack.name} invoice={r.state === "paid" ? sample : null} again="/order" /></Show>)}
          </Part>

          <Part id="loading" title="Loading" lead="Four tiles from the home page light up in turn. People who ask for less motion see them still.">
            <Show name="Sizes"><div className="flex flex-wrap items-center gap-10">{[20, 32, 44, 72].map((s) => <Loader key={s} size={s} />)}</div></Show>
            <Show name="A part of a page" note="While a form loads, or while we ask the gateway about a payment." frame className="glass-rise"><LoadingBlock label="Checking your payment" className="min-h-[340px]" /></Show>
            <Show name="On a dark ground"><div className="glass-ink on-ink grid place-items-center rounded-[24px] py-16"><Loader /></div></Show>
          </Part>

          <Part id="messages" title="Errors and messages" lead="Whole pages, shown at a smaller height.">
            <Show name="Page not found" note="Any address that does not exist." frame><NotFoundView preview /></Show>
            <Show name="Something failed" note="When a page breaks on our side." frame><ErrorView preview /></Show>
            <Show name="Message sent" note="On /contact, in place of the form."><MessageSent /></Show>
            <Show name="Employee check" note="On /verify: found, and not found."><div className="grid items-start gap-6 xl:grid-cols-2"><EmployeeCard preview id="GL-00-SMP-001" person={{ id: "GL-00-SMP-001", name: "Sample Person", designation: "Software Engineer", photo: null }} /><EmployeeCard preview id="GL-00-XXX-000" /></div></Show>
          </Part>

          <Part id="cards" title="Cards" lead="Product and case study pictures are real screenshots.">
            <Show name="Product"><div className="grid gap-6 md:grid-cols-2">{products.slice(0, 2).map((p) => <ProductCard key={p.slug} product={p} />)}</div></Show>
            <Show name="Case study"><div className="grid gap-6 md:grid-cols-3">{caseStudies.slice(0, 3).map((c) => <WorkCard key={c.slug} study={c} />)}</div></Show>
            <Show name="Service"><div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">{services.slice(0, 3).map((s) => <ServiceCard key={s.slug} service={s} />)}</div></Show>
            <Show name="Industry"><div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">{industries.slice(0, 3).map((i) => <IndustryCard key={i.slug} industry={i} />)}</div></Show>
            <Show name="Blog post"><div className="grid gap-6 md:grid-cols-3">{posts.slice(0, 3).map((p) => <PostCard key={p.slug} post={p} />)}</div></Show>
          </Part>

          <Part id="blocks" title="Blocks" lead="The larger pieces pages are built from.">
            <Show name="Hero light" note="Move the pointer over it." frame className="relative h-[420px]"><TileLight /></Show>
            <Show name="What we build" frame className="[&_.band]:py-12"><BuildBento /></Show>
            <Show name="Process"><ProcessRoute steps={site.process} /></Show>
            <Show name="Numbered steps"><Steps items={site.process.slice(0, 3)} /></Show>
            <Show name="Points"><Points items={site.values.slice(0, 3).map((v, i) => ({ ...v, icon: ["settings", "retail", "accounting"][i]! }))} /></Show>
            <div className="grid gap-12 md:grid-cols-2">
              <Show name="Facts"><Facts title="Project facts" items={[{ label: "Client", value: "Sample Hotel" }, { label: "Setup", value: "Single property" }, { label: "Status", value: "In use" }]} /></Show>
              <Show name="Checks"><Checks items={pack.features} /></Show>
            </div>
            <Show name="Questions"><Faqs items={questions} /></Show>
            <Show name="Closing"><div className="-mx-2 sm:-mx-3"><Closing /></div></Show>
          </Part>
        </div>
      </div>
    </div>
  );
}
