"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Bike, Check, ChevronRight, MessageCircle, Minus, Plus, ShoppingBag, Store, Trash2, Utensils } from "lucide-react";
import { cartTotal, linePrice, useCart, type Mode } from "@/lib/cart";
import { DRINKS, dish } from "@/lib/menu";
import { RESTAURANTS, isOpenNow, restaurant } from "@/lib/restaurants";
import { fcfa, waLink } from "@/lib/site";
import Nearest from "@/components/ui/Nearest";

const MODES: { id: Mode; label: string; icon: typeof Store; hint: string }[] = [
  { id: "emporter", label: "À emporter", icon: ShoppingBag, hint: "Je passe récupérer" },
  { id: "livraison", label: "Livraison", icon: Bike, hint: "Frais selon la zone" },
  { id: "sur-place", label: "Sur place", icon: Utensils, hint: "Je mange au resto" },
];
const PAY = ["Espèces à la livraison", "Orange Money", "MTN MoMo", "Moov Money", "Wave"];

function orderNumber(slug: string) {
  const d = new Date();
  const code = slug.slice(0, 3).toUpperCase();
  const ymd = `${String(d.getFullYear()).slice(2)}${String(d.getMonth() + 1).padStart(2, "0")}${String(d.getDate()).padStart(2, "0")}`;
  return `DX-${code}-${ymd}-${Math.floor(1000 + Math.random() * 9000)}`;
}

