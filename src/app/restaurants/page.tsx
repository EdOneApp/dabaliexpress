import type { Metadata } from "next";
import PageHeader from "@/components/ui/PageHeader";
import RestaurantsMap from "@/components/restaurants/RestaurantsMap";

export const metadata: Metadata = {
  title: "Nos restaurants · Angré, Riviera 2, Palm Club, Bingerville, aéroport, Yopougon, Bouaké",
  description: "Tous les restaurants Dabali Xpress sur la carte : adresses, horaires, téléphones, itinéraire et commande WhatsApp. Fast-food ivoirien à Cocody, Bingerville, Port-Bouët, Yopougon et Bouaké.",
};

export default function RestaurantsPage() {
  return (
    <>
      <PageHeader kicker="Trouve ton Dabali" title="nos" accent="restaurants" intro="Abidjan et Bouaké. Ouvert ou fermé en temps réel, itinéraire, appel et commande WhatsApp en un geste." image="/media/real/palm-facade.jpg" />
      <RestaurantsMap />
    </>
  );
}
