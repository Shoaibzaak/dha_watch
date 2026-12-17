/**
 * DHA Watch — original portal data.
 * Brand, copy and presentation are original to DHA Watch (by Zaak,
 * Teach with Zaak). DHA Gujranwala sector ranges are Zaak's own shared
 * pricing data (same ranges his Capital / BAAB / Kasana sites publish,
 * refreshed from the shared pricing sheet — see src/lib/prices.ts).
 * Other DHA cities carry general information only: no invented prices.
 */

export const brand = {
  name: "DHA Watch",
  tagline: "DHA Pakistan, explained for overseas buyers",
  instagramHandle: "@tech_with_zaak",
  instagramUrl: "https://www.instagram.com/tech_with_zaak",
  byline: "By Zaak · Teach with Zaak",
};

/** Single editable exchange-rate constant. USD figures are approximate. */
export const PKR_PER_USD = 280;

export const lakhToUsd = (lakh: number) => (lakh * 100000) / PKR_PER_USD;

export function formatUsd(lakh: number): string {
  const usd = lakhToUsd(lakh);
  if (usd >= 100000) return `$${(usd / 1000).toFixed(0)}k`;
  if (usd >= 10000) return `$${(usd / 1000).toFixed(1).replace(/\.0$/, "")}k`;
  return `$${Math.round(usd).toLocaleString("en-US")}`;
}

export function formatPkrRange(minLakh: number, maxLakh: number): string {
  const cr = (n: number) => (n / 100).toFixed(2).replace(/\.00$/, "").replace(/(\.\d)0$/, "$1");
  if (minLakh === maxLakh)
    return minLakh >= 100 ? `PKR ${cr(minLakh)} Cr` : `PKR ${minLakh} L`;
  if (maxLakh < 100) return `PKR ${minLakh}–${maxLakh} L`;
  if (minLakh >= 100) return `PKR ${cr(minLakh)}–${cr(maxLakh)} Cr`;
  return `PKR ${minLakh} L–${cr(maxLakh)} Cr`;
}

export const formatPkr = (lakh: number) => formatPkrRange(lakh, lakh);

/* ------------------------------------------------------------------ */
/* DHA Gujranwala — full sector data (Zaak's shared pricing ranges)    */
/* ------------------------------------------------------------------ */

export interface PriceRow {
  size: string;
  minLakh: number;
  maxLakh: number;
}

export interface Sector {
  sector: string;
  short: string;
  note: string;
  lat: number;
  lon: number;
  prices: PriceRow[];
}

export const GUJRANWALA_CENTRE = { lat: 32.2856, lon: 74.1229 };

