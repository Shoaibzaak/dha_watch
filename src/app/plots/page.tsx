import type { Metadata } from "next";
import Link from "next/link";
import { brand, samplePlots } from "@/data/site";
import { PlotsTable } from "@/components/Tables";
import { SectionHeading } from "@/components/ui";
import LeadForm from "@/components/LeadForm";

export const metadata: Metadata = {
  title: "Sample Plots — DHA Gujranwala | DHA Watch",
  description:
    "Sample DHA Gujranwala plots by sector and size, priced in PKR with approximate USD. Enquire on Instagram for real, currently available plots.",
};

export default function PlotsPage() {
  return (
    <>
      <section className="mx-auto max-w-6xl px-4 py-12">
        <SectionHeading
          eyebrow="DHA Gujranwala"
          title="Sample plots"
          sub="These are sample plots, clearly labelled: they show what each budget buys in each sector, with prices inside the published sector ranges. They are not a live inventory list. Tap DM Zaak for real, currently available plots at today's rate."
        />
        <PlotsTable plots={samplePlots} />
        <p className="mt-3 text-sm leading-relaxed text-neutral-500">
          L = lakh, Cr = crore. USD approximate at 1 USD ≈ 280 PKR. Compare with the full{" "}
          <Link href="/cities/gujranwala#prices" className="font-bold text-teal2-700 underline">
            sector price table
          </Link>{" "}
          and the{" "}
          <Link href="/cities/gujranwala" className="font-bold text-teal2-700 underline">
            sector map
          </Link>
          . Agencies: want your real listings featured here?{" "}
          <a href={brand.instagramUrl} target="_blank" rel="noreferrer" className="font-bold text-teal2-700 underline">
            DM Zaak {brand.instagramHandle}
          </a>
          .
        </p>
      </section>
      <section className="bg-white">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 lg:grid-cols-[1fr_1.2fr]">
          <div>
            <SectionHeading
              eyebrow="Free consultation"
              title="Want real plots, not samples?"
              sub="Tell Zaak your budget, size and sector. He replies with currently available options and the live rate — in PKR and approximate USD."
            />
          </div>
          <LeadForm />
        </div>
      </section>
    </>
  );
}
