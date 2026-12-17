"use client";

import { useEffect, useRef } from "react";
import "leaflet/dist/leaflet.css";
import { formatPkrRange, formatUsd, type Sector } from "@/data/site";

/**
 * Interactive Leaflet maps (same approach as Zaak's Kasana site).
 * OpenStreetMap streets + Esri satellite. Sector markers are APPROXIMATE
 * positions — confirm the exact plot location before visiting.
 */

function baseLayers(L: typeof import("leaflet")) {
  const streets = L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
    maxZoom: 19,
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
  });
  const satellite = L.tileLayer(
    "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}",
    { maxZoom: 19, attribution: "Esri, Maxar, Earthstar Geographics" }
  );
  return { streets, satellite };
}

function pinIcon(L: typeof import("leaflet"), short: string, dark = false) {
  const bg = dark ? "#07182b" : "#c99a1d";
  const fg = dark ? "#e8c766" : "#07182b";
  return L.divIcon({
    className: "",
    html: `<div style="display:flex;align-items:center;justify-content:center;min-width:30px;height:30px;padding:0 6px;border-radius:9999px;background:${bg};color:${fg};font-weight:800;font-size:12px;border:2px solid #fff;box-shadow:0 2px 8px rgba(0,0,0,.35);white-space:nowrap">${short}</div>`,
    iconSize: [30, 30],
    iconAnchor: [15, 15],
    popupAnchor: [0, -16],
  });
}

export function GujranwalaMap({ sectors }: { sectors: Sector[] }) {
  const mapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let map: import("leaflet").Map | null = null;
    let cancelled = false;
    (async () => {
      const L = await import("leaflet");
      if (cancelled || !mapRef.current) return;
      const { streets, satellite } = baseLayers(L);
      map = L.map(mapRef.current, {
        center: [32.2856, 74.1229],
        zoom: 14,
        layers: [streets],
        scrollWheelZoom: false,
      });
      L.control.scale().addTo(map);
      L.control.layers({ Streets: streets, Satellite: satellite }).addTo(map);

      L.marker([32.29, 74.13], { icon: pinIcon(L, "DHA", true) })
        .addTo(map)
        .bindPopup(
          `<div style="min-width:200px"><strong style="font-size:15px">DHA Office</strong><p style="margin:4px 0 0">DHA Gujranwala Head Office, Main Boulevard</p></div>`
        );

      for (const s of sectors) {
        const rows = s.prices
          .map(
            (p) =>
              `<p style="margin:4px 0 0">${p.size}: <strong>${formatPkrRange(p.minLakh, p.maxLakh)}</strong> <span style="color:#525252">(≈ ${formatUsd(p.minLakh)}–${formatUsd(p.maxLakh)})</span></p>`
          )
          .join("");
        L.marker([s.lat, s.lon], { icon: pinIcon(L, s.short) })
          .addTo(map)
          .bindPopup(
            `<div style="min-width:210px;max-width:270px"><strong style="font-size:15px">${s.sector}</strong>${rows}<p style="margin:6px 0 0;color:#525252">${s.note}</p><p style="margin:6px 0 0;font-size:12px;color:#737373">Indicative ranges. USD approximate. Confirm the live rate before paying.</p></div>`
          );
      }
    })();
    return () => {
      cancelled = true;
      if (map) map.remove();
    };
  }, [sectors]);

  return (
    <div>
      <div
        ref={mapRef}
        className="h-[380px] w-full overflow-hidden rounded-[24px] ring-1 ring-gold-500/40 md:h-[520px]"
        role="application"
        aria-label="Interactive map of DHA Gujranwala sectors"
      />
      <p className="mt-2 text-sm text-neutral-500">
        Tap a marker to see that sector&apos;s sizes and indicative prices in PKR and approximate
        USD. Sector markers are approximate — confirm the exact plot location before visiting.
        Streets © OpenStreetMap contributors; satellite by Esri.
      </p>
    </div>
  );
}

export function CityMap({
  name,
  lat,
  lon,
  zoom,
}: {
  name: string;
  lat: number;
  lon: number;
  zoom: number;
}) {
  const mapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let map: import("leaflet").Map | null = null;
    let cancelled = false;
    (async () => {
      const L = await import("leaflet");
      if (cancelled || !mapRef.current) return;
      const { streets, satellite } = baseLayers(L);
      map = L.map(mapRef.current, {
        center: [lat, lon],
        zoom,
        layers: [streets],
        scrollWheelZoom: false,
      });
      L.control.scale().addTo(map);
      L.control.layers({ Streets: streets, Satellite: satellite }).addTo(map);
      L.marker([lat, lon], { icon: pinIcon(L, "DHA", true) })
        .addTo(map)
        .bindPopup(
          `<div style="min-width:200px"><strong style="font-size:15px">${name}</strong><p style="margin:4px 0 0">Approximate centre. Ask Zaak for live rates and sector guidance.</p></div>`
        )
        .openPopup();
    })();
    return () => {
      cancelled = true;
      if (map) map.remove();
    };
  }, [name, lat, lon, zoom]);

  return (
    <div>
      <div
        ref={mapRef}
        className="h-[340px] w-full overflow-hidden rounded-[24px] ring-1 ring-gold-500/40 md:h-[460px]"
        role="application"
        aria-label={`Map of ${name}`}
      />
      <p className="mt-2 text-sm text-neutral-500">
        Approximate location of {name}. Streets © OpenStreetMap contributors; satellite by Esri.
      </p>
    </div>
  );
}

/** Lightweight per-sector OSM embed (lazy iframe, like Kasana). */
export function SectorMap({ sector, lat, lon }: { sector: string; lat: number; lon: number }) {
  const dLat = 0.006;
  const dLon = 0.009;
  const bbox = `${lon - dLon},${lat - dLat},${lon + dLon},${lat + dLat}`;
  const embed = `https://www.openstreetmap.org/export/embed.html?bbox=${bbox}&layer=mapnik&marker=${lat},${lon}`;
  const openUrl = `https://www.google.com/maps/search/?api=1&query=${lat},${lon}`;
  return (
    <div>
      <div className="relative h-48 w-full overflow-hidden rounded-xl bg-cream ring-1 ring-gold-500/40 sm:h-56">
        <iframe
          src={embed}
          title={`Map of ${sector}, DHA Gujranwala (approximate location)`}
          className="absolute inset-0 h-full w-full border-0"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
        <span className="pointer-events-none absolute left-2 top-2 rounded-full bg-navy-900/85 px-2.5 py-1 text-[11px] font-bold text-gold-300">
          {sector}
        </span>
      </div>
      <p className="mt-1.5 flex items-center justify-between gap-2 text-[11px] text-neutral-500">
        <span>Approximate sector location</span>
        <a href={openUrl} target="_blank" rel="noreferrer" className="font-bold text-gold-700 underline underline-offset-2">
          Open in Maps
        </a>
      </p>
    </div>
  );
}
