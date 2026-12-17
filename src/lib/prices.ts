import { gujranwalaSectors as fallback, type Sector } from "@/data/site";

/**
 * DHA Gujranwala sector ranges: Zaak's shared pricing sheet first
 * (same sheet his Capital / BAAB / Kasana sites read), code fallback on
 * any failure. Re-checked hourly. No dates are shown to visitors.
 * Sheet columns: sector | block | size | price_min_lakh | price_max_lakh | ...
 */
const DEFAULT_CSV =
  "https://docs.google.com/spreadsheets/d/1UNGhN2PTgzCJayK6jAZtzALcGop-pIfgC1jM74dxXAg/gviz/tq?tqx=out:csv&sheet=DHA%20Prices";

function parseCsv(text: string): string[][] {
  const rows: string[][] = [];
  let row: string[] = [];
  let field = "";
  let q = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (q) {
      if (c === '"') {
        if (text[i + 1] === '"') { field += '"'; i++; } else q = false;
      } else field += c;
    } else if (c === '"') q = true;
    else if (c === ",") { row.push(field); field = ""; }
    else if (c === "\n" || c === "\r") {
      if (c === "\r" && text[i + 1] === "\n") i++;
      row.push(field); field = "";
      if (row.some((v) => v.trim() !== "")) rows.push(row);
      row = [];
    } else field += c;
  }
  if (field !== "" || row.length) {
    row.push(field);
    if (row.some((v) => v.trim() !== "")) rows.push(row);
  }
  return rows;
}

export async function getGujranwalaSectors(): Promise<Sector[]> {
  const url = process.env.NEXT_PUBLIC_DHA_PRICES_CSV_URL || DEFAULT_CSV;
  try {
    const res = await fetch(url, { next: { revalidate: 3600 } });
    if (!res.ok) return fallback;
    const rows = parseCsv(await res.text());
    if (rows.length < 2) return fallback;
    const header = rows[0].map((h) => h.trim().toLowerCase());
    const iSector = header.indexOf("sector");
    const iSize = header.indexOf("size");
    const iMin = header.indexOf("price_min_lakh");
    const iMax = header.indexOf("price_max_lakh");
    if ([iSector, iSize, iMin, iMax].some((i) => i < 0)) return fallback;

    const bySector = new Map<string, { size: string; minLakh: number; maxLakh: number }[]>();
    for (const r of rows.slice(1)) {
      const sector = (r[iSector] ?? "").trim();
      const size = (r[iSize] ?? "").trim();
      const min = Number(r[iMin]);
      const max = Number(r[iMax]);
      if (!sector || !size || sector.toLowerCase() === "guide") continue;
      if (!Number.isFinite(min) || !Number.isFinite(max) || min <= 0) continue;
      if (!bySector.has(sector)) bySector.set(sector, []);
      bySector.get(sector)!.push({ size, minLakh: min, maxLakh: max });
    }
    if (bySector.size < 8) return fallback;

    // Keep code order/notes/coords; sheet only refreshes the price rows.
    return fallback.map((s) => {
      const sheetPrices = bySector.get(s.sector);
      return sheetPrices && sheetPrices.length ? { ...s, prices: sheetPrices } : s;
    });
  } catch {
    return fallback;
  }
}
