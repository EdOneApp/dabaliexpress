"use client";
import Link from "next/link";
import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, MapPin, Timer } from "lucide-react";

const HeroScene = dynamic(() => import("@/components/three/HeroScene"), { ssr: false });

const WORDS = ["garba", "foutou", "placali", "alloco", "kédjenou", "choukouya"];

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const scroll = useRef(0);
  const [mobile, setMobile] = useState(false);
  const [w, setW] = useState(0);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const yTitle = useTransform(scrollYProgress, [0, 1], ["0%", "-30%"]);
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  useEffect(() => scrollYProgress.on("change", (v) => (scroll.current = v)), [scrollYProgress]);
  useEffect(() => {
    setMobile(window.innerWidth < 768);
    const id = setInterval(() => setW((x) => (x + 1) % WORDS.length), 1900);
    return () => clearInterval(id);
  }, []);

  return (
    <section ref={ref} className="dx-noise relative min-h-[100svh] overflow-hidden bg-red text-white">
      <div className="dx-dots-light absolute inset-0 opacity-50" />
      <div className="absolute -right-[20vw] top-[10%] h-[80vmax] w-[80vmax] rounded-full bg-[radial-gradient(circle,rgba(255,216,0,.5),transparent_60%)] blur-3xl" />
      <svg className="dx-glow absolute inset-x-0 top-[22%] w-full opacity-90" viewBox="0 0 1440 160" preserveAspectRatio="none" aria-hidden="true">
        <path d="M-20 110 C 220 20, 470 160, 760 80 S 1230 0, 1460 90" fill="none" stroke="#ffd800" strokeWidth="4" strokeLinecap="round" />
      </svg>

      {/* Assiette 3D */}
      <div className="absolute inset-x-0 -bottom-[4%] top-[56%] md:left-[38%] md:top-[6%] md:bottom-0">
        <HeroScene scroll={scroll} mobile={mobile} />
      </div>

      <motion.div style={{ y: yTitle, opacity: fade }} className="pointer-events-none relative z-10 mx-auto flex min-h-[100svh] max-w-7xl flex-col px-5 pb-10 pt-36 md:justify-center md:px-8 md:pt-28">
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
          <span className="relative inline-block min-w-[5.5ch] font-bold text-yellow">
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

      {/* Pastilles flottantes */}
      <motion.div
        initial={{ scale: 0, rotate: -30 }}
        animate={{ scale: 1, rotate: -8 }}
        transition={{ delay: 0.9, type: "spring" }}
        className="absolute right-4 top-28 z-10 hidden md:right-10 md:top-32 md:block"
      >
        <div className="relative grid h-36 w-36 place-items-center">
          <svg viewBox="0 0 200 200" className="absolute inset-0 animate-spin-slow">
            <defs>
              <path id="circ" d="M100,100 m-78,0 a78,78 0 1,1 156,0 a78,78 0 1,1 -156,0" />
            </defs>
            <circle cx="100" cy="100" r="98" fill="#160605" />
            <text fill="#ffd800" fontSize="17" fontWeight="800" letterSpacing="3.4" fontFamily="var(--font-barlow)">
              <textPath href="#circ">MADE IN CÔTE D&apos;IVOIRE • PRIX D&apos;EXCELLENCE 2023 •</textPath>
            </text>
          </svg>
          <span className="relative text-4xl">🇨🇮</span>
        </div>
      </motion.div>
      <motion.div
        initial={{ opacity: 0, x: 30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 1.1 }}
        className="absolute bottom-8 right-4 z-10 flex items-center gap-3 rounded-2xl bg-white/95 p-3 pr-5 text-night shadow-2xl md:bottom-14 md:right-12"
      >
        <span className="grid h-12 w-12 place-items-center rounded-xl bg-red text-white">
          <Timer size={22} />
        </span>
        <span className="leading-tight">
          <b className="dx-upper block text-2xl">10 min</b>
          <span className="text-xs text-night/60">de la caisse à ton plateau</span>
        </span>
      </motion.div>
      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-red-deep/40 to-transparent" />
    </section>
  );
}
