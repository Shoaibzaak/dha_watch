/**
 * DHA Watch assistant — rule-based, client-side, no API key, no cost
 * (same approach as Zaak's Capital / Kasana site assistants).
 * Answers ONLY from this site's own data: DHA Gujranwala sector ranges,
 * DHA city information and the overseas guides. It never invents a price
 * for other cities — it hands over to Zaak on Instagram instead.
 */

import {
  brand,
  cities,
  formatPkrRange,
  formatUsd,
  guides,
  type Sector,
} from "@/data/site";

export const QUICK_QUESTIONS = [
  "Price of 5 Marla in Sector A?",
  "Which sector is cheapest?",
  "I have 50 lakh budget — what can I buy?",
  "File vs plot — what's the difference?",
];

const HANDOVER = `\n\nFor live rates and real options, message Zaak on Instagram ${brand.instagramHandle}: ${brand.instagramUrl}`;

function parseSize(q: string): string | null {
  const m = q.match(/(\d+)\s*(marla|kanal)/);
  if (!m) return null;
  return `${m[1]} ${m[2] === "marla" ? "Marla" : "Kanal"}`;
}

function parseSector(q: string, sectors: Sector[]): Sector | null {
  const aliases: [RegExp, string][] = [
    [/\bcz\s*-?\s*2\s*(north|n)\b/, "Commercial Zone 2 North"],
    [/\bcz\s*-?\s*2\s*(south|s)\b/, "Commercial Zone 2 South"],
    [/\bcz\s*-?\s*1\b|commercial zone 1/, "Commercial Zone 1"],
    [/\bcz\s*-?\s*2\b|commercial zone 2/, "Commercial Zone 2 North"],
    [/\bcz\s*-?\s*3\b|commercial zone 3/, "Commercial Zone 3"],
    [/executive/, "Executive Block"],
  ];
  for (const [re, name] of aliases) {
    if (re.test(q)) return sectors.find((s) => s.sector === name) ?? null;
  }
  const m = q.match(/sector\s+([a-z])\b/);
  if (m) return sectors.find((s) => s.sector === `Sector ${m[1].toUpperCase()}`) ?? null;
  return null;
}

function sectorAnswer(s: Sector, size: string | null): string {
  const rows = size ? s.prices.filter((p) => p.size === size) : s.prices;
  if (size && rows.length === 0) {
    return `${s.sector} does not list ${size} in our ranges. Available sizes there: ${s.prices
      .map((p) => `${p.size} ${formatPkrRange(p.minLakh, p.maxLakh)}`)
      .join(" · ")}.${HANDOVER}`;
  }
  const lines = rows.map(
    (p) =>
      `• ${p.size}: ${formatPkrRange(p.minLakh, p.maxLakh)} (≈ ${formatUsd(p.minLakh)}–${formatUsd(p.maxLakh)})`
  );
  return `DHA Gujranwala — ${s.sector}:\n${lines.join("\n")}\n${s.note}\nIndicative ranges; USD approximate at 1 USD ≈ 280 PKR.${HANDOVER}`;
}

function parseBudgetLakh(q: string): number | null {
  const usd = q.match(/(?:\$|usd)\s*([\d,.]+)\s*(k)?/);
  if (usd) {
    const n = Number(usd[1].replace(/,/g, "")) * (usd[2] ? 1000 : 1);
    if (n > 0) return Math.round((n * 280) / 100000);
  }
  const crore = q.match(/([\d.]+)\s*(crore|cr)\b/);
  if (crore) return Number(crore[1]) * 100;
  const lakh = q.match(/([\d.]+)\s*(lakh|lac)\b/);
  if (lakh) return Number(lakh[1]);
  return null;
}

