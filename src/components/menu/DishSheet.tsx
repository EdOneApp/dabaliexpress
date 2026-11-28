"use client";
import Image from "next/image";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import { Minus, Plus, X } from "lucide-react";
import { DRINKS, SIDES, type Dish } from "@/lib/menu";
import { useCart } from "@/lib/cart";
import { fcfa } from "@/lib/site";

export default function DishSheet({ dish, open, onClose }: { dish: Dish; open: boolean; onClose: () => void }) {
  const add = useCart((s) => s.add);
  const openCart = useCart((s) => s.open);
  const [qty, setQty] = useState(1);
  const [side, setSide] = useState(SIDES[0]);
  const [drink, setDrink] = useState("none");
  const [note, setNote] = useState("");
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  useEffect(() => {
    if (!open) return;
    setQty(1);
    setDrink("none");
    setNote("");
    window.__lenis?.stop();
    const esc = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", esc);
    return () => {
      window.__lenis?.start();
      window.removeEventListener("keydown", esc);
    };
  }, [open, onClose]);

  const drinkPrice = DRINKS.find((d) => d.id === drink)?.price ?? 0;
  const total = (dish.price + drinkPrice) * qty;
  const withDrink = dish.category !== "boissons" && dish.category !== "box";

  function confirm() {
    add({ dishId: dish.id, qty, side: dish.sides ? side : undefined, drink: withDrink && drink !== "none" ? drink : undefined, note: note.trim() || undefined });
    onClose();
    setTimeout(() => openCart(true), 250);
  }

  if (!mounted) return null;
  return createPortal(
    <AnimatePresence>
      {open && (
        <motion.div className="fixed inset-0 z-[120] flex items-end justify-center md:items-center" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
          <button type="button" aria-label="Fermer" className="absolute inset-0 bg-night/70 backdrop-blur-sm" onClick={onClose} />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={dish.name}
            data-lenis-prevent
            className="relative max-h-[92svh] w-full max-w-2xl overflow-y-auto rounded-t-[32px] bg-cream md:rounded-[32px]"
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%" }}
            transition={{ type: "spring", damping: 30, stiffness: 300 }}
          >
            <div className="relative aspect-[16/10] w-full">
              <Image src={dish.image} alt={dish.name} fill sizes="700px" className="object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-night/80 via-night/10 to-transparent" />
              <button type="button" onClick={onClose} className="absolute right-4 top-4 grid h-10 w-10 place-items-center rounded-full bg-cream text-night" aria-label="Fermer">
                <X size={18} />
              </button>
              <div className="absolute inset-x-5 bottom-4 text-white">
                <h2 className="dx-title text-5xl text-yellow drop-shadow-[2px_2px_0_#b5000d] md:text-6xl">{dish.name}</h2>
                <p className="mt-1 max-w-lg text-sm text-white/85">{dish.description}</p>
              </div>
            </div>
            <div className="space-y-6 p-5 md:p-7">
              {dish.sides && (
                <fieldset>
                  <legend className="dx-label">Accompagnement</legend>
                  <div className="flex flex-wrap gap-2">
                    {SIDES.map((s) => (
                      <button
                        key={s}
                        type="button"
                        onClick={() => setSide(s)}
                        className={`rounded-full border-2 px-4 py-2 text-sm font-semibold transition-colors ${side === s ? "border-red bg-red text-white" : "border-night/10 bg-white hover:border-red"}`}
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                </fieldset>
              )}
              {withDrink && (
                <fieldset>
                  <legend className="dx-label">Boisson</legend>
                  <div className="flex flex-wrap gap-2">
                    {DRINKS.map((d) => (
                      <button
                        key={d.id}
                        type="button"
                        onClick={() => setDrink(d.id)}
                        className={`rounded-full border-2 px-4 py-2 text-sm font-semibold transition-colors ${drink === d.id ? "border-night bg-night text-yellow" : "border-night/10 bg-white hover:border-night"}`}
                      >
                        {d.label}
                        {d.price > 0 && <span className="ml-1 opacity-70">+{d.price}</span>}
                      </button>
                    ))}
                  </div>
                </fieldset>
              )}
              <div>
                <label className="dx-label" htmlFor={`note-${dish.id}`}>
                  Une précision ?
                </label>
                <input id={`note-${dish.id}`} className="dx-field" placeholder="Ex. : piment à part, sans oignon…" value={note} onChange={(e) => setNote(e.target.value)} maxLength={80} />
              </div>
              <div className="flex items-center gap-3">
                <div className="flex items-center rounded-full bg-white ring-2 ring-night/10">
                  <button type="button" onClick={() => setQty((q) => Math.max(1, q - 1))} className="grid h-12 w-12 place-items-center" aria-label="Moins">
                    <Minus size={18} />
                  </button>
                  <span className="w-8 text-center dx-upper text-2xl tabular-nums">{qty}</span>
                  <button type="button" onClick={() => setQty((q) => Math.min(20, q + 1))} className="grid h-12 w-12 place-items-center" aria-label="Plus">
                    <Plus size={18} />
                  </button>
                </div>
                <button
                  type="button"
                  onClick={confirm}
                  className="flex flex-1 items-center justify-between rounded-full bg-red px-6 py-4 font-bold uppercase tracking-wide text-white shadow-[0_8px_0_-2px_#6e0507] transition-transform active:translate-y-1"
                >
                  <span>Ajouter</span>
                  <span className="dx-upper text-xl">{fcfa(total)}</span>
                </button>
              </div>
              {dish.priceSource !== "indicatif" ? (
                <p className="text-xs text-night/50">Prix relevé sur {dish.priceSource}, à confirmer en restaurant.</p>
              ) : (
                <p className="text-xs text-night/50">* Prix indicatif, confirmé par le restaurant sur WhatsApp.</p>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}
