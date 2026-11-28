import type { Metadata } from "next";
import Checkout from "@/components/order/Checkout";

export const metadata: Metadata = {
  title: "Ma commande · confirmation WhatsApp",
  description: "Finalise ta commande Dabali Xpress : restaurant, mode de retrait, heure souhaitée, récapitulatif et confirmation sur WhatsApp.",
  robots: { index: false },
};

export default function CommandePage() {
  return <Checkout />;
}