export const gujranwalaSectors: Sector[] = [
  { sector: "Sector A", short: "A", note: "GT Road side, near the Northern Entrance and Rachna Villas.", lat: 32.2945, lon: 74.135, prices: [{ size: "5 Marla", minLakh: 45, maxLakh: 55 }, { size: "10 Marla", minLakh: 75, maxLakh: 95 }] },
  { sector: "Sector B", short: "B", note: "GT Road side, near the Southern Entrance.", lat: 32.2745, lon: 74.145, prices: [{ size: "5 Marla", minLakh: 40, maxLakh: 45 }, { size: "10 Marla", minLakh: 70, maxLakh: 85 }, { size: "1 Kanal", minLakh: 105, maxLakh: 125 }] },
  { sector: "Sector C", short: "C", note: "Residential sector on the DHA master plan.", lat: 32.294, lon: 74.12, prices: [{ size: "5 Marla", minLakh: 32, maxLakh: 55 }, { size: "10 Marla", minLakh: 95, maxLakh: 105 }] },
  { sector: "Sector D", short: "D", note: "Larger residential plots.", lat: 32.286, lon: 74.128, prices: [{ size: "1 Kanal", minLakh: 125, maxLakh: 135 }, { size: "2 Kanal", minLakh: 250, maxLakh: 300 }] },
  { sector: "Sector E", short: "E", note: "Good entry options in 5 and 10 Marla.", lat: 32.282, lon: 74.138, prices: [{ size: "5 Marla", minLakh: 30, maxLakh: 35 }, { size: "10 Marla", minLakh: 65, maxLakh: 75 }, { size: "1 Kanal", minLakh: 105, maxLakh: 125 }] },
  { sector: "Sector G", short: "G", note: "Residential sector on the DHA master plan.", lat: 32.293, lon: 74.108, prices: [{ size: "10 Marla", minLakh: 85, maxLakh: 125 }, { size: "1 Kanal", minLakh: 105, maxLakh: 135 }] },
  { sector: "Sector J", short: "J", note: "Wide choice of sizes.", lat: 32.284, lon: 74.148, prices: [{ size: "10 Marla", minLakh: 75, maxLakh: 95 }, { size: "1 Kanal", minLakh: 120, maxLakh: 135 }, { size: "2 Kanal", minLakh: 150, maxLakh: 300 }] },
  { sector: "Sector K", short: "K", note: "Cheapest entry for a located plot.", lat: 32.293, lon: 74.095, prices: [{ size: "5 Marla", minLakh: 23, maxLakh: 35 }, { size: "8 Marla", minLakh: 46, maxLakh: 55 }] },
  { sector: "Sector L", short: "L", note: "Residential sector on the DHA master plan.", lat: 32.284, lon: 74.098, prices: [{ size: "10 Marla", minLakh: 65, maxLakh: 75 }, { size: "1 Kanal", minLakh: 95, maxLakh: 225 }] },
  { sector: "Sector M", short: "M", note: "Kanal plots at softer rates.", lat: 32.273, lon: 74.13, prices: [{ size: "1 Kanal", minLakh: 72, maxLakh: 85 }, { size: "2 Kanal", minLakh: 175, maxLakh: 225 }] },
  { sector: "Sector Q", short: "Q", note: "Rates vary a lot by block and position.", lat: 32.273, lon: 74.1, prices: [{ size: "10 Marla", minLakh: 35, maxLakh: 90 }, { size: "1 Kanal", minLakh: 50, maxLakh: 55 }] },
  { sector: "Executive Block", short: "EX", note: "Premium block on the GT Road side.", lat: 32.283, lon: 74.133, prices: [{ size: "1 Kanal", minLakh: 250, maxLakh: 300 }, { size: "2 Kanal", minLakh: 400, maxLakh: 450 }] },
  { sector: "Commercial Zone 1", short: "CZ1", note: "Commercial, near Sector A and the Northern Entrance.", lat: 32.292, lon: 74.14, prices: [{ size: "4 Marla", minLakh: 225, maxLakh: 235 }] },
  { sector: "Commercial Zone 2 North", short: "CZ2N", note: "Commercial on the Main Boulevard side.", lat: 32.281, lon: 74.1445, prices: [{ size: "4 Marla", minLakh: 225, maxLakh: 300 }] },
  { sector: "Commercial Zone 2 South", short: "CZ2S", note: "Commercial on the Main Boulevard side.", lat: 32.276, lon: 74.1425, prices: [{ size: "4 Marla", minLakh: 225, maxLakh: 350 }] },
  { sector: "Commercial Zone 3", short: "CZ3", note: "Commercial zone plots.", lat: 32.2815, lon: 74.13, prices: [{ size: "4 Marla", minLakh: 235, maxLakh: 350 }] },
];

/* ------------------------------------------------------------------ */
/* DHA cities                                                          */
/* ------------------------------------------------------------------ */

export interface DhaCity {
  slug: string;
  name: string;
  province: string;
  lat: number;
  lon: number;
  zoom: number;
  fullData: boolean;
  summary: string;
  areas: string[];
  goodFor: string;
  watchOut: string;
}