export function answerQuestion(raw: string, sectors: Sector[]): string {
  const q = raw.toLowerCase().trim();
  if (!q) return "Ask me a DHA Gujranwala sector price, tell me your budget, or ask about buying from abroad.";

  if (/^(hi|hello|salam|assalam|hey|aoa)\b/.test(q)) {
    return `Assalam o Alaikum! I'm the DHA Watch assistant. I know DHA Gujranwala sector prices in PKR and approximate USD, the main DHA cities, and our overseas buyer guides. What are you looking for — a plot to live on, or an investment?`;
  }

  if (q.includes("instagram") || q.includes("contact") || q.includes("whatsapp") || q.includes("phone") || q.includes("talk to zaak") || q.includes("agent")) {
    return `You can reach Zaak on Instagram ${brand.instagramHandle}: ${brand.instagramUrl}\nSend your budget, city and size in the DM and he will reply with real options. Agencies: DM "AGENT" for the WhatsApp AI agent offer.`;
  }

  // Guides
  if (q.includes("file") && (q.includes("plot") || q.includes("difference") || q.includes("vs"))) {
    return `Simple answer: a plot is located land with a number and street — you can stand on it. A file is a promise that a ballot will allot you a plot later; you don't know the exact location yet, so it is cheaper and riskier.\nFull guide: /guides/file-vs-plot${HANDOVER}`;
  }
  if (q.includes("power of attorney") || q.includes("poa")) {
    return `A Power of Attorney lets a trusted person complete the DHA transfer for you while you stay abroad. Keep it specific to the one plot, get it attested via the Pakistan embassy/consulate process in your country, and revoke it when done.\nFull guide: /guides/power-of-attorney${HANDOVER}`;
  }
  if (q.includes("possession") || q.includes("development charge")) {
    return `Possession means DHA has developed the sector and handed the plot over so you can build. Development charges are DHA's infrastructure cost — always ask for the total payable including dues, because unpaid charges become the buyer's bill.\nFull guide: /guides/possession-and-development-charges${HANDOVER}`;
  }
  if (q.includes("buy from abroad") || q.includes("buying from abroad") || q.includes("transfer") || q.includes("overseas")) {
    return `You can buy from abroad: agree the deal in writing, check the allotment letter and dues statement, pay through a traceable bank/remittance channel, and complete transfer at the DHA office — yourself or through a Power of Attorney.\nFull guide: /guides/buying-from-abroad${HANDOVER}`;
  }
  if (q.includes("guide")) {
    return `Our overseas guides:\n${guides.map((g) => `• ${g.title} — /guides/${g.slug}`).join("\n")}`;
  }

  // Other DHA cities — honest, no invented prices
  for (const c of cities) {
    if (c.slug === "gujranwala") continue;
    const key = c.name.replace("DHA ", "").toLowerCase();
    if (q.includes(key)) {
      return `${c.name}: ${c.summary}\nMain areas: ${c.areas.join(", ")}.\nWe don't publish guessed prices for ${c.name} — ask Zaak for the live rate. City page: /cities/${c.slug}${HANDOVER}`;
    }
  }

  const size = parseSize(q);
  const sector = parseSector(q, sectors);
  if (sector) return sectorAnswer(sector, size);

  if (q.includes("cheapest") || q.includes("lowest") || q.includes("entry")) {
    const all = sectors.flatMap((s) =>
      s.prices.filter((p) => !size || p.size === size).map((p) => ({ s: s.sector, ...p }))
    );
    all.sort((a, b) => a.minLakh - b.minLakh);
    const top = all.slice(0, 4);
    return `Cheapest starting ranges in DHA Gujranwala${size ? ` for ${size}` : ""}:\n${top
      .map((r) => `• ${r.s} ${r.size}: ${formatPkrRange(r.minLakh, r.maxLakh)} (≈ ${formatUsd(r.minLakh)}–${formatUsd(r.maxLakh)})`)
      .join("\n")}\nIndicative ranges; USD approximate.${HANDOVER}`;
  }

  const budget = parseBudgetLakh(q);
  if (budget) {
    const fits = sectors
      .flatMap((s) => s.prices.map((p) => ({ s: s.sector, ...p })))
      .filter((r) => r.minLakh <= budget)
      .sort((a, b) => b.minLakh - a.minLakh)
      .slice(0, 5);
    if (!fits.length) {
      return `A budget of about PKR ${budget} lakh is below our listed Gujranwala ranges (they start around PKR 23 lakh for 5 Marla in Sector K). Files in developing sectors can be lower, but they carry ballot risk — read /guides/file-vs-plot first.${HANDOVER}`;
    }
    return `With about PKR ${budget} lakh (≈ ${formatUsd(budget)}), these DHA Gujranwala ranges fit:\n${fits
      .map((r) => `• ${r.s} ${r.size}: ${formatPkrRange(r.minLakh, r.maxLakh)}`)
      .join("\n")}\nExact price depends on block and position.${HANDOVER}`;
  }

  if (size) {
    const rows = sectors
      .flatMap((s) => s.prices.filter((p) => p.size === size).map((p) => ({ s: s.sector, ...p })))
      .sort((a, b) => a.minLakh - b.minLakh);
    if (rows.length) {
      return `${size} ranges across DHA Gujranwala:\n${rows
        .map((r) => `• ${r.s}: ${formatPkrRange(r.minLakh, r.maxLakh)} (≈ ${formatUsd(r.minLakh)}–${formatUsd(r.maxLakh)})`)
        .join("\n")}${HANDOVER}`;
    }
  }

  if (q.includes("map") || q.includes("where")) {
    return `Explore the interactive DHA Gujranwala map with every sector marker on /cities/gujranwala — tap a marker for prices. Other DHA cities have location maps on their city pages: /cities`;
  }

  if (q.includes("price") || q.includes("rate") || q.includes("cost")) {
    return `I publish full sector ranges for DHA Gujranwala — ask like "5 Marla in Sector A" or tell me your budget. For Lahore, Islamabad, Karachi and other DHAs I give city guidance and Zaak confirms live rates, because guessed prices help nobody.${HANDOVER}`;
  }

  return `I can help with DHA Gujranwala sector prices (try "10 Marla in Sector B"), budget options, DHA city information, and our overseas guides. For anything else, Zaak replies personally on Instagram ${brand.instagramHandle}: ${brand.instagramUrl}`;
}
