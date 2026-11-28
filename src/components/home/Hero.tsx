"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, MapPin } from "lucide-react";

import HeroDishes from "./HeroDishes";

const WORDS = ["garba", "foutou", "placali", "alloco", "kédjenou", "choukouya"];

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const [w, setW] = useState(0);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const yTitle = useTransform(scrollYProgress, [0, 1], ["0%", "-30%"]);
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  useEffect(() => {
    const id = setInterval(() => setW((x) => (x + 1) % WORDS.length), 1900);
    return () => clearInterval(id);
  }, []);

  return (
    <section ref={ref} className="dx-noise relative min-h-[118svh] overflow-hidden bg-red text-white md:min-h-[100svh]">
      <div className="dx-dots-light absolute inset-0 opacity-50" />
      <div className="absolute -right-[20vw] top-[10%] h-[80vmax] w-[80vmax] rounded-full bg-[radial-gradient(circle,rgba(255,216,0,.5),transparent_60%)] blur-3xl" />
      <svg className="dx-glow absolute inset-x-0 top-[22%] w-full opacity-90" viewBox="0 0 1440 160" preserveAspectRatio="none" aria-hidden="true">
        <path d="M-20 110 C 220 20, 470 160, 760 80 S 1230 0, 1460 90" fill="none" stroke="#ffd800" strokeWidth="4" strokeLinecap="round" />
      </svg>

      {/* Vrais plats détourés */}
      <div className="absolute inset-x-[4%] bottom-[2%] top-[60%] z-20 md:left-[50%] md:right-[2%] md:top-[14%] md:bottom-[6%]">
        <HeroDishes />
      </div>

      <motion.div style={{ y: yTitle, opacity: fade }} className="pointer-events-none relative z-30 mx-auto flex min-h-[100svh] max-w-7xl flex-col px-5 pb-10 pt-36 md:justify-center md:px-8 md:pt-28">
        <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="font-hand text-2xl text-yellow md:text-3xl">
          Être servi vite et bien manger
        </motion.p>
        <h1 className="dx-title dx-shadow mt-2 max-w-3xl text-[clamp(64px,11.5vw,170px)]">
          <span className="block overflow-hidden">
            <motion.span className="block" initial={{ y: "105%" }} animate={{ y: 0 }} transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}>
              le fast-food
            </motion.span>
          </span>
          <span className="block overflow-hidden">
            <motion.span className="block text-yellow" initial={{ y: "105%" }} animate={{ y: 0 }} transition={{ duration: 1, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}>
              à l&apos;ivoirienne
            </motion.span>
          </span>
        </h1>
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }} className="mt-6 max-w-md text-lg text-white/90 md:text-xl">
          Ton{" "}
          <span className="relative inline-block font-bold text-yellow">
            <motion.span key={w} initial={{ y: 18, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="inline-block">
              {WORDS[w]}
            </motion.span>
          </span>{" "}
          servi comme dans un vrai fast-food : rapide, propre, à prix doux. <b>En 10 minutes maximum.</b>
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.65 }} className="pointer-events-auto mt-8 flex flex-wrap gap-3">
          <Link
            href="/menu/"
            className="group inline-flex items-center gap-3 rounded-full bg-yellow py-4 pl-7 pr-4 text-[15px] font-extrabold uppercase tracking-wide text-night shadow-[0_10px_0_-2px_#6e0507] transition-transform hover:-translate-y-1"
          >
            Commander
            <span className="grid h-9 w-9 place-items-center rounded-full bg-night text-yellow transition-transform group-hover:rotate-[-45deg]">
              <ArrowRight size={17} />
            </span>
          </Link>
          <Link href="/restaurants/" className="inline-flex items-center gap-2 rounded-full border-2 border-white/60 px-6 py-4 text-[15px] font-bold backdrop-blur hover:bg-white hover:text-red">
            <MapPin size={17} /> Le resto le plus proche
          </Link>
        </motion.div>
      </motion.div>

      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-red-deep/40 to-transparent" />
    </section>
  );
}
