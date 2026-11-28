import Link from "next/link";

export default function NotFound() {
  return (
    <section className="dx-noise relative grid min-h-[100svh] place-items-center overflow-hidden bg-red px-5 text-center text-white">
      <div className="dx-dots-light absolute inset-0 opacity-40" />
      <div className="relative">
        <p className="dx-title dx-shadow text-[30vw] leading-none text-yellow md:text-[18vw]">404</p>
        <p className="dx-title text-5xl">ce plat n&apos;est pas au menu</p>
        <p className="mt-3 text-white/80">Mais il reste du garba, promis.</p>
        <Link href="/menu/" className="mt-8 inline-block rounded-full bg-yellow px-7 py-4 font-extrabold uppercase text-night">
          Voir le menu
        </Link>
      </div>
    </section>
  );
}