export const cities: DhaCity[] = [
  {
    slug: "gujranwala",
    name: "DHA Gujranwala",
    province: "Punjab",
    lat: GUJRANWALA_CENTRE.lat,
    lon: GUJRANWALA_CENTRE.lon,
    zoom: 14,
    fullData: true,
    summary:
      "A master-planned DHA on Main GT Road, Gujranwala. This is the city DHA Watch covers in full: every sector on the map, sector price ranges in PKR and approximate USD, and sample plots. If you are buying from abroad and want clear numbers before you talk to anyone, start here.",
    areas: gujranwalaSectors.map((s) => s.sector),
    goodFor: "Overseas buyers who want located plots at softer prices than Lahore or Islamabad, with GT Road access.",
    watchOut: "Rates move by block and position. Always confirm possession status and development charges for the exact plot.",
  },
  {
    slug: "lahore",
    name: "DHA Lahore",
    province: "Punjab",
    lat: 31.4697,
    lon: 74.4126,
    zoom: 12,
    fullData: false,
    summary:
      "The oldest and largest DHA, spread across many phases in south-east Lahore. Older phases are fully built up with houses, schools and markets; newer phases are where files and fresh plots usually trade. Prices differ a lot from phase to phase, so ask for the live rate for the exact phase and block.",
    areas: ["Phase 1–5 (built up)", "Phase 6", "Phase 7", "Phase 8", "Phase 9 (Prism)", "Phase 10", "Phase 11 (Rahbar)", "Phase 12 (EME)", "Phase 13"],
    goodFor: "Families who want a ready neighbourhood, and investors who follow file/plot movement in newer phases.",
    watchOut: "Same size, very different price by phase and block. Never compare a Phase 9 file with a Phase 5 plot directly.",
  },
  {
    slug: "islamabad",
    name: "DHA Islamabad",
    province: "Islamabad Capital Territory",
    lat: 33.5269,
    lon: 73.1561,
    zoom: 12,
    fullData: false,
    summary:
      "DHA Islamabad sits on the Islamabad–Rawalpindi side, along the expressway corridor. Phase 2 is the established, lived-in part; later phases and DHA Valley are longer-term stories. Overseas buyers like it for the capital-city location, but phase and possession status matter more than the DHA name alone.",
    areas: ["Phase 1", "Phase 2 (established)", "Phase 3", "Phase 4", "Phase 5", "Phase 6", "DHA Valley"],
    goodFor: "Buyers who want Islamabad-side property and can hold for the long term.",
    watchOut: "Check whether the plot is possession-ready or still a file, and which phase the file will be balloted in.",
  },
  {
    slug: "karachi",
    name: "DHA Karachi",
    province: "Sindh",
    lat: 24.8138,
    lon: 67.0647,
    zoom: 13,
    fullData: false,
    summary:
      "The original DHA, in Clifton-side Karachi. Phases 1 to 8 are mostly built up, with houses, apartments and commercial streets. It is a mature, high-value market — most overseas enquiries here are about houses and apartments, not fresh plots.",
    areas: ["Phase 1", "Phase 2", "Phase 4", "Phase 5", "Phase 6", "Phase 7", "Phase 8", "DHA Creek / waterfront side"],
    goodFor: "Buyers who want a ready home or rental property in Karachi's most established DHA.",
    watchOut: "Lease, title and dues checks are essential on older properties. Use a trusted local lawyer for verification.",
  },
  {
    slug: "multan",
    name: "DHA Multan",
    province: "Punjab",
    lat: 30.2486,
    lon: 71.5166,
    zoom: 13,
    fullData: false,
    summary:
      "A newer DHA on the Multan side, planned with residential sectors, villas and commercial areas. Overseas buyers from south Punjab often look here for a plot back home. Sector-wise rates change as development moves, so ask for the live rate before deciding.",
    areas: ["Residential sectors", "Villas", "Commercial areas", "Rumanza / golf side"],
    goodFor: "South Punjab families abroad who want a DHA plot near home.",
    watchOut: "Confirm possession and development-charge status sector by sector — newer sectors can still be under development.",
  },
  {
    slug: "bahawalpur",
    name: "DHA Bahawalpur",
    province: "Punjab",
    lat: 29.3536,
    lon: 71.7208,
    zoom: 13,
    fullData: false,
    summary:
      "DHA Bahawalpur is a planned community near Bahawalpur city, with residential sectors and villas. It draws buyers from the Bahawalpur region working abroad. As a developing DHA, the right questions are possession, development charges and how built-up the sector already is.",
    areas: ["Residential sectors", "Villas", "Commercial areas"],
    goodFor: "Overseas buyers with roots in Bahawalpur who want a planned-community plot.",
    watchOut: "Ask how many houses are already built in the sector you are offered — that tells you how real the timeline is.",
  },
  {
    slug: "peshawar",
    name: "DHA Peshawar",
    province: "Khyber Pakhtunkhwa",
    lat: 34.0151,
    lon: 71.4478,
    zoom: 13,
    fullData: false,
    summary:
      "DHA Peshawar is planned on the western side of Peshawar, near the Regi Lalma side. It is aimed at buyers from Khyber Pakhtunkhwa, many of them working abroad. Development is phased, so live sector information matters more than old brochures.",
    areas: ["Residential sectors", "Commercial areas"],
    goodFor: "KP families abroad who want a DHA address near Peshawar.",
    watchOut: "Confirm the current development and possession status directly before paying — phased projects move at their own pace.",
  },
  {
    slug: "quetta",
    name: "DHA Quetta",
    province: "Balochistan",
    lat: 30.1635,
    lon: 66.9477,
    zoom: 13,
    fullData: false,
    summary:
      "DHA Quetta is the Balochistan chapter, planned outside the crowded city core. For overseas buyers from Balochistan it is the local DHA option. Ask for the current sector status, possession timeline and live rates — we will not guess numbers we have not verified.",
    areas: ["Residential sectors", "Commercial areas"],
    goodFor: "Balochistan families abroad who want a planned plot near Quetta.",
    watchOut: "Verify sector development status and transfer process with the DHA office before committing.",
  },
  {
    slug: "dha-city-karachi",
    name: "DHA City Karachi",
    province: "Sindh",
    lat: 25.0522,
    lon: 67.3521,
    zoom: 12,
    fullData: false,
    summary:
      "DHA City Karachi is a large planned city on the M-9 motorway side, separate from DHA Karachi's Clifton phases. It has been sold in sectors over many years and suits very long-term holders. Distance from the main city is the key thing to understand before buying.",
    areas: ["Residential sectors", "Commercial areas", "Education / health zones (planned)"],
    goodFor: "Very long-term investors comfortable with a developing city far from central Karachi.",
    watchOut: "It is not DHA Karachi Phase 8. Check the exact sector, possession status and drive time before comparing prices.",
  },
];

