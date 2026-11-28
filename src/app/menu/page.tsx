import type { Metadata } from "next";
import { Suspense } from "react";
import PageHeader from "@/components/ui/PageHeader";
import MenuBrowser from "@/components/menu/MenuBrowser";

export const metadata: Metadata = {
  title: "Menu · garba, foutou, placali, grillades, box",
  description: "Tout le menu Dabali Xpress avec photos et prix : petit-déjeuner ivoirien, plats du jour, grillades du soir, box familiale, bissap et dégué. Commande en ligne, confirmation WhatsApp.",
};

export default function MenuPage() {
  return (
    <>
      <PageHeader kicker="Plus de 12 plats chaque jour" title="le menu" accent="des dabasseurs" intro="Choisis, ajoute, confirme sur WhatsApp. Ton plat est prêt en 10 minutes maximum." image="/media/real/presentoir-sauces.jpg" />
      <Suspense>
        <MenuBrowser />
      </Suspense>
    </>
  );
}
