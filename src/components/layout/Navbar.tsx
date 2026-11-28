"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, ShoppingBag, X } from "lucide-react";
import Logo from "@/components/ui/Logo";
import { NAV, BRAND } from "@/lib/site";
import { cartCount, useCart } from "@/lib/cart";

const OFFERS = [
  "🔥 Nouveau : Poulet Dabali Makô, la meilleure sauce de la ville",
  "🛵 Commande vite !!! Confirmation WhatsApp en 1 clic",
  "🏆 Prix national d'Excellence 2023, meilleur établissement de restauration",
  "☀️ Petit-déj à l'ivoirienne dès 7h : tra tra, jaune jaune, bissap",
  "✈️ Air Dabali Premium : votre salon VIP à l'aéroport FHB",
];

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const lines = useCart((s) => s.lines);
  const bump = useCart((s) => s.bump);
  const openCart = useCart((s) => s.open);
  const [count, setCount] = useState(0);
  const light = pathname.startsWith("/commande");

  useEffect(() => setCount(cartCount(lines)), [lines]);
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    let last = 0;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 30);
      setHidden(y > 400 && y > last);
      last = y;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header className={`fixed inset-x-0 top-0 z-50 transition-transform duration-500 ${hidden && !open ? "-translate-y-full" : ""}`}>
        {/* Bandeau d'offres */}
        <div className={`overflow-hidden bg-night text-yellow transition-all duration-500 ${scrolled ? "h-0" : "h-8"}`}>
          <div className="flex h-8 w-max animate-marquee items-center gap-12 whitespace-nowrap text-[12px] font-semibold tracking-wide">
            {[...OFFERS, ...OFFERS].map((o, i) => (
              <span key={i}>{o}</span>
            ))}
          </div>
        </div>
        <div className="px-3 pt-3 md:px-6">
          <nav
            className={`mx-auto flex max-w-7xl items-center justify-between rounded-full border px-3 py-2 transition-all duration-500 md:px-4 ${
              scrolled || open || light ? "border-night/10 bg-cream/90 shadow-[0_20px_50px_-25px_rgba(110,5,7,.45)] backdrop-blur-xl" : "border-transparent bg-transparent"
            }`}
          >
            <Link href="/" className="flex items-center gap-2" aria-label="Dabali Xpress, accueil">
              <Logo className="h-11 w-auto drop-shadow-[0_6px_10px_rgba(110,5,7,.35)] md:h-12" />
            </Link>
            <ul className="hidden items-center gap-1 lg:flex">
              {NAV.map((n) => {
                const active = pathname.startsWith(n.href);
                return (
                  <li key={n.href}>
                    <Link
                      href={n.href}
                      className={`relative rounded-full px-4 py-2 text-[14px] font-semibold transition-colors ${
                        active ? "bg-red text-white" : scrolled || light ? "text-night hover:bg-yellow" : "text-white hover:bg-white/15"
                      }`}
                    >
                      {n.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => openCart(true)}
                className={`relative grid h-11 w-11 place-items-center rounded-full transition-colors ${scrolled || open || light ? "bg-night text-yellow" : "bg-white/15 text-white backdrop-blur"}`}
                aria-label={`Panier, ${count} article${count > 1 ? "s" : ""}`}
              >
                <ShoppingBag size={19} />
                <AnimatePresence>
                  {count > 0 && (
                    <motion.span
                      key={bump}
                      initial={{ scale: 0.4 }}
                      animate={{ scale: [1.5, 1] }}
                      className="absolute -right-1 -top-1 grid h-5 min-w-5 place-items-center rounded-full bg-yellow px-1 text-[11px] font-bold text-night ring-2 ring-red"
                    >
                      {count}
                    </motion.span>
                  )}
                </AnimatePresence>
              </button>
              <Link
                href="/menu/"
                className="hidden rounded-full bg-yellow px-5 py-3 text-[14px] font-extrabold uppercase tracking-wide text-night shadow-[0_8px_0_-2px_#b5000d] transition-transform hover:-translate-y-0.5 sm:block"
              >
                Commander
              </Link>
              <button
                type="button"
                onClick={() => setOpen((v) => !v)}
                className={`grid h-11 w-11 place-items-center rounded-full lg:hidden ${scrolled || open || light ? "bg-red text-white" : "bg-white/15 text-white backdrop-blur"}`}
                aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
                aria-expanded={open}
              >
                {open ? <X size={20} /> : <Menu size={20} />}
              </button>
            </div>
          </nav>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            className="dx-wax fixed inset-0 z-40 flex flex-col justify-end overflow-hidden px-6 pb-10 pt-32 lg:hidden"
            initial={{ clipPath: "circle(0% at 92% 6%)" }}
            animate={{ clipPath: "circle(150% at 92% 6%)" }}
            exit={{ clipPath: "circle(0% at 92% 6%)" }}
            transition={{ duration: 0.7, ease: [0.87, 0, 0.13, 1] }}
          >
            <div className="absolute inset-0 bg-red/85" />
            <ul className="relative space-y-1">
              {[{ href: "/", label: "Accueil" }, ...NAV, { href: "/commande/", label: "Mon panier" }].map((n, i) => (
                <motion.li key={n.href} initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.25 + i * 0.05 }}>
                  <Link href={n.href} className="dx-title block text-[13vw] text-white drop-shadow-[3px_3px_0_#6e0507] active:text-yellow">
                    {n.label}
                  </Link>
                </motion.li>
              ))}
            </ul>
            <div className="relative mt-8 flex flex-wrap gap-3 text-sm font-semibold text-white">
              <a href={`tel:${BRAND.phoneIntl}`} className="rounded-full bg-night px-4 py-2">
                ☎ {BRAND.phone}
              </a>
              <a href={`https://wa.me/${BRAND.whatsappIntl}`} className="rounded-full bg-yellow px-4 py-2 text-night">
                WhatsApp {BRAND.whatsapp}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