export const cityBySlug = (slug: string) => cities.find((c) => c.slug === slug);

/* ------------------------------------------------------------------ */
/* Sample plots (clearly labelled sample — replace with real stock)    */
/* ------------------------------------------------------------------ */

export interface SamplePlot {
  sector: string;
  size: string;
  priceLakh: number;
  feature: string;
}

/** SAMPLE plots only — prices sit inside the sector ranges above. */
export const samplePlots: SamplePlot[] = [
  { sector: "Sector K", size: "5 Marla", priceLakh: 28, feature: "Lowest entry · located plot" },
  { sector: "Sector E", size: "5 Marla", priceLakh: 33, feature: "Corner option" },
  { sector: "Sector A", size: "5 Marla", priceLakh: 50, feature: "GT Road side · near park" },
  { sector: "Sector L", size: "10 Marla", priceLakh: 70, feature: "80 ft road facing" },
  { sector: "Sector B", size: "10 Marla", priceLakh: 78, feature: "Facing park · wide road" },
  { sector: "Sector M", size: "1 Kanal", priceLakh: 80, feature: "Value kanal option" },
  { sector: "Sector C", size: "10 Marla", priceLakh: 98, feature: "Near main boulevard" },
  { sector: "Sector J", size: "1 Kanal", priceLakh: 128, feature: "Facing park · prime location" },
  { sector: "Executive Block", size: "1 Kanal", priceLakh: 275, feature: "Premium block" },
];

/* ------------------------------------------------------------------ */
/* Overseas guides (original, simple English)                          */
/* ------------------------------------------------------------------ */

export interface Guide {
  slug: string;
  title: string;
  short: string;
  minutes: number;
  sections: { heading: string; body: string[] }[];
}

