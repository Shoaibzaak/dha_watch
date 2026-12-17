import { NextResponse } from "next/server";

/**
 * Consultation lead intake.
 * Forwards server-side to Zaak's EstateCRM dashboard
 * (POST https://real-estate-dashboard-general.vercel.app/api/leads) —
 * server-to-server avoids browser CORS limits on that endpoint.
 * Nothing is stored on DHA Watch itself.
 */
export const dynamic = "force-dynamic";

const ESTATE_CRM_LEADS = "https://real-estate-dashboard-general.vercel.app/api/leads";

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ ok: false, error: "invalid JSON" }, { status: 400 });
  }

  const str = (v: unknown) => (typeof v === "string" ? v.trim().slice(0, 500) : "");
  const name = str(body.name);
  const country = str(body.country);
  const city = str(body.city);
  const budget = str(body.budget);
  const contact = str(body.contact);
  const message = str(body.message);

  if (!name || !contact || !city) {
    return NextResponse.json(
      { ok: false, error: "name, contact and city of interest are required" },
      { status: 400 }
    );
  }

  const payload = {
    name,
    phone: contact,
    area: city,
    budget,
    notes: [
      "DHA Watch consultation request",
      country ? `Country: ${country}` : "",
      message ? `Message: ${message}` : "",
    ]
      .filter(Boolean)
      .join("\n"),
    status: "New",
  };

  try {
    const res = await fetch(ESTATE_CRM_LEADS, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(12000),
    });
    const data = (await res.json().catch(() => null)) as { ok?: boolean; stored?: boolean } | null;
    if (res.ok && data?.ok) {
      return NextResponse.json({ ok: true, stored: Boolean(data.stored) });
    }
    return NextResponse.json(
      { ok: false, error: `EstateCRM responded ${res.status}` },
      { status: 502 }
    );
  } catch {
    return NextResponse.json({ ok: false, error: "EstateCRM unreachable" }, { status: 502 });
  }
}
