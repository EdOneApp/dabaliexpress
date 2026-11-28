"use client";
import Image from "next/image";
import Link from "next/link";
import { useLayoutEffect, useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight, Bike, Check, MessageCircle, ShoppingBag, Store, UtensilsCrossed } from "lucide-react";
import { FEATURED, MENU, CATEGORIES } from "@/lib/menu";
import { RESTAURANTS, PRESS } from "@/lib/restaurants";
import { BRAND, fcfa } from "@/lib/site";
import DishCard from "@/components/menu/DishCard";
import Counter from "@/components/ui/Counter";
import Reveal, { SplitWords } from "@/components/ui/Reveal";
import Nearest from "@/components/ui/Nearest";
import OpenBadge from "@/components/ui/OpenBadge";

gsap.registerPlugin(ScrollTrigger);

export function Ticker({ items, dark = false }: { items: string[]; dark?: boolean }) {
  const row = [...items, ...items];
  return (
    <div className={`relative z-10 -my-1 overflow-hidden py-4 ${dark ? "bg-night text-yellow" : "bg-yellow text-night"}`}>
      <div className="flex w-max animate-marquee items-center gap-8 whitespace-nowrap">
        {row.map((t, i) => (
          <span key={i} className="flex items-center gap-8 dx-title text-[clamp(30px,4.4vw,64px)]">
            {t}
            <svg viewBox="0 0 40 40" className={`h-8 w-8 ${dark ? "text-red" : "text-red"}`} aria-hidden="true">
              <circle cx="20" cy="20" r="18" fill="currentColor" />
              <path d="M13 12l14 16M27 12L13 28" stroke="#fff" strokeWidth="4" strokeLinecap="round" />
            </svg>
          </span>
        ))}
      </div>
    </div>
  );
}

