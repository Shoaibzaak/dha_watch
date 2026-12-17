import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { brand, guideBySlug, guides } from "@/data/site";

export function generateStaticParams() {
  return guides.map((g) => ({ slug: g.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const guide = guideBySlug(params.slug);
  if (!guide) return {};
  return {
    title: `${guide.title} | DHA Watch Guides`,
    description: guide.short,
  };
}

export default function GuidePage({ params }: { params: { slug: string } }) {
  const guide = guideBySlug(params.slug);
  if (!guide) notFound();
  const others = guides.filter((g) => g.slug !== guide.slug);

  return (
    <article className="mx-auto max-w-3xl px-4 py-12">
      <p className="text-xs font-bold uppercase tracking-[0.25em] text-teal2-600">
        Overseas guide · {guide.minutes} min read
      </p>
      <h1 className="mt-2 text-3xl font-extrabold leading-tight text-navy-900 sm:text-4xl">{guide.title}</h1>
      <p className="mt-3 text-lg leading-relaxed text-neutral-600">{guide.short}</p>

      {guide.sections.map((s) => (
        <section key={s.heading} className="mt-8">
          <h2 className="text-xl font-extrabold text-navy-900">{s.heading}</h2>
          {s.body.map((p, i) => (
            <p key={i} className="mt-3 leading-relaxed text-neutral-700">
              {p}
            </p>
          ))}
        </section>
      ))}

      <div className="mt-10 rounded-2xl bg-navy-900 p-6 text-white">
        <h2 className="text-lg font-extrabold text-gold-300">Still unsure about your case?</h2>
        <p className="mt-2 text-sm leading-relaxed text-teal2-100">
          Every plot and every family situation is a little different. Message Zaak on Instagram
          with your city, budget and question — you will get a straight answer in simple words.
        </p>
        <a
          href={brand.instagramUrl}
          target="_blank"
          rel="noreferrer"
          className="mt-4 inline-block rounded-full bg-gold-500 px-5 py-2.5 font-extrabold text-navy-950 hover:bg-gold-400"
        >
          DM Zaak {brand.instagramHandle}
        </a>
      </div>

      <p className="mt-6 text-xs leading-relaxed text-neutral-500">
        Disclaimer: this guide is general information for overseas buyers, not legal, tax or
        financial advice. DHA rules, fees and attestation processes change — confirm the current
        position with the relevant DHA office, your Pakistan embassy/consulate, and a qualified
        lawyer before paying or signing anything.
      </p>

      <nav className="mt-10 border-t border-navy-900/10 pt-6">
        <h2 className="font-extrabold text-navy-900">More guides</h2>
        <ul className="mt-3 space-y-2">
          {others.map((g) => (
            <li key={g.slug}>
              <Link href={`/guides/${g.slug}`} className="font-semibold text-teal2-700 underline underline-offset-2">
                {g.title}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </article>
  );
}