export const guides: Guide[] = [
  {
    slug: "file-vs-plot",
    title: "File vs Plot: what are you actually buying?",
    short: "A file is a promise of a future plot. A plot is a located piece of land. The price difference exists for a reason.",
    minutes: 4,
    sections: [
      {
        heading: "The simple difference",
        body: [
          "A plot has a number, a sector, a street and a location on the map. You can stand on it. Its price depends on that exact location — corner, park-facing, main road, or a quiet inner street.",
          "A file is a paper (now usually a digital record) that says: when DHA holds a ballot, you will be allotted a plot of this size in this phase or sector. Until the ballot, you do not know the exact location. A good location in the ballot can make the file worth much more; a poor location can make it worth less.",
        ],
      },
      {
        heading: "Why files are cheaper",
        body: [
          "You are taking two risks the plot buyer does not take: time risk (the ballot and development may take years) and location risk (you cannot choose your street). The market pays you for those risks with a lower price.",
          "Files also trade fast. That makes them popular with short-term investors — and risky for overseas buyers who cannot watch the market every day.",
        ],
      },
      {
        heading: "Questions to ask before buying a file",
        body: [
          "Which phase and category is the file? Is it an allocation file or an affidavit file? Are all instalments and development charges paid, or will you inherit dues? Has the ballot date been announced by DHA, or is the seller guessing?",
          "If a seller cannot answer these in writing, slow down. A located plot in a developed sector is usually the calmer choice for a family buying from abroad.",
        ],
      },
    ],
  },
  {
    slug: "buying-from-abroad",
    title: "Buying from abroad: how the transfer works",
    short: "You do not need to fly to Pakistan for every step — but the paperwork must be exact. Here is the usual flow.",
    minutes: 5,
    sections: [
      {
        heading: "Step 1 — Agree the deal in writing",
        body: [
          "Before any money moves, get the plot number, sector, size, total price, and who pays which charges (transfer fee, taxes, development-charge balance) in writing. A screenshot of a chat is better than nothing; a signed agreement is better still.",
          "Check the seller actually owns the plot. Ask for a copy of the allotment letter and the latest dues statement from DHA. Dues travel with the plot — if the seller has not paid them, you will.",
        ],
      },
      {
        heading: "Step 2 — Send money the traceable way",
        body: [
          "Use a bank transfer or a licensed remittance channel so you have a record. Keep the payment proof, the agreement and every receipt in one folder. Avoid cash handovers through third parties you do not know.",
        ],
      },
      {
        heading: "Step 3 — Transfer at the DHA office",
        body: [
          "Ownership changes at the DHA transfer office, not in a dealer's shop. Both sides (or their authorised representatives) complete the transfer forms, pay the transfer fee and applicable taxes, and DHA issues the new allotment letter in the buyer's name.",
          "If you cannot travel, a registered Power of Attorney lets a trusted person complete this for you — see our Power of Attorney guide. After transfer, confirm the new letter carries your correct name, CNIC/NICOP number and address, and ask DHA to update your contact details so future notices reach you abroad.",
        ],
      },
      {
        heading: "Step 4 — Keep watching your plot",
        body: [
          "Ownership is not the end. Development charges, possession notices and construction deadlines still arrive. Keep a local contact who can visit the plot, and check your DHA account/dues status at least once or twice a year.",
        ],
      },
    ],
  },
  {
    slug: "power-of-attorney",
    title: "Power of Attorney: buying without flying home",
    short: "A Power of Attorney lets a trusted person sign for you in Pakistan. Done right, it is normal and safe. Done loosely, it is a risk.",
    minutes: 4,
    sections: [
      {
        heading: "What it is",
        body: [
          "A Power of Attorney (POA) is a legal document where you (the principal) authorise another person (the attorney) to do specific things for you — for example, complete a plot transfer at DHA, pay dues, or collect documents.",
          "Overseas Pakistanis use POAs every day. The key word is specific: a good POA names the exact plot and the exact actions allowed. A general POA that allows selling everything you own is more power than a plot purchase needs.",
        ],
      },
      {
        heading: "How it is usually made abroad",
        body: [
          "You prepare the POA, sign it in front of the required witnesses/notary, and get it attested through the Pakistan embassy or consulate in your country of residence, following that mission's current process. The original then goes to Pakistan, where it is typically registered/verified before the DHA office accepts it.",
          "Rules and attestation steps change, and they differ by country. Confirm the current process with the embassy and with the DHA transfer office before you sign — a small wording mistake can mean starting again.",
        ],
      },
      {
        heading: "Protect yourself",
        body: [
          "Choose someone you trust completely, limit the POA to the one transaction, keep copies of everything, and revoke it in writing once the work is done if it is no longer needed. Never sign a blank or open-ended document, whoever asks.",
        ],
      },
    ],
  },
  {
    slug: "possession-and-development-charges",
    title: "Possession & development charges, explained",
    short: "The plot price is not the full price. Possession status and development charges decide what you really pay — and when you can build.",
    minutes: 4,
    sections: [
      {
        heading: "What possession means",
        body: [
          "Possession means DHA has developed the sector enough — roads, utilities, demarcation — and officially hands the plot over to you so you can build. A possession plot is ready. A non-possession plot is still waiting for development, however good the brochure looks.",
          "Possession plots cost more because the waiting and uncertainty are gone. When comparing two prices, first check whether both plots have the same possession status.",
        ],
      },
      {
        heading: "Development charges",
        body: [
          "Development charges are DHA's cost of building the sector's infrastructure, charged to plot owners, often in instalments. Sellers sometimes quote a price with development charges unpaid — the balance then becomes your bill after transfer.",
          "Always ask one question: 'What is the total payable, including all dues and development charges up to today?' Get the dues statement from DHA, not just the seller's word.",
        ],
      },
      {
        heading: "After possession: build deadlines",
        body: [
          "Many DHAs expect construction within a set period after possession, and can charge non-construction fees if you leave the plot empty. If you are buying from abroad with no plan to build soon, ask about these charges before you buy — they are part of the real holding cost.",
        ],
      },
    ],
  },
];

export const guideBySlug = (slug: string) => guides.find((g) => g.slug === slug);
