"use client";
import Image from "next/image";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { Plus } from "lucide-react";
import { dish } from "@/lib/menu";
import { fcfa } from "@/lib/site";
import DishSheet from "@/components/menu/DishSheet";

/** Vraies photos de plats, détourées : un plat vedette qui change, et des plats satellites qui suivent la souris. */
const STAR = [
  { id: "garba-ivoire", src: "/media/cut/garba.webp", w: 900, h: 552 },
  { id: "attieke-poulet", src: "/media/cut/attieke-poulet.webp", w: 900, h: 681 },
  { id: "kedjenou", src: "/media/cut/kedjenou.webp", w: 865, h: 885 },
  { id: "foutou-graine", src: "/media/cut/foutou.webp", w: 726, h: 703 },
  { id: "poulet-mako", src: "/media/cut/poulet-mako.webp", w: 646, h: 900 },
  { id: "sauce-legumes-poulet", src: "/media/cut/sauce-legumes.webp", w: 900, h: 644 },
];

const SATELLITES = [
  { src: "/media/cut/alloco.webp", w: 900, h: 819, cls: "left-[-4%] bottom-[4%] w-[30%]", depth: 28, r: -8, label: "Alloco" },
  { src: "/media/cut/poisson-braise.webp", w: 900, h: 636, cls: "right-[-6%] top-[2%] w-[34%]", depth: -22, r: 10, label: "Poisson braisé" },
  { src: "/media/cut/skewers-rice.webp", w: 900, h: 382, cls: "right-[-2%] bottom-[0%] w-[36%]", depth: 18, r: -6, label: "Brochettes" },
];

export default function HeroDishes() {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const [open, setOpen] = useState(false);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 60, damping: 18 });
  const sy = useSpring(my, { stiffness: 60, damping: 18 });
  const rotY = useTransform(sx, [-1, 1], [-10, 10]);
  const rotX = useTransform(sy, [-1, 1], [8, -8]);

  useEffect(() => {
    if (paused) return;
    const id = setInterval(() => setI((x) => (x + 1) % STAR.length), 3200);
    return () => clearInterval(id);
  }, [paused]);

  useEffect(() => {
    const move = (e: PointerEvent) => {
      mx.set((e.clientX / window.innerWidth) * 2 - 1);
      my.set((e.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => window.removeEventListener("pointermove", move);
  }, [mx, my]);

  const s = STAR[i];
  const d = dish(s.id)!;

  return (
    <div className="relative h-full w-full" style={{ perspective: 1200 }} onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      {/* Plateau jaune lumineux */}
      <motion.div
        aria-hidden="true"
        className="absolute left-1/2 top-1/2 aspect-square w-[78%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-yellow shadow-[0_0_0_14px_rgba(255,255,255,.9),0_0_0_22px_#ffd800,0_60px_120px_-30px_rgba(110,5,7,.8)]"
        style={{ rotateX: rotX, rotateY: rotY }}
      >
        <div className="dx-dots absolute inset-0 rounded-full opacity-40" />
        <svg viewBox="0 0 200 200" className="absolute inset-[6%] animate-spin-slow opacity-80">
          <defs>
            <path id="hd-circ" d="M100,100 m-88,0 a88,88 0 1,1 176,0 a88,88 0 1,1 -176,0" />
          </defs>
          <text fill="#b5000d" fontSize="9.5" fontWeight="900" letterSpacing="3" fontFamily="var(--font-barlow)">
            <textPath href="#hd-circ">SERVI EN 10 MINUTES • MADE IN CÔTE D&apos;IVOIRE • SERVI EN 10 MINUTES • MADE IN CI •</textPath>
          </text>
        </svg>
      </motion.div>

      {/* Plats satellites */}
      {SATELLITES.map((p) => (
        <Satellite key={p.src} p={p} sx={sx} sy={sy} />
      ))}

      {/* Plat vedette */}
      <motion.div className="absolute left-1/2 top-1/2 w-[64%] -translate-x-1/2 -translate-y-1/2" style={{ rotateX: rotX, rotateY: rotY }}>
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.button
            type="button"
            key={s.id}
            onClick={() => setOpen(true)}
            data-cursor="Miam"
            className="block w-full"
            initial={{ opacity: 0, scale: 0.6, rotate: -70, y: 60 }}
            animate={{ opacity: 1, scale: 1, rotate: 0, y: 0 }}
            exit={{ opacity: 0, scale: 0.7, rotate: 70, y: -40 }}
            transition={{ type: "spring", stiffness: 140, damping: 18 }}
            aria-label={`Commander ${d.name}`}
          >
            <Image src={s.src} alt={d.name} width={s.w} height={s.h} priority={i === 0} sizes="(max-width:768px) 70vw, 36vw" className="mx-auto h-auto max-h-[46vh] w-auto drop-shadow-[0_40px_40px_rgba(70,0,0,.55)]" />
          </motion.button>
        </AnimatePresence>
      </motion.div>

      {/* Étiquette du plat */}
      <AnimatePresence mode="wait">
        <motion.div
          key={s.id}
          initial={{ opacity: 0, y: 16, rotate: -6 }}
          animate={{ opacity: 1, y: 0, rotate: -4 }}
          exit={{ opacity: 0, y: -10 }}
          className="absolute left-[4%] top-[8%] z-10 rounded-2xl bg-night px-4 py-3 text-white shadow-2xl md:left-[2%] md:top-[12%]"
        >
          <p className="dx-upper text-xl leading-none md:text-2xl">{d.name}</p>
          <div className="mt-2 flex items-center gap-3">
            <span className="dx-upper text-lg text-yellow">{fcfa(d.price)}</span>
            <button type="button" onClick={() => setOpen(true)} className="inline-flex items-center gap-1 rounded-full bg-red px-3 py-1 text-xs font-bold uppercase">
              <Plus size={13} /> Ajouter
            </button>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Pastilles de sélection */}
      <div className="absolute inset-x-0 bottom-[1%] z-10 flex justify-center gap-2">
        {STAR.map((x, k) => (
          <button
            key={x.id}
            type="button"
            onClick={() => setI(k)}
            aria-label={dish(x.id)!.name}
            className={`h-2.5 rounded-full transition-all ${k === i ? "w-8 bg-yellow" : "w-2.5 bg-white/50 hover:bg-white"}`}
          />
        ))}
      </div>

      <DishSheet dish={d} open={open} onClose={() => setOpen(false)} />
    </div>
  );
}

function Satellite({ p, sx, sy }: { p: (typeof SATELLITES)[number]; sx: ReturnType<typeof useSpring>; sy: ReturnType<typeof useSpring> }) {
  const x = useTransform(sx, [-1, 1], [-p.depth, p.depth]);
  const y = useTransform(sy, [-1, 1], [-p.depth, p.depth]);
  return (
    <motion.div className={`absolute ${p.cls}`} style={{ x, y }}>
      <div className="animate-float" style={{ ["--r" as string]: `${p.r}deg` }}>
        <Image src={p.src} alt={p.label} width={p.w} height={p.h} sizes="(max-width:768px) 30vw, 14vw" className="h-auto w-full drop-shadow-[0_24px_24px_rgba(70,0,0,.5)]" />
      </div>
    </motion.div>
  );
}
