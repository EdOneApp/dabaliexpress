import type { Metadata } from "next";
import Logo, { Mark } from "@/components/ui/Logo";
import PageHeader from "@/components/ui/PageHeader";

export const metadata: Metadata = { title: "Charte graphique", description: "Couleurs, typographies et logo de Dabali Xpress, relevés sur l'enseigne.", robots: { index: false } };

const COLORS = [
  { n: "Rouge Dabali", hex: "#E30A13", use: "Fond du logo, boutons, titres d'accent", cls: "bg-red text-white" },
  { n: "Jaune Xpress", hex: "#FFD800", use: "Lettrage du logo, appels à l'action, prix", cls: "bg-yellow text-night" },
  { n: "Blanc liseré", hex: "#FFFFFF", use: "Cuillère, fourchette, contour de l'ellipse", cls: "bg-white text-night ring-1 ring-night/10" },
  { n: "Braise", hex: "#6E0507", use: "Ombres portées, profondeur", cls: "bg-braise text-white" },
  { n: "Nuit", hex: "#160605", use: "Texte, sections sombres", cls: "bg-night text-white" },
  { n: "Attiéké", hex: "#FFF6E0", use: "Fond clair des pages", cls: "bg-cream text-night ring-1 ring-night/10" },
];

export default function ChartePage() {
  return (
    <>
      <PageHeader kicker="Relevée sur le logo et l'enseigne" title="charte" accent="graphique" intro="Aucune charte officielle n'est publiée : couleurs relevées à la pipette sur le logo, typographies choisies pour retrouver son lettrage gras, condensé et penché." />
      <section className="bg-cream py-20">
        <div className="mx-auto max-w-7xl space-y-16 px-5 md:px-8">
          <div className="grid gap-6 md:grid-cols-3">
            <div id="logo-red" className="grid aspect-[4/3] place-items-center rounded-[28px] bg-cream p-8 ring-1 ring-night/10">
              <Logo className="w-full" />
            </div>
            <div className="grid aspect-[4/3] place-items-center rounded-[28px] bg-night p-8">
              <Logo className="w-full" />
            </div>
            <div className="grid aspect-[4/3] place-items-center rounded-[28px] bg-yellow p-8">
              <Mark className="h-40 w-40" />
            </div>
          </div>
          <p className="text-sm text-night/60">Logo redessiné en vecteur d&apos;après l&apos;enseigne (ellipse rouge liserée de blanc, cuillère et fourchette croisées formant le X, lettrage jaune). À remplacer par le fichier source officiel.</p>
          <div>
            <h2 className="dx-title text-6xl">couleurs</h2>
            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {COLORS.map((c) => (
                <div key={c.hex} className={`rounded-[24px] p-6 ${c.cls}`}>
                  <p className="dx-upper text-2xl">{c.n}</p>
                  <p className="font-mono text-sm opacity-80">{c.hex}</p>
                  <p className="mt-6 text-sm opacity-80">{c.use}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            <div className="rounded-[24px] bg-white p-6 ring-1 ring-night/5">
              <p className="text-xs font-bold uppercase tracking-widest text-night/50">Titres · Barlow Condensed Black Italic</p>
              <p className="dx-title mt-3 text-7xl">dabasseur</p>
            </div>
            <div className="rounded-[24px] bg-white p-6 ring-1 ring-night/5">
              <p className="text-xs font-bold uppercase tracking-widest text-night/50">Texte · Outfit</p>
              <p className="mt-3 text-xl">Être servi vite et bien manger. Le fast-food à l&apos;ivoirienne, servi en 10 minutes.</p>
            </div>
            <div className="rounded-[24px] bg-white p-6 ring-1 ring-night/5">
              <p className="text-xs font-bold uppercase tracking-widest text-night/50">Accent · Caveat Brush</p>
              <p className="mt-3 font-hand text-5xl text-red">Commande vite !!!</p>
            </div>
          </div>
          <div>
            <h2 className="dx-title text-6xl">motifs</h2>
            <div className="mt-6 grid gap-4 md:grid-cols-3">
              <div className="dx-wax aspect-video rounded-[24px]" />
              <div className="dx-stripes aspect-video rounded-[24px]" />
              <div className="relative aspect-video overflow-hidden rounded-[24px] bg-night">
                <svg className="dx-glow absolute inset-x-0 top-1/3 w-full" viewBox="0 0 400 80" preserveAspectRatio="none">
                  <path d="M0 50 C 80 0, 160 80, 240 35 S 360 10, 400 45" fill="none" stroke="#ffd800" strokeWidth="4" strokeLinecap="round" />
                </svg>
                <p className="absolute bottom-4 left-4 text-sm text-white/70">La vague jaune des plafonds</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
