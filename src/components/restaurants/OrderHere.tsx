"use client";
import Link from "next/link";
import { useCart } from "@/lib/cart";

export default function OrderHere({ slug, label }: { slug: string; label: string }) {
  const setRestaurant = useCart((s) => s.setRestaurant);
  return (
    <Link href="/menu/" onClick={() => setRestaurant(slug)} className="mt-2 block rounded-full bg-red py-4 text-center font-extrabold uppercase text-white shadow-[0_8px_0_-2px_#6e0507]">
      Commander à {label}
    </Link>
  );
}
