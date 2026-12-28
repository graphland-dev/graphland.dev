import { createFileRoute } from "@tanstack/react-router";
import { Spot } from "@/components/glass/Art";
import { CallButton } from "@/components/order/CallButton";
import { ContactForm } from "@/components/order/ContactForm";
import { addressLine, names, phoneLabel, site } from "@/lib/content";
import { pageMeta } from "@/lib/seo";

export const Route = createFileRoute("/contact")({
  validateSearch: (query: Record<string, unknown>) => query as { topic?: string },
  head: () => pageMeta({ title: "Contact | Graphland", description: "Write to Graphland, book a call or find the office in Dhaka. We reply within one business day.", path: "/contact" }),
  component: Contact,
});

function Contact() {
  return (
    <div className="glass-rise pt-(--header)">
      <div className="wrap grid gap-x-14 gap-y-12 py-14 lg:grid-cols-[minmax(0,1fr)_400px] lg:py-20">
        <div>
          <h1 className="t-page max-w-[14ch]">Tell us what you need</h1>
          <p className="t-lead mb-10 mt-5 max-w-[46ch] text-gray-700">A few plain sentences are enough. We reply {site.reply_time}.</p>
          <div className="rounded-[24px] bg-white p-5 shadow-[0_30px_70px_-44px_rgb(44_52_12/0.5)] ring-1 ring-lime-700/10 sm:p-9">
            <ContactForm topics={[...names.services.map((s) => s.title), ...names.products.map((p) => p.name), "Careers", "Something else"]} />
          </div>
        </div>
        <aside className="grid content-start gap-3 lg:pt-6">
          <div className="glass-ink on-ink rounded-[24px] p-7"><h2 className="t-card">Rather talk?</h2><p className="mb-6 mt-2 text-[15px]">Choose a time in our calendar for a first call.</p><CallButton link={site.cal_link} /></div>
          <div className="rounded-[24px] bg-white/80 p-7 ring-1 ring-lime-700/10"><Spot name="email" size={48} /><h2 className="t-card mt-4">Write or call</h2><p className="mt-3"><a className="link" href={`mailto:${site.email}`}>{site.email}</a></p><p className="mt-1.5"><a className="link" href={`tel:${site.phone}`}>{phoneLabel}</a></p><p className="mt-1.5"><a className="link" href={site.whatsapp} target="_blank" rel="noopener noreferrer">WhatsApp</a></p></div>
          <div className="rounded-[24px] bg-white/80 p-7 ring-1 ring-lime-700/10"><Spot name="location" size={48} /><h2 className="t-card mt-4">Visit</h2><address className="mt-3 not-italic">{addressLine}</address><p className="mt-1.5">Our clock: {site.hours}</p><p className="mt-3"><a className="link" href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(addressLine)}`} target="_blank" rel="noopener noreferrer">Open in Google Maps</a></p></div>
        </aside>
      </div>
    </div>
  );
}
