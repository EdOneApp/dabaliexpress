"use client";
import { useEffect, useState } from "react";
import { isOpenNow, type Restaurant } from "@/lib/restaurants";

export function useNow(every = 60_000) {
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => {
    setNow(new Date());
    const id = setInterval(() => setNow(new Date()), every);
    return () => clearInterval(id);
  }, [every]);
  return now;
}

export default function OpenBadge({ r, className = "" }: { r: Restaurant; className?: string }) {
  const now = useNow();
  if (r.status === "ferme")
    return <span className={`inline-flex items-center gap-1.5 rounded-full bg-night/80 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wide text-white/80 ${className}`}>Fermé</span>;
  if (!now) return <span className={`inline-block h-6 w-20 rounded-full bg-night/10 ${className}`} />;
  const open = isOpenNow(r, now);
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-bold uppercase tracking-wide ${open ? "bg-leaf text-white" : "bg-night text-yellow"} ${className}`}>
      <i className={`h-1.5 w-1.5 rounded-full ${open ? "animate-pulse bg-white" : "bg-yellow"}`} />
      {open ? "Ouvert" : "Fermé à cette heure"}
    </span>
  );
}
