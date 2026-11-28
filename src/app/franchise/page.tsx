import type { Metadata } from "next";
import Image from "next/image";
import { BadgeCheck, ChefHat, GraduationCap, LineChart, Megaphone, Truck } from "lucide-react";
import PageHeader from "@/components/ui/PageHeader";
import Reveal from "@/components/ui/Reveal";
import WaForm from "@/components/ui/WaForm";

export const metadata: Metadata = {
  title: "Franchise · ouvrir un restaurant Dabali Xpress",
  description: "Devenez franchisé Dabali Xpress, premier fast-food ivoirien primé : concept éprouvé, formation, approvisionnement, marketing. Objectif 20 restaurants en 3 ans avec la Compagnie des Investisseurs Africains.",
};

const PERKS = [
  { icon: BadgeCheck, t: "Une marque qui a fait ses preuves", d: "Prix national d'Excellence 2023, une communauté de Dabasseurs, une notoriété construite sur les réseaux." },
  { icon: ChefHat, t: "Des recettes standardisées", d: "Fiches techniques, process de cuisine et de service pensés pour servir en 10 minutes, partout pareil." },
  { icon: GraduationCap, t: "Formation de vos équipes", d: "Cuisine, caisse, hygiène et accueil : vos équipes sont formées avant l'ouverture et suivies ensuite." },
  { icon: Truck, t: "Approvisionnement", d: "Sauces, épices et fournisseurs référencés pour garantir le goût Dabali à Abidjan comme à Bouaké." },
  { icon: Megaphone, t: "Marketing national", d: "Campagnes, réseaux sociaux, chaîne WhatsApp et lancement de votre restaurant portés par l'enseigne." },
  { icon: LineChart, t: "Un réseau qui grandit", d: "1 milliard FCFA levé auprès de la CIA en janvier 2024 pour viser 20 restaurants en 3 ans." },
];

const STEPS = ["Candidature en ligne", "Rencontre avec l'équipe", "Étude de l'emplacement", "Signature du contrat", "Formation et travaux", "Ouverture 🎉"];

export default function FranchisePage() {
  return (
    <>
      <PageHeader kicker="Investisseurs, entrepreneurs" title="ouvre ton" accent="dabali xpress" intro="Le fast-food à l'ivoirienne cherche ses prochains partenaires, à Abidjan, à l'intérieur du pays et au-delà." image="/media/real/inauguration-caisse.jpg">
        <a href="#candidature" className="mt-8 inline-flex rounded-full bg-yellow px-7 py-4 font-extrabold uppercase text-night shadow-[0_10px_0_-2px_#6e0507]">
          Déposer ma candidature
        </a>
      </PageHeader>

      <section className="bg-cream py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <div className="grid gap-4 md:grid-cols-4">
            {[
              ["2021", "lancement à Angré"],
              ["2", "franchises ouvertes (Palm Club, Bouaké)"],
              ["1 Md", "FCFA levés auprès de la CIA"],
              ["20", "restaurants visés en 3 ans"],
            ].map(([n, l], i) => (
              <Reveal key={l} delay={i * 0.06} className={`rounded-[28px] p-6 ${i === 2 ? "bg-red text-white" : "bg-white ring-1 ring-night/5"}`}>
                <p className={`dx-title text-6xl ${i === 2 ? "text-yellow" : "text-red"}`}>{n}</p>
                <p className="mt-1 font-semibold">{l}</p>
              </Reveal>
            ))}
          </div>

          <h2 className="dx-title mt-24 text-[clamp(48px,6vw,96px)]">
            ce qu&apos;on t&apos;apporte
          </h2>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {PERKS.map((p, i) => (
              <Reveal key={p.t} delay={(i % 3) * 0.08} className="group rounded-[28px] bg-white p-7 ring-1 ring-night/5 transition-colors hover:bg-night hover:text-white">
                <span className="grid h-14 w-14 place-items-center rounded-2xl bg-yellow text-night">
                  <p.icon />
                </span>
                <p className="dx-upper mt-5 text-2xl leading-tight">{p.t}</p>
                <p className="mt-2 opacity-70">{p.d}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-night py-20 text-white md:py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 md:grid-cols-2 md:px-8">
          <div>
            <h2 className="dx-title text-[clamp(48px,6vw,96px)]">
              le parcours <span className="text-yellow">franchisé</span>
            </h2>
            <ol className="mt-8 space-y-3">
              {STEPS.map((s, i) => (
                <Reveal key={s} delay={i * 0.06}>
                  <li className="flex items-center gap-4 rounded-2xl bg-white/5 p-4 ring-1 ring-white/10">
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-red dx-upper text-lg">{i + 1}</span>
                    <span className="text-lg font-semibold">{s}</span>
                  </li>
                </Reveal>
              ))}
            </ol>
          </div>
          <Reveal className="relative aspect-[4/5] overflow-hidden rounded-[36px]">
            <Image src="/media/real/palm-facade-2.jpg" alt="Dabali Xpress Palm Club, première franchise" fill sizes="(max-width:768px) 100vw, 45vw" className="object-cover" />
            <span className="absolute bottom-4 left-4 rounded-2xl bg-yellow px-4 py-2 dx-upper text-night">Palm Club · 1re franchise</span>
          </Reveal>
        </div>
      </section>

      <section id="candidature" className="scroll-mt-24 bg-cream py-20 md:py-28">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 md:grid-cols-[1fr_1.4fr] md:px-8">
          <div>
            <p className="font-hand text-2xl text-red">Formulaire investisseur</p>
            <h2 className="dx-title mt-1 text-[clamp(48px,6vw,92px)]">parlons de ton projet</h2>
            <p className="mt-4 text-night/70">
              Les conditions détaillées (droit d&apos;entrée, redevances, surface, apport) sont transmises après un premier échange. Ta candidature arrive directement à l&apos;équipe développement.
            </p>
          </div>
          <div className="rounded-[32px] bg-white p-6 ring-1 ring-night/5 md:p-8">
            <WaForm
              title="Candidature franchise Dabali Xpress"
              fields={[
                { name: "nom", label: "Nom et prénom", required: true },
                { name: "tel", label: "Téléphone", type: "tel", required: true },
                { name: "email", label: "E-mail", type: "email" },
                { name: "ville", label: "Ville visée", required: true, placeholder: "Abidjan, San-Pédro, Dakar…" },
                { name: "apport", label: "Apport disponible", type: "select", options: ["Moins de 25 M FCFA", "25 à 50 M FCFA", "50 à 100 M FCFA", "Plus de 100 M FCFA"] },
                { name: "local", label: "Local", type: "select", options: ["J'ai déjà un local", "Je cherche un local", "Station-service / centre commercial"] },
                { name: "profil", label: "Votre profil et votre projet", type: "textarea", placeholder: "Expérience, délai, motivation…" },
              ]}
            />
          </div>
        </div>
      </section>
    </>
  );
}