export function Stats() {
  const items = [
    { n: 10, s: " min", l: "maximum pour être servi" },
    { n: 12, s: "+", l: "plats chaque jour, grill le soir" },
    { n: 150, s: "", l: "collaborateurs, fierté ivoirienne" },
    { n: 1, s: " Md", l: "FCFA levés pour grandir" },
  ];
  return (
    <section className="relative bg-cream py-20 md:py-28">
      <div className="dx-dots absolute inset-0 opacity-40" />
      <div className="relative mx-auto max-w-7xl px-5 md:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-[1.15fr_1fr]">
          <Reveal>
            <p className="font-hand text-2xl text-red">Le concept</p>
            <h2 className="dx-title mt-1 text-[clamp(48px,7vw,104px)]">
              <SplitWords text="les plats de chez nous," />
              <span className="text-red">
                <SplitWords text="la vitesse du fast-food" delay={0.2} />
              </span>
            </h2>
            <p className="mt-6 max-w-2xl text-lg text-night/70">
              Foutou, placali, garba, alloco, sauces… servis comme dans un fast-food moderne : rapidement, avec une hygiène irréprochable et à prix accessible. Le nom vient du nouchi : chez nous,
              <b> « dabali »</b>, c&apos;est la restauration rapide. Nos clients ? Ce sont les <b>Dabasseurs</b>.
            </p>
          </Reveal>
          <Reveal delay={0.15} className="relative mx-auto w-full max-w-[560px]">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[40px] shadow-[0_40px_80px_-40px_rgba(110,5,7,.7)] md:rotate-[2deg]">
              <Image src="/media/real/presentoir-sauces.jpg" alt="Les sauces du jour au comptoir Dabali Xpress" fill sizes="(max-width:1024px) 90vw, 40vw" className="object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-night/60 via-transparent to-transparent" />
              <p className="absolute bottom-5 left-5 right-5 font-hand text-3xl leading-tight text-yellow">Les sauces du jour, au comptoir</p>
            </div>
            <Image
              src="/media/cut/foutou.webp"
              alt="Foutou et sauce"
              width={726}
              height={703}
              sizes="260px"
              className="absolute -left-3 -top-10 w-[46%] animate-float drop-shadow-[0_30px_30px_rgba(70,0,0,.45)] md:-left-16"
            />
            <span className="absolute -right-3 top-[38%] rotate-6 rounded-2xl bg-yellow px-4 py-3 dx-upper text-lg leading-none text-night shadow-xl md:-right-8">
              hygiène
              <br />
              irréprochable
            </span>
          </Reveal>
        </div>
        <div className="mt-14 grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-5">
          {items.map((it, i) => (
            <Reveal key={it.l} delay={i * 0.08} className={`relative overflow-hidden rounded-[28px] p-6 md:p-8 ${i % 2 ? "bg-night text-white" : "bg-red text-white"}`}>
              <p className="dx-title whitespace-nowrap text-[clamp(44px,5.4vw,84px)] text-yellow">
                <Counter to={it.n} suffix={it.s} />
              </p>
              <p className="mt-2 text-sm text-white/80 md:text-base">{it.l}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Featured() {
  const wrap = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const dishes = FEATURED.map((id) => MENU.find((d) => d.id === id)!);

  useLayoutEffect(() => {
    if (!wrap.current || !track.current) return;
    const mm = gsap.matchMedia();
    mm.add("(min-width: 1024px)", () => {
      const dist = () => track.current!.scrollWidth - window.innerWidth + 64;
      const tw = gsap.to(track.current, {
        x: () => -dist(),
        ease: "none",
        scrollTrigger: { trigger: wrap.current, start: "top top", end: () => `+=${dist()}`, pin: true, scrub: 0.8, invalidateOnRefresh: true },
      });
      return () => tw.kill();
    });
    return () => mm.revert();
  }, []);

  return (
    <section ref={wrap} className="relative overflow-hidden bg-night py-20 text-white lg:flex lg:h-screen lg:items-center lg:py-0">
      <div className="dx-dots-light absolute inset-0 opacity-30" />
      <div ref={track} className="relative flex flex-col gap-6 px-5 md:px-8 lg:flex-row lg:items-center lg:gap-8 lg:pl-[6vw]">
        <div className="shrink-0 lg:w-[34vw]">
          <p className="font-hand text-2xl text-yellow">Les chouchous des Dabasseurs</p>
          <h2 className="dx-title mt-1 text-[clamp(56px,7.5vw,120px)]">
            nos plats <span className="text-red">vedettes</span>
          </h2>
          <p className="mt-5 max-w-md text-white/70">Clique sur un plat, choisis ton accompagnement et ta boisson. On s&apos;occupe du reste.</p>
          <Link href="/menu/" className="mt-7 inline-flex items-center gap-2 rounded-full bg-yellow px-6 py-4 font-extrabold uppercase text-night">
            Tout le menu <ArrowRight size={18} />
          </Link>
        </div>
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:flex lg:gap-6">
          {dishes.map((d, i) => (
            <div key={d.id} className="lg:w-[330px] lg:shrink-0" style={{ transform: `rotate(${i % 2 ? 1.5 : -1.5}deg)` }}>
              <DishCard dish={d} index={i} size="lg" />
            </div>
          ))}
          <Link
            href="/menu/"
            className="dx-wax relative grid min-h-[300px] place-items-center overflow-hidden rounded-[28px] lg:w-[300px] lg:shrink-0"
            data-cursor="Menu"
          >
            <span className="absolute inset-0 bg-red/70" />
            <span className="relative text-center">
              <span className="dx-title block text-6xl text-yellow">+{MENU.length - dishes.length}</span>
              <span className="dx-upper mt-2 block text-xl">autres plats</span>
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}

export function Categories() {
  return (
    <section className="bg-yellow py-16 md:py-20">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 className="dx-title text-[clamp(44px,6vw,88px)]">qu&apos;est-ce qu&apos;on mange ?</h2>
          <p className="font-hand text-2xl text-red">De 7h du matin au grill du soir</p>
        </div>
        <div className="mt-10 grid grid-cols-2 gap-3 md:grid-cols-5">
          {CATEGORIES.map((c, i) => {
            const first = MENU.find((d) => d.category === c.id)!;
            return (
              <Reveal key={c.id} delay={i * 0.06}>
                <Link href={`/menu/?cat=${c.id}`} className="group relative block aspect-[3/4] overflow-hidden rounded-[28px] bg-night" data-cursor="Voir">
                  <Image src={first.image} alt={c.label} fill sizes="(max-width:768px) 50vw, 20vw" className="object-cover opacity-80 transition-transform duration-700 group-hover:scale-110" />
                  <div className="absolute inset-0 bg-gradient-to-t from-night via-night/20 to-transparent" />
                  <div className="absolute inset-x-4 bottom-4 text-white">
                    <span className="text-3xl">{c.emoji}</span>
                    <p className="dx-upper text-2xl leading-none">{c.label}</p>
                    <p className="mt-1 text-xs text-white/70">{c.hint}</p>
                  </div>
                </Link>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function Decor() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y1 = useTransform(scrollYProgress, [0, 1], ["10%", "-18%"]);
  const y2 = useTransform(scrollYProgress, [0, 1], ["-6%", "14%"]);
  const y3 = useTransform(scrollYProgress, [0, 1], ["18%", "-10%"]);
  const shots = [
    { src: "/media/real/comptoir-damier.jpg", alt: "Comptoir de présentation des plats", cls: "col-span-7 row-span-2 aspect-[4/3]", y: y1 },
    { src: "/media/real/neon.jpg", alt: "Mur végétal et néon Dabali Xpress", cls: "col-span-5 aspect-square", y: y2 },
    { src: "/media/real/livreur.jpg", alt: "Livreur Dabali Xpress", cls: "col-span-5 aspect-square", y: y3 },
    { src: "/media/real/bingerville-mur.jpg", alt: "I love Bingerville, restaurant de Bingerville", cls: "col-span-6 aspect-[4/3]", y: y2 },
    { src: "/media/real/buffet.jpg", alt: "Plats du jour au comptoir", cls: "col-span-6 aspect-[4/3]", y: y1 },
  ];
  return (
    <section ref={ref} className="relative overflow-hidden bg-cream py-24 md:py-32">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 md:grid-cols-12 md:px-8">
        <Reveal className="md:col-span-4 md:pt-10">
          <p className="font-hand text-2xl text-red">Chez Dabali, pour de vrai</p>
          <h2 className="dx-title mt-1 text-[clamp(48px,6vw,92px)]">un décor ultramoderne</h2>
          <p className="mt-5 text-night/70">
            Comptoir de présentation des plats, bornes de commande, murs végétaux et néons : chaque restaurant a été pensé pour que tu manges ivoirien dans un cadre qui en jette.
          </p>
          <ul className="mt-6 space-y-2 font-semibold">
            {["Hygiène irréprochable, cuisine ouverte", "Bornes de commande à Riviera 2", "Salon VIP de 20 places à l'aéroport", "Livraison à moto"].map((t) => (
              <li key={t} className="flex items-center gap-2">
                <span className="grid h-6 w-6 place-items-center rounded-full bg-red text-white">
                  <Check size={14} />
                </span>
                {t}
              </li>
            ))}
          </ul>
          <p className="mt-8 text-xs text-night/45">Photos : restaurants Dabali Xpress (pages publiques de l&apos;enseigne et de la presse).</p>
        </Reveal>
        <div className="grid grid-cols-12 gap-3 md:col-span-8 md:gap-4">
          {shots.map((s) => (
            <motion.div key={s.src} style={{ y: s.y }} className={`relative overflow-hidden rounded-[24px] shadow-xl ${s.cls}`}>
              <Image src={s.src} alt={s.alt} fill sizes="(max-width:768px) 60vw, 35vw" className="object-cover" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function HowTo() {
  const steps = [
    { icon: Store, t: "Choisis ton resto", d: "Sur la carte ou par géolocalisation." },
    { icon: UtensilsCrossed, t: "Remplis ton panier", d: "Accompagnement, boisson, quantités." },
    { icon: Bike, t: "Emporter, livraison ou sur place", d: "Ton nom, ton numéro, l'heure qui t'arrange." },
    { icon: MessageCircle, t: "Confirme sur WhatsApp", d: "Le resto valide et te donne le délai." },
  ];
  return (
    <section className="dx-noise relative overflow-hidden bg-red py-24 text-white md:py-32">
      <div className="dx-dots-light absolute inset-0 opacity-40" />
      <div className="relative mx-auto max-w-7xl px-5 md:px-8">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <h2 className="dx-title dx-shadow text-[clamp(52px,7.5vw,120px)]">
            commande vite <span className="text-yellow">!!!</span>
          </h2>
          <p className="max-w-sm text-white/85">Pas d&apos;appli à télécharger, pas de compte à créer. Ta commande arrive directement sur le WhatsApp du restaurant.</p>
        </div>
        <ol className="mt-14 grid gap-4 md:grid-cols-4">
          {steps.map((s, i) => (
            <Reveal key={s.t} delay={i * 0.1}>
              <li className="relative h-full rounded-[28px] bg-white p-6 text-night">
                <span className="dx-title absolute -top-6 right-4 text-7xl text-yellow drop-shadow-[3px_3px_0_#160605]">{i + 1}</span>
                <span className="grid h-14 w-14 place-items-center rounded-2xl bg-night text-yellow">
                  <s.icon size={24} />
                </span>
                <p className="dx-upper mt-5 text-2xl leading-tight">{s.t}</p>
                <p className="mt-2 text-night/65">{s.d}</p>
              </li>
            </Reveal>
          ))}
        </ol>
        <div className="mt-10 flex flex-wrap items-center gap-4">
          <Link href="/menu/" className="inline-flex items-center gap-2 rounded-full bg-yellow px-7 py-4 font-extrabold uppercase text-night shadow-[0_10px_0_-2px_#6e0507]">
            <ShoppingBag size={18} /> Je commande
          </Link>
          <p className="text-sm text-white/80">Paiement à la livraison ou Mobile Money : Orange, MTN, Moov, Wave.</p>
        </div>
      </div>
    </section>
  );
}

export function RestaurantsTeaser() {
  const open = RESTAURANTS.filter((r) => r.status !== "ferme");
  return (
    <section className="bg-cream py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="grid gap-8 md:grid-cols-2 md:items-end">
          <div>
            <p className="font-hand text-2xl text-red">Abidjan, Bouaké… et bientôt chez toi</p>
            <h2 className="dx-title mt-1 text-[clamp(52px,7vw,110px)]">
              {open.length} restos, <span className="text-red">1 seule promesse</span>
            </h2>
          </div>
          <div className="md:justify-self-end">
            <Nearest />
          </div>
        </div>
        <div className="no-scrollbar -mx-5 mt-12 flex snap-x gap-4 overflow-x-auto px-5 pb-4 md:mx-0 md:grid md:grid-cols-4 md:overflow-visible md:px-0">
          {open.map((r, i) => (
            <Reveal key={r.slug} delay={(i % 4) * 0.06} className="w-[78vw] shrink-0 snap-start sm:w-[46vw] md:w-auto">
              <Link href={`/restaurants/${r.slug}/`} className="group block overflow-hidden rounded-[28px] bg-white ring-1 ring-night/5" data-cursor="Fiche">
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image src={r.photo} alt={r.name} fill sizes="(max-width:768px) 80vw, 25vw" className="object-cover transition-transform duration-700 group-hover:scale-110" />
                  {r.badge && <span className="absolute left-3 top-3 rounded-full bg-yellow px-3 py-1 text-[11px] font-extrabold uppercase text-night">{r.badge}</span>}
                </div>
                <div className="p-4">
                  <p className="dx-upper text-2xl leading-none">{r.short}</p>
                  <p className="mt-1 truncate text-sm text-night/60">{r.address}</p>
                  <div className="mt-3 flex items-center justify-between">
                    <OpenBadge r={r} />
                    <span className="text-xs font-semibold text-night/50">{r.hoursLabel}</span>
                  </div>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Founders() {
  return (
    <section className="relative overflow-hidden bg-night py-24 text-white md:py-32">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 md:grid-cols-2 md:px-8">
        <Reveal className="relative">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[36px] md:rotate-[-2deg]">
            <Image src="/media/real/fondateurs.jpg" alt="Olivia et Daniel Aggré, fondateurs de Dabali Xpress" fill sizes="(max-width:768px) 100vw, 45vw" className="object-cover object-[60%_30%]" />
          </div>
          <div className="absolute -bottom-6 -right-2 rotate-3 rounded-3xl bg-yellow p-5 text-night shadow-2xl md:-right-8">
            <p className="dx-title text-5xl">7 ans</p>
            <p className="text-sm font-semibold">à mûrir l&apos;idée avant de se lancer</p>
          </div>
        </Reveal>
        <Reveal delay={0.15}>
          <p className="font-hand text-2xl text-yellow">Notre histoire</p>
          <h2 className="dx-title mt-1 text-[clamp(48px,6vw,96px)]">
            un couple, <span className="text-red">un rêve</span> made in CI
          </h2>
          <blockquote className="mt-6 border-l-4 border-red pl-5 text-xl leading-relaxed text-white/90">
            Olivia Aggré, alias <b>Akouba Angola</b>, à l&apos;image et au marketing. Daniel Aggré, aussi promoteur de Sika Finance. Ensemble, ils ont lancé le 1er septembre 2021 la première chaîne de fast-food
            dédiée aux plats ivoiriens et africains.
          </blockquote>
          <Link href="/histoire/" className="mt-8 inline-flex items-center gap-2 rounded-full border-2 border-yellow px-6 py-3 font-bold text-yellow hover:bg-yellow hover:text-night">
            Toute l&apos;histoire <ArrowRight size={18} />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}

export function Press() {
  return (
    <section className="border-y-4 border-night bg-yellow py-10">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <p className="dx-upper text-center text-sm tracking-[0.3em]">On parle de nous</p>
        <div className="mt-5 flex flex-wrap items-center justify-center gap-x-10 gap-y-3">
          {Array.from(new Set(PRESS.map((p) => p.outlet))).map((o) => (
            <span key={o} className="dx-title text-3xl opacity-80 md:text-4xl">
              {o.toLowerCase()}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

export function FranchiseTeaser() {
  return (
    <section className="relative overflow-hidden bg-cream py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="dx-noise relative overflow-hidden rounded-[40px] bg-red p-8 text-white md:p-16">
          <div className="dx-wax absolute -right-20 -top-20 h-80 w-80 rotate-12 rounded-full opacity-40" />
          <div className="relative grid gap-10 md:grid-cols-2 md:items-end">
            <div>
              <p className="font-hand text-2xl text-yellow">Investisseurs, entrepreneurs</p>
              <h2 className="dx-title dx-shadow mt-1 text-[clamp(52px,7vw,110px)]">ouvre ton dabali</h2>
              <p className="mt-5 max-w-lg text-white/90">
                Un concept primé, une marque que les Ivoiriens adorent et un fonds d&apos;investissement de 1 milliard FCFA à bord. Objectif : 20 restaurants en 3 ans. Il y a une place pour toi.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-3">
              {[
                ["2", "franchises déjà ouvertes"],
                ["20", "restaurants visés en 3 ans"],
                ["1 Md", "FCFA levés en 2024"],
                ["2023", "Prix national d'Excellence"],
              ].map(([n, l]) => (
                <div key={l} className="rounded-3xl bg-white/10 p-5 backdrop-blur">
                  <p className="dx-title text-5xl text-yellow">{n}</p>
                  <p className="text-sm text-white/85">{l}</p>
                </div>
              ))}
              <Link href="/franchise/" className="col-span-2 flex items-center justify-between rounded-full bg-yellow px-6 py-4 font-extrabold uppercase text-night">
                Devenir franchisé <ArrowRight size={18} />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function WhatsAppCTA() {
  const top = MENU.find((d) => d.id === "box-familiale")!;
  return (
    <section className="bg-cream pb-24">
      <div className="mx-auto grid max-w-7xl items-center gap-8 px-5 md:grid-cols-[1.2fr_1fr] md:px-8">
        <Reveal>
          <h2 className="dx-title text-[clamp(44px,6vw,88px)]">
            rejoins la <span className="text-leaf">chaîne whatsapp</span>
          </h2>
          <p className="mt-4 max-w-xl text-night/70">Menu du jour, offres exclusives, nouveaux restaurants : les Dabasseurs l&apos;apprennent en premier. Ce week-end, la Box familiale est à {fcfa(top.price)}.</p>
          <a href={`https://wa.me/${BRAND.whatsappIntl}`} target="_blank" rel="noreferrer" className="mt-7 inline-flex items-center gap-3 rounded-full bg-leaf px-7 py-4 font-extrabold uppercase text-white shadow-[0_10px_0_-2px_#0b5a2e]">
            <MessageCircle size={20} /> {BRAND.whatsapp}
          </a>
        </Reveal>
        <Reveal delay={0.1} className="relative aspect-square overflow-hidden rounded-[40px]">
          <Image src="/media/real/poulet-dabali-stand.jpg" alt="Lancement du Poulet Dabali Makô" fill sizes="(max-width:768px) 100vw, 40vw" className="object-cover" />
          <div className="absolute bottom-4 left-4 rounded-2xl bg-yellow px-4 py-3 text-night">
            <p className="dx-upper text-xl leading-none">Poulet Dabali Makô</p>
            <p className="text-xs">la nouveauté qui fait parler</p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
