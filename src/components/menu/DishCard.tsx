"use client";
import Image from "next/image";
import { useState } from "react";
import { motion } from "framer-motion";
import { Flame, Plus, Sparkles, Star, Users } from "lucide-react";
import type { Dish } from "@/lib/menu";
import { fcfa } from "@/lib/site";
import DishSheet from "./DishSheet";

const TAGS = {
  vedette: { label: "Vedette", icon: Star, cls: "bg-yellow text-night" },
  epice: { label: "Pimenté", icon: Flame, cls: "bg-red text-white" },
  nouveau: { label: "Nouveau", icon: Sparkles, cls: "bg-night text-yellow" },
  local: { label: "100 % local", icon: null, cls: "bg-leaf text-white" },
  partage: { label: "À partager", icon: Users, cls: "bg-ci-orange text-white" },
};

export default function DishCard({ dish, index = 0, size = "md" }: { dish: Dish; index?: number; size?: "md" | "lg" }) {
  const [open, setOpen] = useState(false);
  const off = dish.available === false;
  return (
    <>
      <motion.article
        layout
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-40px" }}
        transition={{ duration: 0.6, delay: (index % 4) * 0.06, ease: [0.16, 1, 0.3, 1] }}
        className={`group relative flex flex-col overflow-hidden rounded-[28px] bg-white shadow-[0_24px_50px_-30px_rgba(110,5,7,.45)] ring-1 ring-night/5 ${off ? "opacity-60 grayscale" : ""}`}
      >
        <button type="button" onClick={() => !off && setOpen(true)} className="relative block overflow-hidden text-left" data-cursor={off ? undefined : "Miam"} disabled={off}>
          <div className={`relative ${size === "lg" ? "aspect-[4/3]" : "aspect-[5/4]"} overflow-hidden`}>
            <Image
              src={dish.image}
              alt={dish.name}
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-110 group-hover:rotate-1"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-night/55 via-transparent to-transparent" />
            <div className="absolute left-3 top-3 flex flex-wrap gap-1.5">
              {dish.tags?.slice(0, 2).map((t) => {
                const tg = TAGS[t];
                const Icon = tg.icon;
                return (
                  <span key={t} className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-bold ${tg.cls}`}>
                    {Icon && <Icon size={11} />} {tg.label}
                  </span>
                );
              })}
            </div>
            {off && <span className="absolute inset-0 grid place-items-center dx-upper text-2xl text-white">Victime de son succès</span>}
            <span className="absolute bottom-3 right-3 rounded-full bg-yellow px-3 py-1.5 dx-upper text-lg leading-none text-night shadow-[3px_3px_0_#b5000d]">
              {fcfa(dish.price)}
              {dish.priceSource === "indicatif" && <sup className="ml-0.5 text-[10px]">*</sup>}
            </span>
          </div>
        </button>
        <div className="flex flex-1 flex-col p-4 md:p-5">
          <h3 className="dx-upper text-[22px] leading-tight">{dish.name}</h3>
          <p className="mt-1 line-clamp-2 flex-1 text-sm text-night/65">{dish.description}</p>
          <button
            type="button"
            disabled={off}
            onClick={() => setOpen(true)}
            className="mt-4 inline-flex items-center justify-center gap-2 rounded-full bg-red px-4 py-3 text-sm font-bold uppercase tracking-wide text-white transition-all hover:bg-night hover:text-yellow active:scale-95 disabled:bg-night/30"
          >
            <Plus size={16} /> {off ? "Indisponible" : "Ajouter"}
          </button>
        </div>
      </motion.article>
      <DishSheet dish={dish} open={open} onClose={() => setOpen(false)} />
    </>
  );
}
