"use client";
import { create } from "zustand";
import { persist } from "zustand/middleware";
import { DRINKS, dish } from "./menu";

export type CartLine = {
  key: string;
  dishId: string;
  qty: number;
  side?: string;
  drink?: string;
  note?: string;
};

export type Mode = "emporter" | "livraison" | "sur-place";

type CartState = {
  lines: CartLine[];
  restaurant: string | null;
  mode: Mode;
  drawer: boolean;
  bump: number;
  add: (l: Omit<CartLine, "key" | "qty"> & { qty?: number }) => void;
  setQty: (key: string, qty: number) => void;
  remove: (key: string) => void;
  clear: () => void;
  setRestaurant: (slug: string | null) => void;
  setMode: (m: Mode) => void;
  open: (v: boolean) => void;
};

export const useCart = create<CartState>()(
  persist(
    (set) => ({
      lines: [],
      restaurant: null,
      mode: "emporter",
      drawer: false,
      bump: 0,
      add: ({ qty = 1, ...l }) =>
        set((s) => {
          const key = [l.dishId, l.side ?? "", l.drink ?? "", l.note ?? ""].join("|");
          const found = s.lines.find((x) => x.key === key);
          const lines = found ? s.lines.map((x) => (x.key === key ? { ...x, qty: x.qty + qty } : x)) : [...s.lines, { ...l, key, qty }];
          return { lines, bump: s.bump + 1 };
        }),
      setQty: (key, qty) => set((s) => ({ lines: qty <= 0 ? s.lines.filter((x) => x.key !== key) : s.lines.map((x) => (x.key === key ? { ...x, qty } : x)) })),
      remove: (key) => set((s) => ({ lines: s.lines.filter((x) => x.key !== key) })),
      clear: () => set({ lines: [] }),
      setRestaurant: (restaurant) => set({ restaurant }),
      setMode: (mode) => set({ mode }),
      open: (drawer) => set({ drawer }),
    }),
    { name: "dabali-cart", partialize: (s) => ({ lines: s.lines, restaurant: s.restaurant, mode: s.mode }) },
  ),
);

export function linePrice(l: CartLine) {
  const d = dish(l.dishId);
  const drink = DRINKS.find((x) => x.id === l.drink)?.price ?? 0;
  return ((d?.price ?? 0) + drink) * l.qty;
}

export function cartTotal(lines: CartLine[]) {
  return lines.reduce((s, l) => s + linePrice(l), 0);
}

export function cartCount(lines: CartLine[]) {
  return lines.reduce((s, l) => s + l.qty, 0);
}
