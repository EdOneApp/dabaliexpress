"use client";
import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { AnimatePresence, motion } from "framer-motion";

const LoaderScene = dynamic(() => import("@/components/three/LoaderScene"), { ssr: false });

const DURATION = 3800;
const PHASES = ["On allume le feu", "On pile le foutou", "On dresse le garba", "Ta commande arrive", "C'est prêt, Dabasseur !"];

export default function Loader() {
  const [show, setShow] = useState(true);
  const [pct, setPct] = useState(0);
  const progress = useRef(0);

  useEffect(() => {
    let seen = false;
    try {
      seen = !!sessionStorage.getItem("dx-loaded");
    } catch {}
    if (seen) {
      setShow(false);
      window.dispatchEvent(new Event("dx:loaded"));
      return;
    }
    document.documentElement.style.overflow = "hidden";
    let raf = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / DURATION);
      progress.current = t;
      setPct(Math.round((1 - Math.pow(1 - t, 2)) * 100));
      if (t < 1) raf = requestAnimationFrame(tick);
      else
        setTimeout(() => {
          setShow(false);
          try {
            sessionStorage.setItem("dx-loaded", "1");
          } catch {}
          document.documentElement.style.overflow = "";
          window.dispatchEvent(new Event("dx:loaded"));
        }, 450);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  const phase = PHASES[Math.min(PHASES.length - 1, Math.floor((pct / 100) * PHASES.length))];
  // Chrono 00:00 → 10:00 : la promesse « servi en 10 minutes »
  const secs = Math.round((pct / 100) * 600);
  const chrono = `${String(Math.floor(secs / 60)).padStart(2, "0")}:${String(secs % 60).padStart(2, "0")}`;

  return (
    <AnimatePresence>
      {show && (
        <motion.div key="loader" className="dx-noise fixed inset-0 z-[200] overflow-hidden bg-red text-white" exit={{ opacity: 0, transition: { delay: 0.95, duration: 0.2 } }}>
          <div className="dx-dots-light absolute inset-0 opacity-60 [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]" />
          <div className="absolute left-1/2 top-[42%] h-[90vmin] w-[90vmin] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(255,216,0,.45),transparent_60%)] blur-2xl" />
          {/* Vague jaune lumineuse, comme les plafonds des restaurants */}
          <svg className="dx-glow absolute inset-x-0 top-[12%] w-full" viewBox="0 0 1440 120" preserveAspectRatio="none" aria-hidden="true">
            <path d="M0 80 C 240 10, 420 120, 720 60 S 1200 10, 1440 70" fill="none" stroke="#ffd800" strokeWidth="5" strokeLinecap="round" />
          </svg>
          <div className="absolute inset-0">
            <LoaderScene progress={progress} />
          </div>

          <div className="pointer-events-none absolute left-6 top-6 md:left-10 md:top-8">
            <span className="dx-upper text-sm tracking-[0.3em] text-yellow">Premier fast-food à l&apos;ivoirienne</span>
          </div>
          <div className="pointer-events-none absolute right-6 top-6 hidden text-right md:right-10 md:top-8 md:block">
            <span className="dx-upper text-sm tracking-[0.3em] text-white/80">Made in Côte d&apos;Ivoire</span>
          </div>

          <div className="pointer-events-none absolute inset-x-0 bottom-[7vh] flex flex-col items-center px-6">
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: pct > 62 ? 1 : 0, y: pct > 62 ? 0 : 20 }}
              className="dx-title dx-shadow-red text-center text-[clamp(54px,9vw,120px)] text-yellow"
            >
              dabali xpress
            </motion.p>
            <div className="mt-5 w-[min(82vw,440px)]">
              <div className="mb-2 flex items-end justify-between">
                <span className="text-[11px] font-semibold uppercase tracking-[0.25em] text-white/80">{phase}</span>
                <span className="dx-upper text-4xl tabular-nums text-white">
                  {chrono}
                  <span className="ml-1 text-sm text-yellow">min</span>
                </span>
              </div>
              <div className="relative h-[8px] overflow-hidden rounded-full bg-black/25">
                <div className="dx-stripes absolute inset-y-0 left-0 rounded-full" style={{ width: `${pct}%` }} />
              </div>
              <p className="mt-2 text-center font-hand text-xl text-yellow-soft">Servi en 10 minutes maximum</p>
            </div>
          </div>

          {["#ffd800", "#ffffff", "#160605"].map((c, i) => (
            <motion.div
              key={c}
              className="absolute inset-0"
              style={{ background: c, clipPath: "ellipse(0% 0% at 50% 50%)" }}
              initial={false}
              exit={{ clipPath: ["ellipse(0% 0% at 50% 50%)", "ellipse(90% 75% at 50% 50%)", "ellipse(90% 75% at 50% 50%)"], opacity: [1, 1, 0] }}
              transition={{ duration: 1.05, delay: i * 0.09, ease: [0.87, 0, 0.13, 1], times: [0, 0.6, 1] }}
            />
          ))}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
