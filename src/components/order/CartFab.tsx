"use client";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ShoppingBag } from "lucide-react";
import { cartCount, cartTotal, useCart } from "@/lib/cart";
import { fcfa } from "@/lib/site";

/** Barre panier flottante (surtout mobile) dès qu'il y a un article. */
export default function CartFab() {
  const lines = useCart((s) => s.lines);
  const open = useCart((s) => s.open);
  const pathname = usePathname();
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);
  const count = ready ? cartCount(lines) : 0;
  const show = count > 0 && !pathname.startsWith("/commande");
  return (
    <AnimatePresence>
      {show && (
        <motion.button
          type="button"
          onClick={() => open(true)}
          initial={{ y: 120 }}
          animate={{ y: 0 }}
          exit={{ y: 120 }}
          className="fixed bottom-4 left-1/2 z-50 flex w-[min(92vw,420px)] -translate-x-1/2 items-center justify-between rounded-full bg-night py-2 pl-2 pr-5 text-white shadow-[0_20px_40px_-15px_rgba(0,0,0,.6)] ring-2 ring-yellow md:left-auto md:right-6 md:w-auto md:translate-x-0 md:gap-6"
        >
          <span className="flex items-center gap-3">
            <span className="grid h-11 w-11 place-items-center rounded-full bg-red">
              <ShoppingBag size={18} />
            </span>
            <span className="text-left text-sm leading-tight">
              <b className="block">Mon panier</b>
              <span className="text-white/70">
                {count} article{count > 1 ? "s" : ""}
              </span>
            </span>
          </span>
          <span className="dx-upper text-xl text-yellow">{fcfa(cartTotal(lines))}</span>
        </motion.button>
      )}
    </AnimatePresence>
  );
}
