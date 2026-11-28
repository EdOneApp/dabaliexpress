"use client";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { TIMELINE } from "@/lib/restaurants";

export default function Timeline() {
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 70%", "end 60%"] });
  const h = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);
  return (
    <ol ref={ref} className="relative mt-14 space-y-10 pl-10 md:pl-0">
      <div className="absolute bottom-0 left-3 top-0 w-1 rounded-full bg-white/10 md:left-1/2 md:-translate-x-1/2" />
      <motion.div style={{ height: h }} className="absolute left-3 top-0 w-1 rounded-full bg-yellow shadow-[0_0_20px_#ffd800] md:left-1/2 md:-translate-x-1/2" />
      {TIMELINE.map((t, i) => (
        <motion.li
          key={t.date}
          initial={{ opacity: 0, x: i % 2 ? 40 : -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className={`relative md:grid md:grid-cols-2 md:gap-16 ${i % 2 ? "" : "md:[&>div]:col-start-2"}`}
        >
          <span className="absolute -left-[34px] top-2 h-5 w-5 rounded-full border-4 border-night bg-red md:left-1/2 md:-translate-x-1/2" />
          <div className={`rounded-[24px] bg-white/5 p-6 ring-1 ring-white/10 ${i % 2 ? "md:text-right" : ""}`}>
            <p className="dx-upper text-yellow">{t.date}</p>
            <p className="dx-title mt-1 text-4xl">{t.title.toLowerCase()}</p>
            <p className="mt-2 text-white/70">{t.text}</p>
          </div>
        </motion.li>
      ))}
    </ol>
  );
}
