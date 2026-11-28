"use client";
import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Clock, MessageCircle, Navigation, Phone } from "lucide-react";
import { RESTAURANTS, mapEmbed, mapsDirections } from "@/lib/restaurants";
import { useCart } from "@/lib/cart";
import { waLink } from "@/lib/site";
import Nearest from "@/components/ui/Nearest";
import OpenBadge from "@/components/ui/OpenBadge";

export default function RestaurantsMap() {
  const [city, setCity] = useState<"Tous" | "Abidjan" | "Bouaké">("Tous");
  const [closed, setClosed] = useState(false);
  const [sel, setSel] = useState(RESTAURANTS[0].slug);
  const setRestaurant = useCart((s) => s.setRestaurant);
  const list = useMemo(() => RESTAURANTS.filter((r) => (city === "Tous" || r.city === city) && (closed || r.status !== "ferme")), [city, closed]);
  const current = RESTAURANTS.find((r) => r.slug === sel)!;

  return (
    <section className="bg-cream pb-28 pt-12">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="flex flex-col gap-6 rounded-[32px] bg-night p-6 text-white md:flex-row md:items-center md:justify-between md:p-8">
          <div>
            <p className="dx-title text-4xl md:text-5xl">t&apos;es où là ?</p>
            <p className="text-white/70">On te montre les 3 restos les plus proches. Ta position reste sur ton téléphone.</p>
          </div>
          <div className="md:max-w-[60%]">
            <Nearest dark />
          </div>
        </div>

        <div className="mt-10 flex flex-wrap items-center gap-2">
          {(["Tous", "Abidjan", "Bouaké"] as const).map((c) => (
            <button key={c} type="button" onClick={() => setCity(c)} className={`rounded-full px-5 py-2.5 text-sm font-bold ${city === c ? "bg-red text-white" : "bg-white ring-1 ring-night/10"}`}>
              {c}
            </button>
          ))}
          <label className="ml-auto flex cursor-pointer items-center gap-2 text-sm font-semibold text-night/70">
            <input type="checkbox" checked={closed} onChange={(e) => setClosed(e.target.checked)} className="h-4 w-4 accent-[#e30a13]" />
            Afficher les restaurants fermés
          </label>
        </div>

        <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_1.15fr]">
          <ul className="space-y-3">
            {list.map((r) => (
              <li key={r.slug}>
                <button
                  type="button"
                  onClick={() => setSel(r.slug)}
                  className={`flex w-full gap-4 rounded-[24px] p-3 text-left transition-all ${sel === r.slug ? "bg-white shadow-[0_20px_40px_-25px_rgba(110,5,7,.6)] ring-2 ring-red" : "bg-white/60 ring-1 ring-night/5 hover:bg-white"} ${r.status === "ferme" ? "opacity-60" : ""}`}
                >
                  <div className="relative h-24 w-28 shrink-0 overflow-hidden rounded-2xl">
                    <Image src={r.photo} alt="" fill sizes="120px" className={`object-cover ${r.status === "ferme" ? "grayscale" : ""}`} />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <p className="dx-upper text-xl leading-none">{r.short}</p>
                      {r.franchise && <span className="rounded-full bg-yellow px-2 py-0.5 text-[10px] font-extrabold uppercase">Franchise</span>}
                    </div>
                    <p className="mt-1 line-clamp-1 text-sm text-night/60">{r.address}</p>
                    <div className="mt-2 flex flex-wrap items-center gap-2">
                      <OpenBadge r={r} />
                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-night/50">
                        <Clock size={12} /> {r.hoursLabel}
                      </span>
                    </div>
                  </div>
                </button>
              </li>
            ))}
          </ul>

          <div className="lg:sticky lg:top-28 lg:self-start">
            <AnimatePresence mode="wait">
              <motion.div key={current.slug} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -16 }} className="overflow-hidden rounded-[32px] bg-white ring-1 ring-night/5">
                <div className="relative aspect-[16/11] bg-sand">
                  <iframe title={`Carte ${current.name}`} src={mapEmbed(current)} className="absolute inset-0 h-full w-full" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
                </div>
                <div className="p-6">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <p className="dx-title text-4xl">{current.short.toLowerCase()}</p>
                      <p className="text-night/60">{current.address}</p>
                    </div>
                    <OpenBadge r={current} />
                  </div>
                  <p className="mt-3 text-sm text-night/70">
                    {current.statusNote} · depuis {current.since}
                  </p>
                  <div className="mt-5 grid grid-cols-2 gap-2 text-sm font-bold sm:grid-cols-4">
                    <a href={mapsDirections(current)} target="_blank" rel="noreferrer" className="flex items-center justify-center gap-1.5 rounded-full bg-night px-3 py-3 text-yellow">
                      <Navigation size={15} /> Itinéraire
                    </a>
                    <a href={`tel:+225${current.phones[0].replace(/\s/g, "")}`} className="flex items-center justify-center gap-1.5 rounded-full bg-sand px-3 py-3">
                      <Phone size={15} /> Appeler
                    </a>
                    <a href={waLink(`Bonjour ${current.name} 👋`, current.whatsapp)} target="_blank" rel="noreferrer" className="flex items-center justify-center gap-1.5 rounded-full bg-leaf px-3 py-3 text-white">
                      <MessageCircle size={15} /> WhatsApp
                    </a>
                    <Link href={`/restaurants/${current.slug}/`} className="flex items-center justify-center rounded-full bg-sand px-3 py-3">
                      Fiche
                    </Link>
                  </div>
                  {current.status !== "ferme" && (
                    <Link href="/menu/" onClick={() => setRestaurant(current.slug)} className="mt-3 block rounded-full bg-red py-4 text-center font-extrabold uppercase text-white">
                      Commander à {current.short}
                    </Link>
                  )}
                </div>
              </motion.div>
            </AnimatePresence>
            <p className="mt-3 text-xs text-night/50">Adresses, horaires et statuts issus de Baab, de la presse et des pages de l&apos;enseigne : à confirmer avec Dabali Xpress.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
