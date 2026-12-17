import type { Metadata } from "next";
import Link from "next/link";
import { guides } from "@/data/site";
import { SectionHeading } from "@/components/ui";

export const metadata: Metadata = {
  title: "Overseas Buyer Guides — DHA Pakistan | DHA Watch",
  description:
    "Plain-English guides for overseas Pakistanis buying DHA property: file vs plot, buying from abroad and transfer, Power of Attorney, possession and development charges.",
};

export default function GuidesPage() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-12">
      <SectionHeading
        eyebrow="Overseas guides"
        title="Understand it before you pay for it"
        sub="Short guides in simple English, written for Pakistanis buying DHA property from abroad. General information only — not legal or financial advice. For your exact case, confirm with the DHA office and a trusted lawyer."
      />
      <div className="grid gap-4 sm:grid-cols-2">
        {guides.map((g) => (
          <Link
            key={g.slug}
            href={`/guides/${g.slug}`}
            className="group rounded-2xl bg-white p-6 shadow-card ring-1 ring-navy-900/10 transition hover:ring-gold-500/60"
          >
            <p className="text-xs font-bold uppercase tracking-wide text-teal2-600">{g.minutes} min read</p>
            <h2 className="mt-1 text-xl font-extrabold text-navy-900 group-hover:text-teal2-700">{g.title}</h2>
            <p className="mt-2 text-sm leading-relaxed text-neutral-600">{g.short}</p>
            <p className="mt-3 text-sm font-bold text-gold-700">Read the guide →</p>
          </Link>
        ))}
      </div>
    </section>
  );
}
