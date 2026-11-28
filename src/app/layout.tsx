import type { Metadata, Viewport } from "next";
import { Barlow_Condensed, Outfit, Caveat_Brush } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/layout/SmoothScroll";
import Loader from "@/components/layout/Loader";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import MusicDock from "@/components/layout/MusicDock";
import Cursor from "@/components/layout/Cursor";
import CartDrawer from "@/components/order/CartDrawer";
import CartFab from "@/components/order/CartFab";
import { BRAND } from "@/lib/site";
import { RESTAURANTS } from "@/lib/restaurants";

const barlow = Barlow_Condensed({ subsets: ["latin"], weight: ["600", "700", "800", "900"], style: ["normal", "italic"], variable: "--font-barlow", display: "swap" });
const outfit = Outfit({ subsets: ["latin"], weight: ["300", "400", "500", "600", "700", "800"], variable: "--font-outfit", display: "swap" });
const caveat = Caveat_Brush({ subsets: ["latin"], weight: "400", variable: "--font-caveat", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(BRAND.site),
  title: {
    default: "Dabali Xpress · Le fast-food à l'ivoirienne, servi en 10 minutes",
    template: "%s · Dabali Xpress",
  },
  description:
    "Dabali Xpress, première chaîne de fast-food de plats ivoiriens et africains : garba, foutou, placali, alloco, poulet Makô… servis en 10 minutes. Commandez en ligne, confirmation sur WhatsApp. Angré, Riviera 2, Palm Club, Bingerville, aéroport, Yopougon, Bouaké.",
  keywords: ["fast-food ivoirien", "garba Abidjan", "Dabali Xpress", "restaurant ivoirien Cocody", "attiéké poulet", "foutou Abidjan", "franchise restauration Côte d'Ivoire", "Dabasseurs"],
  openGraph: { type: "website", locale: "fr_CI", siteName: BRAND.name, images: ["/og.jpg"] },
  icons: { icon: "/brand/dabali-mark.svg", apple: "/brand/apple-touch-icon.png" },
};

export const viewport: Viewport = { themeColor: "#e30a13" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: BRAND.name,
    slogan: BRAND.tagline,
    url: BRAND.site,
    email: BRAND.email,
    telephone: BRAND.phoneIntl,
    foundingDate: "2021-09-01",
    founders: [{ "@type": "Person", name: "Olivia Aggré (Akouba Angola)" }, { "@type": "Person", name: "Daniel Aggré" }],
    subOrganization: RESTAURANTS.filter((r) => r.status !== "ferme").map((r) => ({
      "@type": "FastFoodRestaurant",
      name: r.name,
      servesCuisine: ["Ivoirienne", "Africaine"],
      priceRange: "1 000 – 20 000 FCFA",
      address: { "@type": "PostalAddress", streetAddress: r.address, addressLocality: r.city, addressCountry: "CI" },
      geo: { "@type": "GeoCoordinates", latitude: r.lat, longitude: r.lng },
      url: `${BRAND.site}/restaurants/${r.slug}/`,
    })),
  };
  return (
    <html lang="fr" className={`${barlow.variable} ${outfit.variable} ${caveat.variable}`}>
      <body className="font-sans">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <SmoothScroll />
        <Loader />
        <Navbar />
        <main>{children}</main>
        <Footer />
        <CartFab />
        <CartDrawer />
        <MusicDock />
        <Cursor />
      </body>
    </html>
  );
}
