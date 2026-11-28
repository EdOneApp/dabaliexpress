"use client";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { motion } from "framer-motion";
import { Crosshair, Loader2, Navigation } from "lucide-react";
import { RESTAURANTS, distanceKm, mapsDirections, type Restaurant } from "@/lib/restaurants";
import { useCart } from "@/lib/cart";
import OpenBadge from "./OpenBadge";

type Found = { r: Restaurant; km: number };

/** Restaurant le plus proche via la géolocalisation du navigateur (rien n'est envoyé à un serveur). */
export default function Nearest({ dark = false }: { dark?: boolean }) {
  const [state, setState] = useState<"idle" | "loading" | "denied" | "done">("idle");
  const [found, setFound] = useState<Found[]>([]);
  const setRestaurant = useCart((s) => s.setRestaurant);

  function locate() {
    if (!navigator.geolocation) return setState("denied");
    setState("loading");
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const me = { lat: pos.coords.latitude, lng: pos.coords.longitude };
        const list = RESTAURANTS.filter((r) => r.status !== "ferme")
          .map((r) => ({ r, km: distanceKm(me, r) }))
          .sort((a, b) => a.km - b.km)
          .slice(0, 3);
        setFound(list);
        setState("done");
        if (list[0]) setRestaurant(list[0].r.slug);
      },
      () => setState("denied"),
      { enableHighAccuracy: false, timeout: 10000, maximumAge: 600000 },
    );
  }

  return (
    <div>
      {state !== "done" && (
        <button
          type="button"
          onClick={locate}
          className={`inline-flex items-center gap-3 rounded-full px-6 py-4 font-bold transition-transform hover:-translate-y-0.5 ${dark ? "bg-yellow text-night" : "bg-night text-yellow"}`}
        >
          {state === "loading" ? <Loader2 className="animate-spin" size={18} /> : <Crosshair size={18} />}
          {state === "loading" ? "Je te cherche…" : "Trouver le Dabali le plus proche"}
        </button>
      )}
      {state === "denied" && <p className={`mt-3 text-sm ${dark ? "text-white/70" : "text-night/60"}`}>Position indisponible. Choisis ton restaurant dans la liste.</p>}
      {state === "done" && (
        <div className="grid gap-3 sm:grid-cols-3">
          {found.map(({ r, km }, i) => (
            <motion.div key={r.slug} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }} className="overflow-hidden rounded-3xl bg-white text-night">
              <div className="relative aspect-[16/9]">
                <Image src={r.photo} alt={r.name} fill sizes="400px" className="object-cover" />
                {i === 0 && <span className="absolute left-3 top-3 rounded-full bg-yellow px-3 py-1 text-xs font-extrabold uppercase">Le plus proche</span>}
              </div>
              <div className="p-4">
                <div className="flex items-center justify-between gap-2">
                  <p className="dx-upper text-xl">{r.short}</p>
                  <span className="text-sm font-bold text-red">{km < 1 ? `${Math.round(km * 1000)} m` : `${km.toFixed(1)} km`}</span>
                </div>
                <OpenBadge r={r} className="mt-2" />
                <div className="mt-3 flex gap-2 text-sm font-semibold">
                  <Link href={`/restaurants/${r.slug}/`} className="flex-1 rounded-full bg-sand px-3 py-2 text-center">
                    Fiche
                  </Link>
                  <a href={mapsDirections(r)} target="_blank" rel="noreferrer" className="flex flex-1 items-center justify-center gap-1 rounded-full bg-red px-3 py-2 text-white">
                    <Navigation size={14} /> Y aller
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}
