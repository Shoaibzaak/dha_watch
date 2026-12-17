import Link from "next/link";
import { brand, cities, formatPkrRange, formatUsd, guides, samplePlots } from "@/data/site";
import { getGujranwalaSectors } from "@/lib/prices";
import { GujranwalaMap } from "@/components/Maps";
import { PlotsTable, SectorPriceTable } from "@/components/Tables";
import { SectionHeading } from "@/components/ui";
import LeadForm from "@/components/LeadForm";

export default async function HomePage() {
  const sectors = await getGujranwalaSectors();
  const cheapest = sectors
    .flatMap((s) => s.prices.map((p) => ({ sector: s.sector, ...p })))
    .sort((a, b) => a.minLakh - b.minLakh)[0];

  return (
    <>
      {/* Hero */}
      <section className="hero-pattern text-white">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:py-20">
          <p className="text-xs font-bold uppercase tracking-[0.3em] text-gold-300">
            DHA Watch · By Zaak, Teach with Zaak
          </p>
          <h1 className="mt-3 max-w-3xl text-4xl font-extrabold leading-tight sm:text-5xl">
            DHA Pakistan, explained for overseas buyers
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-teal2-100 sm:text-lg">
            Maps you can explore, sector prices in PKR and approximate USD, sample plots, and
            plain-English guides — so you understand the deal before you talk to any dealer.
            No hype, no guessed prices.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link
              href="/cities/gujranwala"
              className="rounded-full bg-gold-500 px-6 py-3 font-extrabold text-navy-950 transition hover:bg-gold-400"
            >
              Explore DHA Gujranwala
            </Link>
            <Link
              href="/cities"
              className="rounded-full bg-white/10 px-6 py-3 font-bold text-white ring-1 ring-white/40 transition hover:bg-white/20"
            >
              All DHA cities
            </Link>
            <a
              href={brand.instagramUrl}
              target="_blank"
              rel="noreferrer"
              className="rounded-full bg-white/10 px-6 py-3 font-bold text-white ring-1 ring-white/40 transition hover:bg-white/20"
            >
              Talk to Zaak
            </a>
          </div>
          <div className="mt-10 grid max-w-3xl grid-cols-3 gap-3 text-center sm:gap-4">
            {[
              ["9", "DHA cities covered"],
              ["16", "Gujranwala sectors priced"],
              [`${formatPkrRange(cheapest.minLakh, cheapest.minLakh)}`, `entry plot ≈ ${formatUsd(cheapest.minLakh)}`],
            ].map(([big, small]) => (
              <div key={small} className="rounded-2xl bg-white/10 px-2 py-4 ring-1 ring-white/15">
                <p className="text-xl font-extrabold text-gold-300 sm:text-2xl">{big}</p>
                <p className="mt-1 text-[11px] leading-snug text-teal2-100 sm:text-xs">{small}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust strip */}
      <section className="border-b border-navy-900/10 bg-white">
        <div className="mx-auto grid max-w-6xl gap-3 px-4 py-5 text-sm sm:grid-cols-3">
          {[
            ["Honest numbers", "Full ranges where we have real data. “Ask for live rates” where we don't."],
            ["PKR + USD", "Every Gujranwala range also in approximate USD (1 USD ≈ 280 PKR)."],
            ["A human at the end", "Zaak replies personally on Instagram — no call centre, no pressure."],
          ].map(([t, d]) => (
            <div key={t} className="flex gap-3">
              <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-teal2-600 text-xs font-black text-white">✓</span>
              <p className="leading-relaxed">
                <strong className="text-navy-900">{t}.</strong> <span className="text-neutral-600">{d}</span>
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* City grid */}
      <section className="mx-auto max-w-6xl px-4 py-12">
        <SectionHeading
          eyebrow="DHA cities"
          title="Choose your DHA city"
          sub="DHA Gujranwala is covered in full — map, every sector, prices in PKR and USD. The other cities have honest information pages with location maps; ask Zaak for live rates there instead of trusting guessed numbers."
        />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {cities.map((c) => (
            <Link
              key={c.slug}
              href={`/cities/${c.slug}`}
              className="group rounded-2xl bg-white p-5 shadow-card ring-1 ring-navy-900/10 transition hover:ring-gold-500/60"
            >
              <div className="flex items-start justify-between gap-2">
                <h3 className="text-lg font-extrabold text-navy-900 group-hover:text-teal2-700">{c.name}</h3>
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
              <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-neutral-600">{c.summary}</p>
              <p className="mt-3 text-sm font-bold text-gold-700">Open city page →</p>
            </Link>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section className="bg-navy-900 text-white">
        <div className="mx-auto max-w-6xl px-4 py-12">
          <p className="text-xs font-bold uppercase tracking-[0.25em] text-gold-300">How DHA Watch works</p>
          <h2 className="mt-1 text-2xl font-extrabold sm:text-3xl">Three steps, from abroad</h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            {[
              ["1 · Explore the map", "Open the interactive DHA Gujranwala map. Tap any sector to see sizes and price ranges where the plot actually sits."],
              ["2 · Check prices in your currency", "Compare sector ranges in PKR and approximate USD, and read the guides so files, dues and possession don't surprise you."],
              ["3 · Talk to Zaak", "Message Zaak on Instagram with your budget and city. You get real options and honest advice — then you decide, no pressure."],
            ].map(([t, d]) => (
              <div key={t} className="rounded-2xl bg-white/10 p-5 ring-1 ring-white/15">
                <h3 className="font-extrabold text-gold-300">{t}</h3>
                <p className="mt-2 text-sm leading-relaxed text-teal2-100">{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Gujranwala map + prices preview */}
      <section className="mx-auto max-w-6xl px-4 py-12">
        <SectionHeading
          eyebrow="DHA Gujranwala"
          title="The map and the money, side by side"
          sub="Every sector marker carries its indicative range. The full table below is the same data — PKR first, approximate USD next to it."
        />
        <GujranwalaMap sectors={sectors} />
        <div className="mt-8">
          <SectorPriceTable sectors={sectors} />
          <p className="mt-3 text-sm text-neutral-500">
            Indicative sector ranges. L = lakh, Cr = crore. USD approximate at 1 USD ≈ 280 PKR.
            Exact price depends on block and position —{" "}
            <Link href="/cities/gujranwala" className="font-bold text-teal2-700 underline">
              see per-sector maps
            </Link>
            .
          </p>
        </div>
      </section>

      {/* Sample plots */}
      <section className="bg-white">
        <div className="mx-auto max-w-6xl px-4 py-12">
          <SectionHeading
            eyebrow="Plots"
            title="Sample plots in DHA Gujranwala"
            sub="Sample plots to show what budgets buy in each sector — prices sit inside the sector ranges above. For real, available plots, enquire and Zaak will share current options."
          />
          <PlotsTable plots={samplePlots.slice(0, 6)} />
          <Link
            href="/plots"
            className="mt-5 inline-block rounded-full bg-navy-900 px-6 py-3 font-bold text-gold-300 transition hover:bg-navy-800"
          >
            See the full sample plots table
          </Link>
        </div>
      </section>

      {/* For agencies */}
      <section id="agencies" className="hero-pattern text-white">
        <div className="mx-auto max-w-6xl px-4 py-12">
          <p className="text-xs font-bold uppercase tracking-[0.25em] text-gold-300">For agencies</p>
          <h2 className="mt-1 max-w-2xl text-2xl font-extrabold sm:text-3xl">
            Run a real-estate agency? Get featured — and automate your WhatsApp
          </h2>
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            <div className="rounded-2xl bg-white/10 p-6 ring-1 ring-white/15">
              <h3 className="text-lg font-extrabold text-gold-300">Featured listings on DHA Watch</h3>
              <p className="mt-2 text-sm leading-relaxed text-teal2-100">
                Overseas buyers land here first. Put your agency&apos;s real DHA plots in front of
                them — sector, size, price in PKR and USD, and enquiries straight to you.
              </p>
              <a
                href={brand.instagramUrl}
                target="_blank"
                rel="noreferrer"
                className="mt-4 inline-block rounded-full bg-white/10 px-5 py-2.5 text-sm font-bold ring-1 ring-white/40 transition hover:bg-white/20"
              >
                Ask about featuring
              </a>
            </div>
            <div className="rounded-2xl bg-white/10 p-6 ring-1 ring-gold-500/50">
              <h3 className="text-lg font-extrabold text-gold-300">WhatsApp AI agent for your agency</h3>
              <p className="mt-2 text-sm leading-relaxed text-teal2-100">
                Meta AI answers. Zaak&apos;s agent closes: it qualifies buyers, sends your listings
                and prices, books viewings, saves every lead to a dashboard and follows up — 24/7,
                in your agency&apos;s voice. Launch offer: first 5 clients $20 setup (normal $150),
                then $20/month maintenance, everything included. No free trial.
              </p>
              <a
                href={brand.instagramUrl}
                target="_blank"
                rel="noreferrer"
                className="mt-4 inline-block rounded-full bg-gold-500 px-5 py-2.5 text-sm font-extrabold text-navy-950 transition hover:bg-gold-400"
              >
                DM “AGENT” on Instagram {brand.instagramHandle}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Guides preview */}
      <section className="mx-auto max-w-6xl px-4 py-12">
        <SectionHeading
          eyebrow="Overseas guides"
          title="Understand it before you pay for it"
          sub="Short, plain-English guides written for Pakistanis buying from abroad. General information — not legal or financial advice."
        />
        <div className="grid gap-4 sm:grid-cols-2">
          {guides.map((g) => (
            <Link
              key={g.slug}
              href={`/guides/${g.slug}`}
              className="group rounded-2xl bg-white p-5 shadow-card ring-1 ring-navy-900/10 transition hover:ring-gold-500/60"
            >
              <p className="text-xs font-bold uppercase tracking-wide text-teal2-600">{g.minutes} min read</p>
              <h3 className="mt-1 text-lg font-extrabold text-navy-900 group-hover:text-teal2-700">{g.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-neutral-600">{g.short}</p>
              <p className="mt-3 text-sm font-bold text-gold-700">Read the guide →</p>
            </Link>
          ))}
        </div>
      </section>

      {/* Lead / consultation */}
      <section className="bg-white">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 lg:grid-cols-[1fr_1.2fr]">
          <div>
            <SectionHeading
              eyebrow="Free consultation"
              title="Tell Zaak what you're looking for"
              sub="City, budget, timeline — send the form and Zaak replies personally with honest options. Prefer Instagram? DM @tech_with_zaak instead; either way reaches the same person."
            />
            <a
              href={brand.instagramUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-block rounded-full bg-navy-900 px-6 py-3 font-bold text-gold-300 transition hover:bg-navy-800"
            >
              Instagram {brand.instagramHandle}
            </a>
          </div>
          <LeadForm />
        </div>
      </section>
    </>
  );
}
