"use client";
import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Search, SlidersHorizontal } from "lucide-react";
import { CATEGORIES, MENU, type CategoryId } from "@/lib/menu";
import DishCard from "./DishCard";

type Sort = "default" | "asc" | "desc";

export default function MenuBrowser() {
  const params = useSearchParams();
  const [cat, setCat] = useState<CategoryId | "all">("all");
  const [q, setQ] = useState("");
  const [max, setMax] = useState(25000);
  const [spicy, setSpicy] = useState(false);
  const [sort, setSort] = useState<Sort>("default");

  useEffect(() => {
    const c = params.get("cat") as CategoryId | null;
    if (c && CATEGORIES.some((x) => x.id === c)) setCat(c);
  }, [params]);

  const list = useMemo(() => {
    const norm = (s: string) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
    let l = MENU.filter((d) => (cat === "all" || d.category === cat) && d.price <= max && (!spicy || d.tags?.includes("epice")) && (!q || norm(d.name + " " + d.description).includes(norm(q))));
    if (sort !== "default") l = [...l].sort((a, b) => (sort === "asc" ? a.price - b.price : b.price - a.price));
    return l;
  }, [cat, q, max, spicy, sort]);

  const groups = cat === "all" && sort === "default" ? CATEGORIES.map((c) => ({ c, items: list.filter((d) => d.category === c.id) })).filter((g) => g.items.length) : [{ c: null, items: list }];

  return (
    <section className="relative bg-cream pb-28">
      <div className="sticky top-[76px] z-30 border-b border-night/10 bg-cream/90 backdrop-blur-xl">
        <div className="mx-auto max-w-7xl px-5 py-3 md:px-8">
          <div className="no-scrollbar flex gap-2 overflow-x-auto">
            {[{ id: "all" as const, short: "Tout", emoji: "✨" }, ...CATEGORIES].map((c) => (
              <button
                key={c.id}
                type="button"
                onClick={() => setCat(c.id)}
                className={`relative shrink-0 rounded-full px-4 py-2.5 text-sm font-bold transition-colors ${cat === c.id ? "text-white" : "bg-white text-night ring-1 ring-night/10 hover:ring-red"}`}
              >
                {cat === c.id && <motion.span layoutId="cat-pill" className="absolute inset-0 rounded-full bg-red" transition={{ type: "spring", damping: 25, stiffness: 300 }} />}
                <span className="relative">
                  {c.emoji} {c.short}
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-5 pt-8 md:px-8">
        <div className="grid gap-3 rounded-[28px] bg-white p-4 ring-1 ring-night/5 md:grid-cols-[1.4fr_1fr_auto_auto] md:items-center">
          <label className="relative block">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-night/40" size={18} />
            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Garba, kédjenou, bissap…" className="dx-field pl-11" aria-label="Rechercher un plat" />
          </label>
          <label className="flex items-center gap-3 text-sm font-semibold">
            <SlidersHorizontal size={18} className="text-red" />
            <span className="whitespace-nowrap">≤ {max.toLocaleString("fr-FR")} F</span>
            <input type="range" min={1000} max={25000} step={500} value={max} onChange={(e) => setMax(+e.target.value)} className="w-full accent-[#e30a13]" aria-label="Prix maximum" />
          </label>
          <button type="button" onClick={() => setSpicy((v) => !v)} className={`rounded-full px-4 py-3 text-sm font-bold ${spicy ? "bg-red text-white" : "bg-sand"}`}>
            🌶️ Pimenté
          </button>
          <select value={sort} onChange={(e) => setSort(e.target.value as Sort)} className="dx-field py-3 text-sm font-semibold" aria-label="Trier">
            <option value="default">Par catégorie</option>
            <option value="asc">Prix croissant</option>
            <option value="desc">Prix décroissant</option>
          </select>
        </div>

        <AnimatePresence mode="popLayout">
          {list.length === 0 && (
            <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="py-20 text-center text-lg">
              Aucun plat ne correspond. Essaie « garba » 😉
            </motion.p>
          )}
        </AnimatePresence>

        {groups.map(({ c, items }) => (
          <div key={c?.id ?? "list"} className="mt-14">
            {c && (
              <div className="mb-6 flex flex-wrap items-end justify-between gap-2">
                <h2 className="dx-title text-[clamp(44px,5vw,72px)]">
                  {c.emoji} {c.label.toLowerCase()}
                </h2>
                <p className="font-hand text-xl text-red">{c.hint}</p>
              </div>
            )}
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {items.map((d, i) => (
                <DishCard key={d.id} dish={d} index={i} />
              ))}
            </div>
          </div>
        ))}

        <p className="mt-16 text-sm text-night/55">
          Prix en FCFA. Les prix marqués d&apos;un astérisque sont indicatifs ; les autres ont été relevés sur dabalixpress-ci.com ou Glovo Bouaké (ceux de Glovo incluent souvent la marge de la plateforme). Le
          restaurant confirme le prix exact sur WhatsApp. Un plat grisé est temporairement indisponible.
        </p>
      </div>
    </section>
  );
}
