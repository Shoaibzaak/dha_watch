import type { Metadata } from "next";
import { brand } from "@/data/site";
import { SectionHeading } from "@/components/ui";
import LeadForm from "@/components/LeadForm";

export const metadata: Metadata = {
  title: "Contact & Free Consultation | DHA Watch",
  description:
    "Book a free DHA consultation with Zaak: send your city, budget and contact, or DM @tech_with_zaak on Instagram. Agencies can DM “AGENT” for the WhatsApp AI agent offer.",
};

export default function ContactPage() {
  return (
    <section className="mx-auto grid max-w-6xl gap-8 px-4 py-12 lg:grid-cols-[1fr_1.2fr]">
      <div>
        <SectionHeading
          eyebrow="Contact"
          title="Talk to Zaak"
          sub="DHA Watch is run by Zaak (Teach with Zaak). Send the consultation form, or message on Instagram — both reach him directly. Tell him your city, budget and size, and you will get honest options, not a sales script."
        />
        <div className="space-y-4">
          <div className="rounded-2xl bg-white p-5 shadow-card ring-1 ring-navy-900/10">
            <h2 className="font-extrabold text-navy-900">Overseas buyers</h2>
            <p className="mt-1.5 text-sm leading-relaxed text-neutral-600">
              DM your budget, DHA city and plot size. Ask for live rates, sector guidance, or help
              understanding a file, dues statement or transfer step.
            </p>
            <a
              href={brand.instagramUrl}
              target="_blank"
              rel="noreferrer"
              className="mt-3 inline-block rounded-full bg-gold-500 px-5 py-2.5 text-sm font-extrabold text-navy-950 hover:bg-gold-400"
            >
              Instagram {brand.instagramHandle}
            </a>
          </div>
          <div className="rounded-2xl bg-navy-900 p-5 text-white shadow-card">
            <h2 className="font-extrabold text-gold-300">Real-estate agencies</h2>
            <p className="mt-1.5 text-sm leading-relaxed text-teal2-100">
              Featured listings on DHA Watch, plus a WhatsApp AI agent that qualifies buyers, sends
              your listings and prices, books viewings and saves leads. Launch offer: first 5
              clients $20 setup (normal $150), then $20/month maintenance, everything included.
            </p>
            <a
              href={brand.instagramUrl}
              target="_blank"
              rel="noreferrer"
              className="mt-3 inline-block rounded-full bg-gold-500 px-5 py-2.5 text-sm font-extrabold text-navy-950 hover:bg-gold-400"
            >
              DM “AGENT” on Instagram
            </a>
          </div>
        </div>
      </div>
      <div>
        <h2 className="mb-4 text-xl font-extrabold text-navy-900">Free consultation form</h2>
        <LeadForm />
      </div>
    </section>
  );
}
