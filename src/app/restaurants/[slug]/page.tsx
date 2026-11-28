import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Clock, MapPin, MessageCircle, Navigation, Phone } from "lucide-react";
import { RESTAURANTS, mapEmbed, mapsDirections, restaurant } from "@/lib/restaurants";
import { BRAND, waLink } from "@/lib/site";
import PageHeader from "@/components/ui/PageHeader";
import OpenBadge from "@/components/ui/OpenBadge";
import OrderHere from "@/components/restaurants/OrderHere";

export function generateStaticParams() {
  return RESTAURANTS.map((r) => ({ slug: r.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const r = restaurant((await params).slug);
  if (!r) return {};
  return {
    title: `${r.name} · ${r.commune}`,
    description: `${r.name}, ${r.address}. ${r.hoursLabel}. Fast-food ivoirien : ${r.seo}. Commande en ligne avec confirmation WhatsApp.`,
    openGraph: { images: [r.photo] },
  };
}

export default async function RestaurantPage({ params }: { params: Promise<{ slug: string }> }) {
  const r = restaurant((await params).slug);
  if (!r) notFound();
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FastFoodRestaurant",
    name: r.name,
    image: `${BRAND.site}${r.photo}`,
    telephone: `+225${r.phones[0].replace(/\s/g, "")}`,
    servesCuisine: ["Ivoirienne", "Africaine"],
    address: { "@type": "PostalAddress", streetAddress: r.address, addressLocality: r.city, addressCountry: "CI" },
    geo: { "@type": "GeoCoordinates", latitude: r.lat, longitude: r.lng },
    openingHours: r.hours ? `Mo-Su ${String(r.hours.open).padStart(2, "0")}:00-${r.hours.close}:00` : undefined,
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <PageHeader kicker={`${r.commune} · ${r.city}`} title="dabali" accent={r.short.toLowerCase()} intro={`${r.statusNote}. ${r.address}.`} image={r.photo}>
        <div className="mt-6">
          <OpenBadge r={r} />
        </div>
      </PageHeader>
      <section className="bg-cream py-16 md:py-24">
        <div className="mx-auto grid max-w-7xl gap-8 px-5 md:px-8 lg:grid-cols-[1fr_1.1fr]">
          <div className="space-y-4">
            <div className="rounded-[28px] bg-white p-6 ring-1 ring-night/5">
              <ul className="space-y-4">
                <li className="flex gap-3">
                  <MapPin className="mt-0.5 shrink-0 text-red" />
                  <span>{r.address}</span>
                </li>
                <li className="flex gap-3">
                  <Clock className="mt-0.5 shrink-0 text-red" />
                  <span>{r.hoursLabel}</span>
                </li>
                <li className="flex gap-3">
                  <Phone className="mt-0.5 shrink-0 text-red" />
                  <span className="flex flex-wrap gap-x-3">
                    {r.phones.map((p) => (
                      <a key={p} href={`tel:+225${p.replace(/\s/g, "")}`} className="font-bold hover:text-red">
                        {p}
                      </a>
                    ))}
                  </span>
                </li>
              </ul>
              <div className="mt-6 grid grid-cols-2 gap-2 font-bold">
                <a href={mapsDirections(r)} target="_blank" rel="noreferrer" className="flex items-center justify-center gap-2 rounded-full bg-night py-3 text-yellow">
                  <Navigation size={16} /> Itinéraire
                </a>
                <a href={waLink(`Bonjour ${r.name} 👋`, r.whatsapp)} target="_blank" rel="noreferrer" className="flex items-center justify-center gap-2 rounded-full bg-leaf py-3 text-white">
                  <MessageCircle size={16} /> WhatsApp
                </a>
              </div>
              {r.status !== "ferme" && <OrderHere slug={r.slug} label={r.short} />}
            </div>
            <div className="grid grid-cols-2 gap-3">
              {r.gallery.map((g, i) => (
                <div key={g} className={`relative overflow-hidden rounded-[22px] ${i === 0 ? "col-span-2 aspect-[16/9]" : "aspect-square"}`}>
                  <Image src={g} alt={`${r.name}, photo ${i + 1}`} fill sizes="(max-width:768px) 100vw, 40vw" className="object-cover" />
                </div>
              ))}
            </div>
          </div>
          <div className="lg:sticky lg:top-28 lg:self-start">
            <div className="relative aspect-square overflow-hidden rounded-[32px] ring-1 ring-night/10 lg:aspect-[4/5]">
              <iframe title={`Carte ${r.name}`} src={mapEmbed(r)} className="absolute inset-0 h-full w-full" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
            </div>
            <p className="mt-3 text-xs text-night/50">Informations à confirmer avec Dabali Xpress. Recherches locales : {r.seo}.</p>
          </div>
        </div>
        <div className="mx-auto mt-16 max-w-7xl px-5 md:px-8">
          <p className="dx-upper text-sm tracking-[0.25em] text-night/50">Les autres Dabali</p>
          <div className="mt-4 flex flex-wrap gap-2">
            {RESTAURANTS.filter((x) => x.slug !== r.slug && x.status !== "ferme").map((x) => (
              <Link key={x.slug} href={`/restaurants/${x.slug}/`} className="rounded-full bg-white px-4 py-2 font-semibold ring-1 ring-night/10 hover:bg-red hover:text-white">
                {x.short}
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
