import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { brand, cities, cityBySlug, samplePlots } from "@/data/site";
import { getGujranwalaSectors } from "@/lib/prices";
import { CityMap, GujranwalaMap, SectorMap } from "@/components/Maps";
import { PlotsTable, SectorPriceTable } from "@/components/Tables";
import { SectionHeading } from "@/components/ui";
import LeadForm from "@/components/LeadForm";

export function generateStaticParams() {
  return cities.map((c) => ({ slug: c.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const city = cityBySlug(params.slug);
  if (!city) return {};
  return {
    title: `${city.name} — Map, Sectors & Prices | DHA Watch`,
    description: city.fullData
      ? `${city.name}: interactive sector map, all 16 sector price ranges in PKR and approximate USD, sample plots and overseas buying guidance.`
      : `${city.name}: location map, main phases and sectors, who it suits and what to watch — with live rates on request from Zaak.`,
  };
}

export default async function CityPage({ params }: { params: { slug: string } }) {
  const city = cityBySlug(params.slug);
  if (!city) notFound();

  if (city.slug === "gujranwala") {
    const sectors = await getGujranwalaSectors();
    return (
      <>
        <section className="hero-pattern text-white">
          <div className="mx-auto max-w-6xl px-4 py-12">
            <p className="text-xs font-bold uppercase tracking-[0.3em] text-gold-300">
              Full coverage · Map + prices
            </p>
            <h1 className="mt-2 text-3xl font-extrabold sm:text-4xl">DHA Gujranwala</h1>
            <p className="mt-3 max-w-3xl leading-relaxed text-teal2-100">{city.summary}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href="#prices" className="rounded-full bg-gold-500 px-5 py-2.5 font-extrabold text-navy-950 hover:bg-gold-400">
                Sector prices
              </a>
              <Link href="/plots" className="rounded-full bg-white/10 px-5 py-2.5 font-bold ring-1 ring-white/40 hover:bg-white/20">
                Sample plots
              </Link>
              <a href={brand.instagramUrl} target="_blank" rel="noreferrer" className="rounded-full bg-white/10 px-5 py-2.5 font-bold ring-1 ring-white/40 hover:bg-white/20">
                Talk to Zaak
              </a>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-4 py-12">
          <SectionHeading
            eyebrow="Interactive map"
            title="Every sector on one map"
            sub="Tap a gold marker for that sector's sizes and indicative ranges in PKR and approximate USD. Switch to Satellite to see what is actually built."
          />
          <GujranwalaMap sectors={sectors} />
        </section>

        <section id="prices" className="bg-white">
          <div className="mx-auto max-w-6xl px-4 py-12">
            <SectionHeading
              eyebrow="Sector prices"
              title="DHA Gujranwala price ranges — PKR + USD"
              sub="Indicative ranges for all 16 sectors and commercial zones. L = lakh, Cr = crore. USD is approximate at 1 USD ≈ 280 PKR. Exact price depends on block, road width and position."
            />
            <SectorPriceTable sectors={sectors} />
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-4 py-12">
          <SectionHeading
            eyebrow="Sector by sector"
            title="Per-sector maps and ranges"
            sub="Each sector with its own map and price rows. Markers are approximate sector locations — confirm the exact plot before visiting or paying."
          />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {sectors.map((s) => (
              <article key={s.sector} className="rounded-2xl bg-white p-4 shadow-card ring-1 ring-navy-900/10">
                <SectorMap sector={s.sector} lat={s.lat} lon={s.lon} />
                <h3 className="mt-3 text-lg font-extrabold text-navy-900">{s.sector}</h3>
                <p className="mt-1 text-sm leading-relaxed text-neutral-600">{s.note}</p>
                <div className="mt-3">
                  <SectorPriceTable sectors={[s]} />
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="bg-white">
          <div className="mx-auto max-w-6xl px-4 py-12">
            <SectionHeading
              eyebrow="Sample plots"
              title="What budgets buy here"
              sub="Sample plots inside the ranges above. Enquire for real, currently available options."
            />
            <PlotsTable plots={samplePlots} />
          </div>
        </section>

        <section className="mx-auto grid max-w-6xl gap-8 px-4 py-12 lg:grid-cols-[1fr_1.2fr]">
          <div>
            <SectionHeading
              eyebrow="Free consultation"
              title="Buying in DHA Gujranwala from abroad?"
              sub={`${city.goodFor} Watch out: ${city.watchOut}`}
            />
          </div>
          <LeadForm defaultCity="DHA Gujranwala" />
        </section>
      </>
    );
  }

  // Other DHA cities — honest information page, no invented prices.
  return (
    <>
      <section className="hero-pattern text-white">
        <div className="mx-auto max-w-6xl px-4 py-12">
          <p className="text-xs font-bold uppercase tracking-[0.3em] text-gold-300">
            {city.province} · Information page
          </p>
          <h1 className="mt-2 text-3xl font-extrabold sm:text-4xl">{city.name}</h1>
          <p className="mt-3 max-w-3xl leading-relaxed text-teal2-100">{city.summary}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a href={brand.instagramUrl} target="_blank" rel="noreferrer" className="rounded-full bg-gold-500 px-5 py-2.5 font-extrabold text-navy-950 hover:bg-gold-400">
              Ask for live rates
            </a>
            <Link href="/cities/gujranwala" className="rounded-full bg-white/10 px-5 py-2.5 font-bold ring-1 ring-white/40 hover:bg-white/20">
              See full Gujranwala prices
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-12">
        <SectionHeading eyebrow="Location" title={`Where ${city.name} sits`} />
        <CityMap name={city.name} lat={city.lat} lon={city.lon} zoom={city.zoom} />
      </section>

      <section className="bg-white">
        <div className="mx-auto max-w-6xl px-4 py-12">
          <SectionHeading
            eyebrow="Phases & sectors"
            title="Main areas"
            sub="General layout information. Prices vary sharply by phase, block and possession status, so DHA Watch does not publish guessed ranges for this city — ask Zaak for the live rate for the exact phase and size you want."
          />
          <div className="overflow-x-auto rounded-2xl ring-1 ring-navy-900/10">
            <table className="w-full min-w-[320px] text-left text-sm">
              <thead>
                <tr className="bg-navy-900 text-white">
                  <th className="px-4 py-2.5 font-bold">Area</th>
                  <th className="px-4 py-2.5 font-bold">Price</th>
                  <th className="px-4 py-2.5 font-bold">Enquire</th>
                </tr>
              </thead>
              <tbody>
                {city.areas.map((a, i) => (
                  <tr key={a} className={i % 2 ? "bg-cream" : "bg-white"}>
                    <td className="px-4 py-2.5 font-semibold text-navy-900">{a}</td>
                    <td className="whitespace-nowrap px-4 py-2.5 text-neutral-600">Ask for live rate</td>
                    <td className="px-4 py-2.5">
                      <a
                        href={brand.instagramUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-block whitespace-nowrap rounded-full bg-gold-500 px-3 py-1.5 text-xs font-bold text-navy-950 hover:bg-gold-400"
                      >
                        DM Zaak
                      </a>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl bg-cream p-5 ring-1 ring-navy-900/10">
              <h3 className="font-extrabold text-navy-900">Who it suits</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-neutral-600">{city.goodFor}</p>
            </div>
            <div className="rounded-2xl bg-cream p-5 ring-1 ring-navy-900/10">
              <h3 className="font-extrabold text-navy-900">Watch out</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-neutral-600">{city.watchOut}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-8 px-4 py-12 lg:grid-cols-[1fr_1.2fr]">
        <div>
          <SectionHeading
            eyebrow="Free consultation"
            title={`Interested in ${city.name}?`}
            sub="Send your budget and preferred phase or size. Zaak replies with the live picture — and if Gujranwala fits your budget better, he will show you that comparison too."
          />
        </div>
        <LeadForm defaultCity={city.name} />
      </section>
    </>
  );
}
