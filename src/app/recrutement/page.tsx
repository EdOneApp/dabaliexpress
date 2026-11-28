import type { Metadata } from "next";
import Image from "next/image";
import { MapPin } from "lucide-react";
import PageHeader from "@/components/ui/PageHeader";
import Reveal from "@/components/ui/Reveal";
import WaForm from "@/components/ui/WaForm";

export const metadata: Metadata = {
  title: "Recrutement · rejoindre l'équipe Dabali Xpress",
  description: "Cuisiniers, équipiers, caissiers, livreurs, managers : rejoignez les 150 collaborateurs de Dabali Xpress. Offres et candidature spontanée.",
};

const JOBS = [
  { t: "Cuisinier·ère sauces et grill", where: "Yopougon", type: "CDI", d: "Tu maîtrises la sauce graine, le kédjenou et le braisé ? On t'attend en cuisine." },
  { t: "Équipier·ère polyvalent·e", where: "Riviera 2", type: "CDD 6 mois", d: "Service au comptoir, préparation, propreté. Le sourire et la vitesse, c'est toi." },
  { t: "Caissier·ère", where: "Aéroport FHB", type: "CDI", d: "Accueil des voyageurs, encaissement, bornes de commande. Anglais apprécié." },
  { t: "Livreur·se à moto", where: "Cocody / Bingerville", type: "Temps plein", d: "Permis A, bonne connaissance d'Abidjan, sens du service." },
  { t: "Manager de restaurant", where: "Abidjan", type: "CDI", d: "Tu pilotes une équipe de 20 à 30 personnes et tu tiens la promesse des 10 minutes." },
];

export default function RecrutementPage() {
  return (
    <>
      <PageHeader kicker="150 collaborateurs et ça continue" title="rejoins les" accent="dabali boys & girls" intro="Chaque nouveau restaurant crée une trentaine d'emplois. Le prochain, c'est peut-être le tien." image="/media/real/inauguration-caisse.jpg" />
      <section className="bg-cream py-20 md:py-28">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 md:px-8 lg:grid-cols-[1.3fr_1fr]">
          <div>
            <h2 className="dx-title text-[clamp(44px,5vw,80px)]">offres du moment</h2>
            <p className="mt-2 text-sm text-night/50">Exemples d&apos;offres pour la démonstration : la liste réelle est mise à jour par l&apos;équipe RH.</p>
            <ul className="mt-8 space-y-3">
              {JOBS.map((j, i) => (
                <Reveal key={j.t} delay={i * 0.05}>
                  <li className="group rounded-[24px] bg-white p-5 ring-1 ring-night/5 transition-all hover:-translate-y-0.5 hover:ring-2 hover:ring-red">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <p className="dx-upper text-2xl">{j.t}</p>
                      <span className="rounded-full bg-yellow px-3 py-1 text-xs font-extrabold uppercase">{j.type}</span>
                    </div>
                    <p className="mt-1 inline-flex items-center gap-1 text-sm font-semibold text-red">
                      <MapPin size={14} /> {j.where}
                    </p>
                    <p className="mt-2 text-night/65">{j.d}</p>
                  </li>
                </Reveal>
              ))}
            </ul>
          </div>
          <div className="lg:sticky lg:top-28 lg:self-start">
            <div className="relative mb-5 aspect-[16/10] overflow-hidden rounded-[28px]">
              <Image src="/media/photos/chef.jpg" alt="En cuisine" fill sizes="(max-width:768px) 100vw, 40vw" className="object-cover" />
            </div>
            <div className="rounded-[28px] bg-night p-6 text-white md:p-8">
              <p className="dx-title text-4xl text-yellow">candidature</p>
              <p className="mb-6 mt-1 text-white/70">Pour une offre ou en spontané.</p>
              <WaForm
                dark
                title="Candidature Dabali Xpress"
                fields={[
                  { name: "nom", label: "Nom et prénom", required: true },
                  { name: "tel", label: "Téléphone", type: "tel", required: true },
                  { name: "poste", label: "Poste", type: "select", required: true, options: [...JOBS.map((j) => `${j.t} · ${j.where}`), "Candidature spontanée"] },
                  { name: "exp", label: "Ton expérience", type: "textarea", placeholder: "Où as-tu travaillé ? Depuis quand ?" },
                ]}
                submit="Postuler sur WhatsApp"
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
