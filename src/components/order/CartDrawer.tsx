"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Minus, Plus, Trash2, X } from "lucide-react";
import { cartTotal, linePrice, useCart } from "@/lib/cart";
import { DRINKS, dish } from "@/lib/menu";
import { fcfa } from "@/lib/site";

export default function CartDrawer() {
  const { lines, drawer, open, setQty, remove } = useCart();
  useEffect(() => {
    if (!drawer) return;
    window.__lenis?.stop();
    const esc = (e: KeyboardEvent) => e.key === "Escape" && open(false);
    window.addEventListener("keydown", esc);
    return () => {
      window.__lenis?.start();
      window.removeEventListener("keydown", esc);
    };
  }, [drawer, open]);

  return (
    <AnimatePresence>
      {drawer && (
        <motion.div className="fixed inset-0 z-[110]" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
          <button type="button" className="absolute inset-0 bg-night/60 backdrop-blur-sm" aria-label="Fermer le panier" onClick={() => open(false)} />
          <motion.aside
            role="dialog"
            aria-label="Panier"
            data-lenis-prevent
            className="absolute inset-y-0 right-0 flex w-full max-w-md flex-col bg-cream"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 32, stiffness: 300 }}
          >
            <div className="dx-wax relative overflow-hidden px-6 pb-6 pt-8">
              <div className="absolute inset-0 bg-red/85" />
              <div className="relative flex items-start justify-between">
                <div>
                  <p className="font-hand text-2xl text-yellow">Ton dabali du jour</p>
                  <h2 className="dx-title text-6xl text-white">mon panier</h2>
                </div>
                <button type="button" onClick={() => open(false)} className="grid h-10 w-10 place-items-center rounded-full bg-cream text-night" aria-label="Fermer">
                  <X size={18} />
                </button>
              </div>
            </div>
            <div className="flex-1 space-y-3 overflow-y-auto p-5">
              {lines.length === 0 && (
                <div className="grid h-full place-items-center text-center">
                  <div>
                    <p className="text-6xl">🍽️</p>
                    <p className="mt-3 font-semibold">Ton panier est vide.</p>
                    <Link href="/menu/" onClick={() => open(false)} className="mt-4 inline-block rounded-full bg-red px-6 py-3 font-bold text-white">
                      Voir le menu
                    </Link>
                  </div>
                </div>
              )}
              {lines.map((l) => {
                const d = dish(l.dishId);
                if (!d) return null;
                const dr = DRINKS.find((x) => x.id === l.drink);
                return (
                  <motion.div layout key={l.key} className="flex gap-3 rounded-3xl bg-white p-3 ring-1 ring-night/5">
                    <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-2xl">
                      <Image src={d.image} alt="" fill sizes="80px" className="object-cover" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-start justify-between gap-2">
                        <p className="dx-upper text-lg leading-tight">{d.name}</p>
                        <button type="button" onClick={() => remove(l.key)} className="text-night/40 hover:text-red" aria-label={`Retirer ${d.name}`}>
                          <Trash2 size={16} />
                        </button>
                      </div>
                      <p className="truncate text-xs text-night/60">{[l.side, dr?.label, l.note].filter(Boolean).join(" · ") || " "}</p>
                      <div className="mt-2 flex items-center justify-between">
                        <div className="flex items-center rounded-full bg-sand">
                          <button type="button" className="grid h-8 w-8 place-items-center" onClick={() => setQty(l.key, l.qty - 1)} aria-label="Moins">
                            <Minus size={14} />
                          </button>
                          <span className="w-6 text-center text-sm font-bold">{l.qty}</span>
                          <button type="button" className="grid h-8 w-8 place-items-center" onClick={() => setQty(l.key, l.qty + 1)} aria-label="Plus">
                            <Plus size={14} />
                          </button>
                        </div>
                        <span className="font-bold">{fcfa(linePrice(l))}</span>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
            {lines.length > 0 && (
              <div className="border-t border-night/10 bg-white p-5">
                <div className="mb-4 flex items-end justify-between">
                  <span className="text-sm font-semibold text-night/60">Total</span>
                  <span className="dx-upper text-4xl text-red">{fcfa(cartTotal(lines))}</span>
                </div>
                <Link
                  href="/commande/"
                  onClick={() => open(false)}
                  className="block rounded-full bg-yellow py-4 text-center text-[15px] font-extrabold uppercase tracking-wide text-night shadow-[0_8px_0_-2px_#b5000d] transition-transform active:translate-y-1"
                >
                  Valider ma commande
                </Link>
                <p className="mt-3 text-center text-xs text-night/50">Le restaurant confirme le délai et le total sur WhatsApp.</p>
              </div>
            )}
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
