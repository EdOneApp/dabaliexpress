"use client";
import { useEffect, useRef } from "react";

/** Pastille jaune cerclée de rouge qui grossit sur les liens (souris uniquement). */
export default function Cursor() {
  const ref = useRef<HTMLDivElement>(null);
  const label = useRef<HTMLElement>(null);
  useEffect(() => {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const el = ref.current!;
    let x = innerWidth / 2, y = innerHeight / 2, cx = x, cy = y, raf = 0;
    const move = (e: PointerEvent) => {
      x = e.clientX;
      y = e.clientY;
      const t = e.target as HTMLElement;
      const tagged = t.closest?.("[data-cursor]") as HTMLElement | null;
      el.classList.toggle("label", !!tagged);
      el.classList.toggle("big", !tagged && !!t.closest?.("a,button,select,label"));
      if (label.current) label.current.textContent = tagged?.dataset.cursor ?? "";
    };
    const loop = () => {
      cx += (x - cx) * 0.22;
      cy += (y - cy) * 0.22;
      el.style.transform = `translate3d(${cx}px,${cy}px,0)`;
      raf = requestAnimationFrame(loop);
    };
    window.addEventListener("pointermove", move, { passive: true });
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", move);
    };
  }, []);
  return (
    <div ref={ref} className="dx-cursor" aria-hidden="true">
      <i ref={label} />
    </div>
  );
}
