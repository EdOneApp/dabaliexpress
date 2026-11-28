import type { Metadata } from "next";
import Image from "next/image";
import { ArrowUpRight, Award } from "lucide-react";
import PageHeader from "@/components/ui/PageHeader";
import Reveal from "@/components/ui/Reveal";
import Timeline from "@/components/ui/Timeline";
import { PRESS } from "@/lib/restaurants";

export const metadata: Metadata = {
  title: "Notre histoire · fondateurs, dates clés, prix d'excellence",
  description: "Lancée le 1er septembre 2021 à Angré par Olivia Aggré (Akouba Angola) et Daniel Aggré, Dabali Xpress est la première chaîne de fast-food ivoirien. Dates clés, Prix d'Excellence 2023, revue de presse.",
};

const VALUES = [
  { t: "Fierté nationale", d: "Des plats d'ici, une marque d'ici, 150 emplois d'ici. Made in Côte d'Ivoire, et fier de l'être.", e: "🇨🇮" },
  { t: "Vitesse", d: "10 minutes maximum de la caisse à ton plateau. 5 minutes annoncées au lancement, on y travaille encore.", e: "⚡" },
  { t: "Hygiène", d: "Cuisine ouverte, comptoir vitré, process de fast-food international appliqués à nos sauces.", e: "🧼" },
  { t: "Prix doux", d: "Des menus de 1 000 à 4 500 FCFA : bien manger ne doit pas être un luxe.", e: "💛" },
];

export default function HistoirePage() {
  return (
    <>
      <PageHeader kicker="Depuis le 1er septembre 2021" title="notre" accent="histoire" intro="Sept ans à mûrir une idée simple : servir nos plats avec la rigueur et la vitesse d'un fast-food international." image="/media/real/anniversaire.jpg" />

      <section className="bg-cream py-20 md:py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 md:grid-cols-2 md:px-8">
          <Reveal className="relative">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[36px]">
              <Image src="/media/real/olivia.jpg" alt="Olivia Akouba Angola Aggré, fondatrice de Dabali Xpress" fill sizes="(max-width:768px) 100vw, 45vw" className="object-cover object-top" />
            </div>
            <span className="absolute -right-3 top-8 rotate-6 rounded-2xl bg-yellow px-4 py-2 dx-upper text-lg shadow-xl">Akouba Angola</span>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="font-hand text-2xl text-red">Les fondateurs</p>
            <h2 className="dx-title mt-1 text-[clamp(48px,6vw,92px)]">olivia &amp; daniel aggré</h2>
            <div className="mt-6 space-y-4 text-lg text-night/75">
              <p>
                <b>Olivia Aggré</b>, que tout Abidjan connaît sous le nom d&apos;<b>Akouba Angola</b>, porte l&apos;image de marque et le marketing. Sa communication en nouchi et en émojis a fait des
                clients une communauté : les Dabasseurs.
              </p>
              <p>
                <b>Daniel Aggré</b>, également promoteur du site d&apos;information financière Sika Finance, structure le modèle économique, la franchise et les levées de fonds.
              </p>
              <p>Le couple a mûri l&apos;idée pendant sept ans avant d&apos;ouvrir, le 1er septembre 2021, le premier restaurant à Cocody Angré les Oscars.</p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-night py-20 text-white md:py-28">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <h2 className="dx-title text-[clamp(48px,7vw,110px)]">
            les dates <span className="text-yellow">clés</span>
          </h2>
          <Timeline />
        </div>
      </section>

      <section className="dx-noise relative overflow-hidden bg-yellow py-20 md:py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 md:grid-cols-[auto_1fr] md:px-8">
          <Reveal className="relative mx-auto grid h-56 w-56 place-items-center rounded-full bg-red text-white shadow-[0_0_0_10px_#fff,0_0_0_14px_#e30a13] md:h-72 md:w-72">
            <div className="text-center">
              <Award className="mx-auto" size={48} />
              <p className="dx-title text-6xl">2023</p>
              <p className="dx-upper text-sm tracking-widest">Prix national d&apos;Excellence</p>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="dx-title text-[clamp(44px,6vw,92px)]">meilleur établissement de restauration</h2>
            <p className="mt-4 max-w-2xl text-lg text-night/80">
              Le 5 septembre 2023, deux ans à peine après l&apos;ouverture, Dabali Xpress reçoit le Prix national d&apos;Excellence du meilleur établissement de restauration de Côte d&apos;Ivoire. La même
              année, l&apos;enseigne signe sa première franchise et ouvre à Bouaké.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="bg-cream py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <h2 className="dx-title text-[clamp(48px,6vw,92px)]">ce qui nous fait avancer</h2>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {VALUES.map((v, i) => (
              <Reveal key={v.t} delay={i * 0.08} className="rounded-[28px] bg-white p-6 ring-1 ring-night/5">
                <span className="text-4xl">{v.e}</span>
                <p className="dx-upper mt-4 text-2xl">{v.t}</p>
                <p className="mt-2 text-night/65">{v.d}</p>
              </Reveal>
            ))}
          </div>

          <h2 className="dx-title mt-24 text-[clamp(44px,5vw,80px)]">revue de presse</h2>
          <ul className="mt-8 divide-y divide-night/10 border-y border-night/10">
            {PRESS.map((p) => (
              <li key={p.url}>
                <a href={p.url} target="_blank" rel="noreferrer" className="group flex items-center gap-4 py-5 transition-colors hover:text-red">
                  <span className="w-40 shrink-0 dx-upper text-sm text-night/50">{p.outlet}</span>
                  <span className="flex-1 text-lg font-semibold">{p.title}</span>
                  <span className="hidden text-sm text-night/50 sm:block">{p.date}</span>
                  <ArrowUpRight className="transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