export default function Checkout() {
  const { lines, restaurant: slug, mode, setRestaurant, setMode, setQty, remove, clear } = useCart();
  const [hydrated, setHydrated] = useState(false);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [when, setWhen] = useState("Dès que possible");
  const [pay, setPay] = useState(PAY[0]);
  const [sent, setSent] = useState<string | null>(null);
  const [touched, setTouched] = useState(false);
  useEffect(() => setHydrated(true), []);

  const r = slug ? restaurant(slug) : undefined;
  const total = cartTotal(lines);
  const number = useMemo(() => orderNumber(slug ?? "dbx"), [slug]);
  const errors = {
    restaurant: !r || r.status === "ferme",
    cart: lines.length === 0,
    name: name.trim().length < 2,
    phone: phone.replace(/\D/g, "").length < 8,
    address: mode === "livraison" && address.trim().length < 5,
  };
  const valid = !Object.values(errors).some(Boolean);

  const message = useMemo(() => {
    if (!r) return "";
    const items = lines
      .map((l) => {
        const d = dish(l.dishId)!;
        const extra = [l.side, DRINKS.find((x) => x.id === l.drink)?.label, l.note].filter(Boolean).join(", ");
        return `• ${l.qty} × ${d.name}${extra ? ` (${extra})` : ""} : ${fcfa(linePrice(l))}`;
      })
      .join("\n");
    return [
      `🍽️ *Nouvelle commande Dabali Xpress*`,
      `N° *${number}*`,
      `Restaurant : ${r.short}`,
      ``,
      items,
      ``,
      `*Total : ${fcfa(total)}*${mode === "livraison" ? " (+ frais de livraison)" : ""}`,
      `Mode : ${MODES.find((m) => m.id === mode)!.label}`,
      `Heure souhaitée : ${when}`,
      `Nom : ${name.trim()}`,
      `Téléphone : ${phone.trim()}`,
      mode === "livraison" ? `Adresse : ${address.trim()}` : "",
      `Paiement : ${pay}`,
      ``,
      `Merci de me confirmer le délai 🙏`,
    ]
      .filter((x, i, a) => x !== "" || a[i - 1] !== "")
      .join("\n");
  }, [r, lines, number, total, mode, when, name, phone, address, pay]);

  function send() {
    setTouched(true);
    if (!valid || !r) return;
    window.open(waLink(message, r.whatsapp), "_blank", "noopener");
    setSent(number);
    window.__lenis?.scrollTo(0, { immediate: true });
    window.scrollTo(0, 0);
  }

  if (!hydrated) return <div className="min-h-screen bg-cream" />;

  if (sent)
    return (
      <section className="dx-noise relative grid min-h-[100svh] place-items-center overflow-hidden bg-red px-5 pt-28 text-center text-white">
        <div className="dx-dots-light absolute inset-0 opacity-40" />
        <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="relative max-w-xl">
          <span className="mx-auto grid h-24 w-24 place-items-center rounded-full bg-yellow text-night">
            <Check size={48} strokeWidth={3} />
          </span>
          <h1 className="dx-title dx-shadow mt-6 text-7xl md:text-8xl">c&apos;est parti !</h1>
          <p className="mt-4 text-lg text-white/90">
            Ta commande <b className="text-yellow">{sent}</b> est prête dans WhatsApp. Envoie le message : {r?.short} te confirme le délai dans la foulée.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <a href={waLink(message, r?.whatsapp)} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full bg-leaf px-6 py-4 font-bold">
              <MessageCircle size={18} /> Rouvrir WhatsApp
            </a>
            <button
              type="button"
              onClick={() => {
                clear();
                setSent(null);
              }}
              className="rounded-full bg-yellow px-6 py-4 font-extrabold uppercase text-night"
            >
              Nouvelle commande
            </button>
          </div>
        </motion.div>
      </section>
    );


  return (
    <section className="bg-cream pb-28 pt-32 md:pt-40">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <p className="font-hand text-2xl text-red">4 étapes, 1 minute</p>
        <h1 className="dx-title text-[clamp(56px,9vw,130px)]">ma commande</h1>

        <div className="mt-8 grid gap-6 lg:grid-cols-[1.3fr_1fr]">
          <div className="space-y-5">
            <Step n={1} title="Ton restaurant" done={!errors.restaurant}>
              <div className="grid gap-2 sm:grid-cols-2">
                {RESTAURANTS.filter((x) => x.status !== "ferme").map((x) => {
                  const open = isOpenNow(x);
                  return (
                    <button
                      key={x.slug}
                      type="button"
                      onClick={() => setRestaurant(x.slug)}
                      className={`flex items-center gap-3 rounded-2xl p-2 text-left transition-all ${slug === x.slug ? "bg-red text-white" : "bg-sand hover:ring-2 hover:ring-red"}`}
                    >
                      <span className="relative h-12 w-12 shrink-0 overflow-hidden rounded-xl">
                        <Image src={x.photo} alt="" fill sizes="48px" className="object-cover" />
                      </span>
                      <span className="min-w-0">
                        <b className="block truncate">{x.short}</b>
                        <span className={`text-xs ${slug === x.slug ? "text-white/80" : "text-night/55"}`}>{open ? "● Ouvert" : "○ Fermé à cette heure"}</span>
                      </span>
                    </button>
                  );
                })}
              </div>
              <div className="mt-4">
                <Nearest />
              </div>
              {touched && errors.restaurant && <p className="mt-3 text-sm font-semibold text-red">Choisis un restaurant.</p>}
            </Step>

            <Step n={2} title="Ton panier" done={!errors.cart}>
              {lines.length === 0 ? (
                <div className="rounded-2xl bg-sand p-6 text-center">
                  <p>Ton panier est vide.</p>
                  <Link href="/menu/" className="mt-3 inline-flex items-center gap-1 rounded-full bg-red px-5 py-3 font-bold text-white">
                    Choisir mes plats <ChevronRight size={16} />
                  </Link>
                </div>
              ) : (
                <ul className="divide-y divide-night/10">
                  {lines.map((l) => {
                    const d = dish(l.dishId)!;
                    return (
                      <li key={l.key} className="flex items-center gap-3 py-3">
                        <span className="relative h-14 w-14 shrink-0 overflow-hidden rounded-xl">
                          <Image src={d.image} alt="" fill sizes="56px" className="object-cover" />
                        </span>
                        <span className="min-w-0 flex-1">
                          <b className="block truncate">{d.name}</b>
                          <span className="block truncate text-xs text-night/55">{[l.side, DRINKS.find((x) => x.id === l.drink)?.label, l.note].filter(Boolean).join(" · ")}</span>
                        </span>
                        <span className="flex items-center rounded-full bg-sand">
                          <button type="button" className="grid h-8 w-8 place-items-center" onClick={() => setQty(l.key, l.qty - 1)} aria-label="Moins">
                            <Minus size={14} />
                          </button>
                          <span className="w-5 text-center text-sm font-bold">{l.qty}</span>
                          <button type="button" className="grid h-8 w-8 place-items-center" onClick={() => setQty(l.key, l.qty + 1)} aria-label="Plus">
                            <Plus size={14} />
                          </button>
                        </span>
                        <span className="hidden w-24 text-right font-bold sm:block">{fcfa(linePrice(l))}</span>
                        <button type="button" onClick={() => remove(l.key)} className="text-night/40 hover:text-red" aria-label={`Retirer ${d.name}`}>
                          <Trash2 size={16} />
                        </button>
                      </li>
                    );
                  })}
                  <li className="pt-3">
                    <Link href="/menu/" className="text-sm font-bold text-red">
                      + Ajouter d&apos;autres plats
                    </Link>
                  </li>
                </ul>
              )}
            </Step>

            <Step n={3} title="Retrait et coordonnées" done={!errors.name && !errors.phone && !errors.address}>
              <div className="grid grid-cols-3 gap-2">
                {MODES.map((m) => (
                  <button key={m.id} type="button" onClick={() => setMode(m.id)} className={`rounded-2xl p-3 text-center transition-all ${mode === m.id ? "bg-night text-yellow" : "bg-sand"}`}>
                    <m.icon className="mx-auto" size={22} />
                    <b className="mt-1 block text-sm">{m.label}</b>
                    <span className={`block text-[11px] ${mode === m.id ? "text-white/60" : "text-night/50"}`}>{m.hint}</span>
                  </button>
                ))}
              </div>
              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="dx-label" htmlFor="c-name">
                    Nom
                  </label>
                  <input id="c-name" className="dx-field" value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" placeholder="Ton prénom" />
                  {touched && errors.name && <p className="mt-1 text-xs font-semibold text-red">Indique ton nom.</p>}
                </div>
                <div>
                  <label className="dx-label" htmlFor="c-phone">
                    Téléphone
                  </label>
                  <input id="c-phone" className="dx-field" value={phone} onChange={(e) => setPhone(e.target.value)} autoComplete="tel" inputMode="tel" placeholder="07 00 00 00 00" />
                  {touched && errors.phone && <p className="mt-1 text-xs font-semibold text-red">Numéro invalide.</p>}
                </div>
                <AnimatePresence>
                  {mode === "livraison" && (
                    <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} className="sm:col-span-2">
                      <label className="dx-label" htmlFor="c-addr">
                        Adresse de livraison
                      </label>
                      <input id="c-addr" className="dx-field" value={address} onChange={(e) => setAddress(e.target.value)} autoComplete="street-address" placeholder="Commune, quartier, repère" />
                      {touched && errors.address && <p className="mt-1 text-xs font-semibold text-red">Indique ton adresse.</p>}
                    </motion.div>
                  )}
                </AnimatePresence>
                <div>
                  <label className="dx-label" htmlFor="c-when">
                    Heure souhaitée
                  </label>
                  <select id="c-when" className="dx-field" value={when} onChange={(e) => setWhen(e.target.value)}>
                    {["Dès que possible", "Dans 30 min", "Dans 1 h", "12h00", "12h30", "13h00", "19h00", "19h30", "20h00", "20h30"].map((t) => (
                      <option key={t}>{t}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="dx-label" htmlFor="c-pay">
                    Paiement
                  </label>
                  <select id="c-pay" className="dx-field" value={pay} onChange={(e) => setPay(e.target.value)}>
                    {PAY.map((p) => (
                      <option key={p}>{p}</option>
                    ))}
                  </select>
                </div>
              </div>
            </Step>
          </div>

          <aside className="lg:sticky lg:top-28 lg:self-start">
            <div className="overflow-hidden rounded-[28px] bg-night text-white">
              <div className="dx-wax relative p-6">
                <div className="absolute inset-0 bg-red/85" />
                <div className="relative flex items-center justify-between">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-widest text-yellow">Récapitulatif</p>
                    <p className="dx-upper text-2xl">{number}</p>
                  </div>
                  <span className="grid h-12 w-12 place-items-center rounded-full bg-yellow dx-upper text-xl text-night">4</span>
                </div>
              </div>
              <div className="space-y-2 p-6 text-sm">
                <Row k="Restaurant" v={r?.short ?? "—"} />
                <Row k="Mode" v={MODES.find((m) => m.id === mode)!.label} />
                <Row k="Heure" v={when} />
                <Row k="Paiement" v={pay} />
                <Row k="Articles" v={String(lines.reduce((s, l) => s + l.qty, 0))} />
                <div className="!mt-5 flex items-end justify-between border-t border-white/15 pt-4">
                  <span className="text-white/70">Total</span>
                  <span className="dx-upper text-4xl text-yellow">{fcfa(total)}</span>
                </div>
                {mode === "livraison" && <p className="text-xs text-white/60">+ frais de livraison selon la zone, confirmés par le restaurant.</p>}
              </div>
              <div className="p-6 pt-0">
                <button type="button" onClick={send} className="flex w-full items-center justify-center gap-2 rounded-full bg-leaf py-4 font-extrabold uppercase tracking-wide text-white shadow-[0_8px_0_-2px_#0b5a2e] transition-transform active:translate-y-1">
                  <MessageCircle size={20} /> Confirmer sur WhatsApp
                </button>
                {touched && !valid && <p className="mt-3 text-center text-xs font-semibold text-yellow">Il manque une info dans les étapes ci-contre.</p>}
                <details className="mt-4 text-xs text-white/60">
                  <summary className="cursor-pointer font-semibold text-white/80">Aperçu du message</summary>
                  <pre className="mt-2 whitespace-pre-wrap rounded-xl bg-white/5 p-3 font-sans">{message || "Choisis un restaurant."}</pre>
                </details>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}

function Step({ n, title, done, children }: { n: number; title: string; done: boolean; children: React.ReactNode }) {
  return (
    <div className="rounded-[28px] bg-white p-5 ring-1 ring-night/5 md:p-7">
      <div className="mb-5 flex items-center gap-3">
        <span className={`grid h-10 w-10 place-items-center rounded-full dx-upper text-xl ${done ? "bg-leaf text-white" : "bg-red text-white"}`}>{done ? <Check size={18} /> : n}</span>
        <h2 className="dx-upper text-2xl">{title}</h2>
      </div>
      {children}
    </div>
  );
}

function Row({ k, v }: { k: string; v: string }) {
  return (
    <div className="flex justify-between gap-4">
      <span className="text-white/60">{k}</span>
      <b className="text-right">{v}</b>
    </div>
  );
}
