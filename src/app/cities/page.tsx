import type { Metadata } from "next";
import Link from "next/link";
import { cities } from "@/data/site";
import { SectionHeading } from "@/components/ui";

export const metadata: Metadata = {
  title: "DHA Cities in Pakistan | DHA Watch",
  description:
    "All DHA cities on DHA Watch: Gujranwala with full sector prices in PKR and USD, plus Lahore, Islamabad, Karachi, Multan, Bahawalpur, Peshawar, Quetta and DHA City Karachi information pages.",
};

export default function CitiesPage() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-12">
      <SectionHeading
        eyebrow="DHA cities"
        title="Every DHA city, one honest portal"
        sub="DHA Gujranwala carries full sector prices because we verify them. Other cities carry maps and guidance, with live rates on request — we would rather say “ask” than publish a guessed number."
      />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {cities.map((c) => (
          <Link
            key={c.slug}
            href={`/cities/${c.slug}`}
            className="group rounded-2xl bg-white p-5 shadow-card ring-1 ring-navy-900/10 transition hover:ring-gold-500/60"
          >
            <div className="flex items-start justify-between gap-2">
              <h2 className="text-lg font-extrabold text-navy-900 group-hover:text-teal2-700">{c.name}</h2>
              {c.fullData ? (
                <span className="shrink-0 rounded-full bg-gold-500 px-2.5 py-1 text-[10px] font-black uppercase tracking-wide text-navy-950">
                  Full prices
                </span>
              ) : (
                <span className="shrink-0 rounded-full bg-teal2-100 px-2.5 py-1 text-[10px] font-black uppercase tracking-wide text-teal2-700">
                  Live rates on ask
                </span>
              )}
            </div>
            <p className="mt-1 text-xs font-semibold uppercase tracking-wide text-neutral-400">{c.province}</p>
            <p className="mt-2 text-sm leading-relaxed text-neutral-600">{c.summary}</p>
            <p className="mt-3 text-sm">
              <strong className="text-navy-900">Good for:</strong>{" "}
              <span className="text-neutral-600">{c.goodFor}</span>
            </p>
            <p className="mt-3 text-sm font-bold text-gold-700">Open {c.name} →</p>
          </Link>
        ))}
      </div>
    </section>
  );
}
