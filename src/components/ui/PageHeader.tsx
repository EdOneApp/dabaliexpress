"use client";
import Image from "next/image";
import { motion } from "framer-motion";

export default function PageHeader({ kicker, title, accent, intro, image, children }: { kicker: string; title: string; accent?: string; intro?: string; image?: string; children?: React.ReactNode }) {
  return (
    <section className="dx-noise relative overflow-hidden bg-red pb-16 pt-36 text-white md:pb-24 md:pt-44">
      {image && (
        <>
          <Image src={image} alt="" fill priority sizes="100vw" className="object-cover opacity-30 mix-blend-multiply" />
          <div className="absolute inset-0 bg-gradient-to-r from-red via-red/85 to-red/40" />
        </>
      )}
      <div className="dx-dots-light absolute inset-0 opacity-40" />
      <svg className="dx-glow absolute inset-x-0 bottom-6 w-full opacity-80" viewBox="0 0 1440 120" preserveAspectRatio="none" aria-hidden="true">
        <path d="M-20 90 C 260 10, 520 120, 800 60 S 1260 10, 1460 70" fill="none" stroke="#ffd800" strokeWidth="4" strokeLinecap="round" />
      </svg>
      <div className="relative mx-auto max-w-7xl px-5 md:px-8">
        <motion.p initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} className="font-hand text-2xl text-yellow md:text-3xl">
          {kicker}
        </motion.p>
        <h1 className="dx-title dx-shadow mt-2 max-w-5xl text-[clamp(58px,10vw,150px)]">
          <span className="block overflow-hidden">
            <motion.span className="block" initial={{ y: "105%" }} animate={{ y: 0 }} transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}>
              {title}
            </motion.span>
          </span>
          {accent && (
            <span className="block overflow-hidden">
              <motion.span className="block text-yellow" initial={{ y: "105%" }} animate={{ y: 0 }} transition={{ duration: 0.9, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}>
                {accent}
              </motion.span>
            </span>
          )}
        </h1>
        {intro && (
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.35 }} className="mt-6 max-w-2xl text-lg text-white/90">
            {intro}
          </motion.p>
        )}
        {children}
      </div>
    </section>
  );
}
