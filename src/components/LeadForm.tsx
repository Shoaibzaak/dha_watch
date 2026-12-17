"use client";

import { useState } from "react";
import { brand, cities } from "@/data/site";

/**
 * Free consultation form. Submits to /api/lead, which forwards to
 * Zaak's EstateCRM dashboard. If that fails, the visitor gets a clear
 * fallback: message Zaak on Instagram instead (details shown to copy).
 */
export default function LeadForm({ defaultCity = "DHA Gujranwala" }: { defaultCity?: string }) {
  const [form, setForm] = useState({
    name: "",
    country: "",
    city: defaultCity,
    budget: "",
    contact: "",
    message: "",
  });
  const [state, setState] = useState<"idle" | "sending" | "sent" | "failed">("idle");

  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }));

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setState("sending");
    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = (await res.json().catch(() => null)) as { ok?: boolean } | null;
      setState(res.ok && data?.ok ? "sent" : "failed");
    } catch {
      setState("failed");
    }
  }

  const inputCls =
    "w-full rounded-xl border border-neutral-300 bg-white px-3.5 py-2.5 text-sm text-neutral-900 placeholder:text-neutral-400";

  if (state === "sent") {
    return (
      <div className="rounded-2xl bg-teal2-100 p-6 text-center ring-1 ring-teal2-500/40">
        <p className="text-lg font-extrabold text-navy-900">Request received. Thank you, {form.name.split(" ")[0]}.</p>
        <p className="mt-2 text-sm leading-relaxed text-neutral-700">
          Zaak will reply on the contact you gave. Want a faster answer? Message{" "}
          <a href={brand.instagramUrl} target="_blank" rel="noreferrer" className="font-bold text-teal2-700 underline">
            {brand.instagramHandle}
          </a>{" "}
          on Instagram and mention DHA Watch.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="rounded-2xl bg-white p-5 shadow-card ring-1 ring-navy-900/10 sm:p-6">
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block text-sm font-semibold text-navy-900">
          Your name *
          <input required value={form.name} onChange={set("name")} placeholder="e.g. Ahmed Khan" className={`${inputCls} mt-1.5 font-normal`} />
        </label>
        <label className="block text-sm font-semibold text-navy-900">
          Country you live in
          <input value={form.country} onChange={set("country")} placeholder="e.g. United Kingdom" className={`${inputCls} mt-1.5 font-normal`} />
        </label>
        <label className="block text-sm font-semibold text-navy-900">
          DHA city of interest *
          <select value={form.city} onChange={set("city")} className={`${inputCls} mt-1.5 font-normal`}>
            {cities.map((c) => (
              <option key={c.slug} value={c.name}>
                {c.name}
              </option>
            ))}
            <option value="Not sure yet">Not sure yet — guide me</option>
          </select>
        </label>
        <label className="block text-sm font-semibold text-navy-900">
          Budget
          <input value={form.budget} onChange={set("budget")} placeholder="e.g. PKR 60 lakh / USD 25k" className={`${inputCls} mt-1.5 font-normal`} />
        </label>
        <label className="block text-sm font-semibold text-navy-900 sm:col-span-2">
          WhatsApp number or email *
          <input required value={form.contact} onChange={set("contact")} placeholder="With country code, e.g. +44 ..." className={`${inputCls} mt-1.5 font-normal`} />
        </label>
        <label className="block text-sm font-semibold text-navy-900 sm:col-span-2">
          Anything else?
          <textarea value={form.message} onChange={set("message")} rows={3} placeholder="Size, sector, timeline, questions..." className={`${inputCls} mt-1.5 font-normal`} />
        </label>
      </div>
      <button
        type="submit"
        disabled={state === "sending"}
        className="mt-5 w-full rounded-full bg-gold-500 px-6 py-3 font-extrabold text-navy-950 transition hover:bg-gold-400 disabled:opacity-60 sm:w-auto"
      >
        {state === "sending" ? "Sending..." : "Request free consultation"}
      </button>
      {state === "failed" ? (
        <div className="mt-4 rounded-xl bg-red-50 p-4 text-sm leading-relaxed text-red-900 ring-1 ring-red-200">
          <p className="font-bold">Sorry — the form could not send just now.</p>
          <p className="mt-1">
            Please message Zaak directly on Instagram{" "}
            <a href={brand.instagramUrl} target="_blank" rel="noreferrer" className="font-bold underline">
              {brand.instagramHandle}
            </a>{" "}
            and paste these details: {form.name}, {form.country || "—"}, interested in {form.city},
            budget {form.budget || "—"}, contact {form.contact}.
          </p>
        </div>
      ) : (
        <p className="mt-3 text-xs leading-relaxed text-neutral-500">
          Your details go to Zaak for this consultation only. No spam, no selling your data.
        </p>
      )}
    </form>
  );
}
