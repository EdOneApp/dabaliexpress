import type { Metadata } from "next";
import { Mail, MessageCircle, Phone } from "lucide-react";
import PageHeader from "@/components/ui/PageHeader";
import WaForm from "@/components/ui/WaForm";
import { BRAND } from "@/lib/site";
import { RESTAURANTS } from "@/lib/restaurants";

export const metadata: Metadata = {
  title: "Contact · standard, WhatsApp, e-mail",
  description: "Contactez Dabali Xpress : standard 25 22 01 87 60, commande WhatsApp 07 67 76 76 76, info@dabalixpress.com. Siège à Cocody Angré les Oscars.",
};

export default function ContactPage() {
  const cards = [
    { icon: MessageCircle, k: "Commande WhatsApp", v: BRAND.whatsapp, href: `https://wa.me/${BRAND.whatsappIntl}`, cls: "bg-leaf text-white" },
    { icon: Phone, k: "Standard", v: BRAND.phone, href: `tel:${BRAND.phoneIntl}`, cls: "bg-red text-white" },
    { icon: Mail, k: "E-mail", v: BRAND.email, href: `mailto:${BRAND.email}`, cls: "bg-yellow text-night" },
  ];
  return (
    <>
      <PageHeader kicker="On te répond vite, forcément" title="on se" accent="parle ?" intro={`Siège : ${BRAND.hq}.`} image="/media/real/angre-comptoir.jpg" />
      <section className="bg-cream py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <div className="grid gap-4 md:grid-cols-3">
            {cards.map((c) => (
              <a key={c.k} href={c.href} className={`group rounded-[28px] p-7 transition-transform hover:-translate-y-1 ${c.cls}`}>
                <c.icon size={28} />
                <p className="mt-6 text-sm font-bold uppercase tracking-widest opacity-80">{c.k}</p>
                <p className="dx-upper mt-1 break-all text-3xl">{c.v}</p>
              </a>
            ))}
          </div>
          <div className="mt-12 grid gap-10 lg:grid-cols-[1.3fr_1fr]">
            <div className="rounded-[32px] bg-white p-6 ring-1 ring-night/5 md:p-8">
              <h2 className="dx-title text-5xl">écris-nous</h2>
              <p className="mb-6 mt-1 text-night/60">Une question, un événement, une réclamation ? Ton message arrive sur WhatsApp ou par e-mail.</p>
              <WaForm
                title="Message depuis le site Dabali Xpress"
                fields={[
                  { name: "nom", label: "Nom", required: true },
                  { name: "tel", label: "Téléphone", type: "tel", required: true },
                  { name: "sujet", label: "Sujet", type: "select", options: ["Question", "Commande groupée / événement", "Réclamation", "Partenariat", "Presse"] },
                  { name: "resto", label: "Restaurant concerné", type: "select", options: ["Aucun en particulier", ...RESTAURANTS.filter((r) => r.status !== "ferme").map((r) => r.short)] },
                  { name: "msg", label: "Message", type: "textarea", required: true },
                ]}
              />
            </div>
            <div className="space-y-4">
              <div className="relative aspect-square overflow-hidden rounded-[32px] ring-1 ring-night/10">
                <iframe title="Siège Dabali Xpress" src="https://maps.google.com/maps?q=Dabali%20Xpress%20Angr%C3%A9%20les%20Oscars%20Cocody&z=15&output=embed" className="absolute inset-0 h-full w-full" loading="lazy" />
              </div>
              <div className="rounded-[28px] bg-night p-6 text-white">
                <p className="dx-upper text-yellow">Réseaux</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {BRAND.socials.map((s) => (
                    <a key={s.label} href={s.url} target="_blank" rel="noreferrer" className="rounded-full bg-white/10 px-4 py-2 font-semibold hover:bg-yellow hover:text-night">
                      {s.label}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
