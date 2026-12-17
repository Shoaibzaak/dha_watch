import Link from "next/link";
import { brand } from "@/data/site";

/** Text-based wordmark — no binary logo, so a GitHub clone builds clean. */
export function Logo({ dark = false }: { dark?: boolean }) {
  return (
    <span className="inline-flex items-center gap-2.5">
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-teal2-600 to-navy-800 font-black text-gold-300 ring-1 ring-gold-500/60">
        DW
      </span>
      <span className="leading-tight">
        <span className={`block text-lg font-extrabold tracking-wide ${dark ? "text-navy-900" : "text-white"}`}>
          DHA <span className="text-gold-400">WATCH</span>
        </span>
        <span className={`block text-[10px] font-semibold tracking-[0.22em] ${dark ? "text-neutral-500" : "text-teal2-100/80"}`}>
          MAPS · PRICES · GUIDES
        </span>
      </span>
    </span>
  );
}

const NAV = [
  ["Cities", "/cities"],
  ["Gujranwala", "/cities/gujranwala"],
  ["Plots", "/plots"],
  ["Guides", "/guides"],
  ["For Agencies", "/#agencies"],
  ["Contact", "/contact"],
] as const;

export function Header() {
  return (
    <header className="sticky top-0 z-40 bg-navy-900 text-white shadow-lg">
      <div className="bg-gold-500 px-3 py-1.5 text-center text-xs font-semibold text-navy-950 sm:text-sm">
        DHA maps, sector prices in PKR + USD, and honest guides for overseas buyers
      </div>
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3">
        <Link href="/" aria-label="DHA Watch home">
          <Logo />
        </Link>
        <nav className="hidden items-center gap-6 text-sm font-medium lg:flex">
          {NAV.map(([label, href]) => (
            <Link key={href} href={href} className="transition hover:text-gold-300">
              {label}
            </Link>
          ))}
          <a
            href={brand.instagramUrl}
            target="_blank"
            rel="noreferrer"
            className="rounded-full bg-gold-500 px-4 py-2 font-bold text-navy-950 transition hover:bg-gold-400"
          >
            Talk to Zaak
          </a>
        </nav>
        <a
          href={brand.instagramUrl}
          target="_blank"
          rel="noreferrer"
          className="rounded-full bg-gold-500 px-4 py-2 text-sm font-bold text-navy-950 lg:hidden"
        >
          Talk to Zaak
        </a>
      </div>
      <nav className="flex justify-between gap-1 overflow-x-auto whitespace-nowrap border-t border-white/10 px-3 py-2 text-[12px] font-medium lg:hidden">
        {NAV.map(([label, href]) => (
          <Link key={href} href={href} className="px-1 hover:text-gold-300">
            {label}
          </Link>
        ))}
      </nav>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="bg-navy-950 text-neutral-300">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:grid-cols-3">
        <div>
          <Logo />
          <p className="mt-4 text-sm leading-relaxed">
            {brand.tagline}. Maps, sector prices and plain-English guides — built for
            Pakistanis buying from abroad. {brand.byline}.
          </p>
          <a
            href={brand.instagramUrl}
            target="_blank"
            rel="noreferrer"
            className="mt-4 inline-block rounded-full bg-gold-500 px-4 py-2 text-sm font-bold text-navy-950 hover:bg-gold-400"
          >
            Instagram {brand.instagramHandle}
          </a>
        </div>
        <div>
          <h3 className="mb-3 font-bold tracking-wide text-white">Explore</h3>
          <ul className="space-y-2 text-sm">
            <li><Link href="/cities" className="hover:text-gold-300">All DHA cities</Link></li>
            <li><Link href="/cities/gujranwala" className="hover:text-gold-300">DHA Gujranwala sectors &amp; prices</Link></li>
            <li><Link href="/plots" className="hover:text-gold-300">Sample plots table</Link></li>
            <li><Link href="/guides" className="hover:text-gold-300">Overseas buyer guides</Link></li>
            <li><Link href="/contact" className="hover:text-gold-300">Book a consultation</Link></li>
          </ul>
        </div>
        <div>
          <h3 className="mb-3 font-bold tracking-wide text-white">Honest notes</h3>
          <ul className="space-y-2 text-sm leading-relaxed">
            <li>Gujranwala prices are indicative sector ranges — confirm the live rate before paying anything.</li>
            <li>USD figures are approximate (1 USD ≈ 280 PKR).</li>
            <li>Other cities show general information only. Ask for live rates.</li>
            <li>Guides are general information, not legal or financial advice.</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10 px-4 py-4 text-center text-xs text-neutral-400">
        DHA Watch is an independent information portal. It is not affiliated with DHA or any
        Defence Housing Authority. Map data © OpenStreetMap contributors.
      </div>
    </footer>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  sub,
}: {
  eyebrow: string;
  title: string;
  sub?: string;
}) {
  return (
    <div className="mb-6">
      <p className="text-xs font-bold uppercase tracking-[0.25em] text-teal2-600">{eyebrow}</p>
      <h2 className="mt-1 text-2xl font-extrabold text-navy-900 sm:text-3xl">{title}</h2>
      {sub ? <p className="mt-2 max-w-3xl text-sm leading-relaxed text-neutral-600 sm:text-base">{sub}</p> : null}
    </div>
  );
}
