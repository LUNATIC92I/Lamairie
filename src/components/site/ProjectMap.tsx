"use client";

import { useEffect, useRef } from "react";
import "leaflet/dist/leaflet.css";

export type MapProject = {
  slug: string; title: string; status: string; statusLabel: string; color: string; category: string;
  latitude: number; longitude: number; location: string; progress: number;
};

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

/** Carte OpenStreetMap des projets municipaux (Leaflet, chargée côté client uniquement). */
export function ProjectMap({ projects, center = [12.11, 15.05], zoom = 12, height = 560 }: { projects: MapProject[]; center?: [number, number]; zoom?: number; height?: number }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let map: import("leaflet").Map | undefined;
    let cancelled = false;
    (async () => {
      const L = (await import("leaflet")).default;
      if (cancelled || !ref.current) return;
      map = L.map(ref.current, { scrollWheelZoom: false, zoomControl: true, attributionControl: true }).setView(center, zoom);
      L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        maxZoom: 18,
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">contributeurs OpenStreetMap</a>',
      }).addTo(map);

      const bounds: [number, number][] = [];
      projects.forEach((p) => {
        const icon = L.divIcon({
          className: "",
          html: `<span style="display:flex;align-items:center;justify-content:center;width:34px;height:34px;border-radius:50% 50% 50% 0;transform:rotate(-45deg);background:${p.color};border:3px solid #fff;box-shadow:0 6px 16px -4px rgba(10,29,51,.55)"><span style="width:10px;height:10px;border-radius:50%;background:#fff;transform:rotate(45deg)"></span></span>`,
          iconSize: [34, 34],
          iconAnchor: [17, 34],
          popupAnchor: [0, -30],
        });
        L.marker([p.latitude, p.longitude], { icon, title: p.title, alt: p.title, keyboard: true })
          .addTo(map!)
          .bindPopup(
            `<div style="min-width:220px;font-family:inherit">
              <p style="margin:0;font-size:11px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:${p.color}">${esc(p.statusLabel)}${p.slug ? ` · ${p.progress} %` : ""}</p>
              <p style="margin:6px 0 4px;font-size:15px;font-weight:700;color:#12345A;line-height:1.3">${esc(p.title)}</p>
              <p style="margin:0 0 10px;font-size:12px;color:#4E5B6C">${esc(p.location)}</p>
              ${p.slug ? `<a href="/projets/${encodeURIComponent(p.slug)}" style="font-size:13px;font-weight:700;color:#12345A;text-decoration:underline;text-decoration-color:#D6A642;text-underline-offset:3px">Voir la fiche projet →</a>` : ""}
            </div>`,
          );
        bounds.push([p.latitude, p.longitude]);
      });
      if (bounds.length > 1) map.fitBounds(bounds, { padding: [50, 50], maxZoom: 14 });
      map.on("focus", () => map?.scrollWheelZoom.enable());
      map.on("blur", () => map?.scrollWheelZoom.disable());
    })();
    return () => {
      cancelled = true;
      map?.remove();
    };
  }, [projects, center, zoom]);

  return <div ref={ref} style={{ height }} className="z-0 w-full overflow-hidden rounded-3xl" role="region" aria-label="Carte interactive des projets municipaux" />;
}
