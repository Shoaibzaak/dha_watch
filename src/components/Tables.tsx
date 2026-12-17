import { brand, formatPkr, formatPkrRange, formatUsd, type SamplePlot, type Sector } from "@/data/site";

/**
 * Price / plot TABLES (user preference: tables, not cards).
 * Columns are kept short so the full table + CTA fit a 390px phone
 * with no sideways page scrolling.
 */

export function SectorPriceTable({ sectors }: { sectors: Sector[] }) {
  return (
    <div className="overflow-x-auto rounded-2xl bg-white shadow-card ring-1 ring-navy-900/10">
      <table className="w-full text-left text-xs sm:text-sm">
        <thead>
          <tr className="bg-navy-900 text-white">
            <th className="px-2 py-2.5 font-bold sm:px-3">Sector</th>
            <th className="px-2 py-2.5 font-bold">Size</th>
            <th className="px-2 py-2.5 font-bold">Price PKR</th>
            <th className="px-2 py-2.5 font-bold sm:px-3">USD ≈</th>
          </tr>
        </thead>
        <tbody>
          {sectors.flatMap((s, si) =>
            s.prices.map((p, pi) => (
              <tr key={`${s.sector}-${p.size}`} className={si % 2 ? "bg-cream" : "bg-white"}>
                <td className="px-2 py-2 font-semibold text-navy-900 sm:px-3">
                  {pi === 0 ? s.sector.replace("Commercial Zone", "CZ").replace("Executive Block", "Executive") : ""}
                </td>
                <td className="whitespace-nowrap px-2 py-2">{p.size}</td>
                <td className="whitespace-nowrap px-2 py-2 font-semibold">{formatPkrRange(p.minLakh, p.maxLakh)}</td>
                <td className="whitespace-nowrap px-2 py-2 text-teal2-700 sm:px-3">
                  ≈ {formatUsd(p.minLakh)}–{formatUsd(p.maxLakh)}
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

export function PlotsTable({ plots }: { plots: SamplePlot[] }) {
  return (
    <div className="overflow-x-auto rounded-2xl bg-white shadow-card ring-1 ring-navy-900/10">
      <table className="w-full text-left text-xs sm:text-sm">
        <thead>
          <tr className="bg-navy-900 text-white">
            <th className="px-2 py-2.5 font-bold sm:px-3">Sector</th>
            <th className="px-2 py-2.5 font-bold">Size</th>
            <th className="px-2 py-2.5 font-bold">Price PKR</th>
            <th className="px-1.5 py-2.5 font-bold sm:px-2">USD ≈</th>
            <th className="px-2 py-2.5 font-bold sm:px-3">Enquire</th>
          </tr>
        </thead>
        <tbody>
          {plots.map((p, i) => (
            <tr key={`${p.sector}-${p.size}-${i}`} className={i % 2 ? "bg-cream" : "bg-white"}>
              <td className="px-2 py-2.5 sm:px-3">
                <span className="font-semibold text-navy-900">{p.sector.replace("Executive Block", "Executive")}</span>
                <span className="block text-[11px] text-neutral-500">{p.feature}</span>
              </td>
              <td className="whitespace-nowrap px-2 py-2.5">{p.size}</td>
              <td className="whitespace-nowrap px-2 py-2.5 font-semibold">{formatPkr(p.priceLakh)}</td>
              <td className="whitespace-nowrap px-1.5 py-2.5 text-teal2-700 sm:px-2">≈ {formatUsd(p.priceLakh)}</td>
              <td className="px-2 py-2.5 sm:px-3">
                <a
                  href={brand.instagramUrl}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`Enquire about ${p.size} in ${p.sector} on Instagram`}
                  className="inline-block whitespace-nowrap rounded-full bg-gold-500 px-2.5 py-1.5 text-[11px] sm:px-3 sm:text-xs font-bold text-navy-950 hover:bg-gold-400"
                >
                  DM Zaak
                </a>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
