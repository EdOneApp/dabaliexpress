import Link from "next/link";
import Logo from "@/components/ui/Logo";
import { BRAND, NAV } from "@/lib/site";
import { RESTAURANTS } from "@/lib/restaurants";

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-night text-cream">
      <div className="dx-stripes h-3 w-full" />
      <div className="mx-auto grid max-w-7xl gap-12 px-5 pb-10 pt-16 md:grid-cols-12 md:px-8">
        <div className="md:col-span-4">
          <Logo className="h-24 w-auto" />
          <p className="mt-5 max-w-sm text-cream/70">
            La première chaîne de fast-food dédiée aux plats ivoiriens et africains. Servi vite, bien manger. Made in Côte d&apos;Ivoire 🇨🇮
          </p>
          <div className="mt-6 flex flex-wrap gap-2">
            {BRAND.socials.map((s) => (
              <a key={s.label} href={s.url} target="_blank" rel="noreferrer" className="rounded-full border border-cream/20 px-4 py-2 text-sm font-semibold hover:border-yellow hover:text-yellow">
                {s.label}
              </a>
            ))}
          </div>
        </div>
        <div className="md:col-span-2">
          <p className="dx-upper text-sm text-yellow">Le site</p>
          <ul className="mt-4 space-y-2 text-cream/80">
            {NAV.map((n) => (
              <li key={n.href}>
                <Link href={n.href} className="hover:text-yellow">
                  {n.label}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/charte/" className="hover:text-yellow">
                Charte graphique
              </Link>
            </li>
          </ul>
        </div>
        <div className="md:col-span-3">
          <p className="dx-upper text-sm text-yellow">Nos restaurants</p>
          <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2 text-cream/80 md:grid-cols-1">
            {RESTAURANTS.filter((r) => r.status !== "ferme").map((r) => (
              <li key={r.slug}>
                <Link href={`/restaurants/${r.slug}/`} className="hover:text-yellow">
                  {r.short}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div className="md:col-span-3">
          <p className="dx-upper text-sm text-yellow">Commander</p>
          <ul className="mt-4 space-y-3 text-cream/80">
            <li>
              WhatsApp{" "}
              <a className="font-bold text-white hover:text-yellow" href={`https://wa.me/${BRAND.whatsappIntl}`}>
                {BRAND.whatsapp}
              </a>
            </li>
            <li>
              Standard{" "}
              <a className="font-bold text-white hover:text-yellow" href={`tel:${BRAND.phoneIntl}`}>
                {BRAND.phone}
              </a>
            </li>
            <li>
              <a className="hover:text-yellow" href={`mailto:${BRAND.email}`}>
                {BRAND.email}
              </a>
            </li>
            <li className="text-sm text-cream/60">Paiement à la livraison ou Mobile Money : Orange, MTN, Moov, Wave.</li>
          </ul>
        </div>
      </div>
      <div className="pointer-events-none select-none overflow-hidden">
        <p className="dx-title whitespace-nowrap text-center text-[22vw] leading-[0.75] text-red/90">dabasseurs</p>
      </div>
      <div className="border-t border-cream/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-5 py-5 text-xs text-cream/50 md:flex-row md:justify-between md:px-8">
          <p>© {new Date().getFullYear()} Dabali Xpress. Prix et horaires indicatifs, à confirmer en restaurant.</p>
          <p>
            Site conçu par{" "}
            <a href="https://guedegbe.com" className="font-semibold text-cream/80 hover:text-yellow">
              Daniel Guedegbe
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
