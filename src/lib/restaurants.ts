export type Status = "ouvert" | "ferme" | "a-confirmer";

export type Hours = { open: number; close: number; weekendOpen?: number } | null;

export type Restaurant = {
  slug: string;
  name: string;
  short: string;
  commune: string;
  city: "Abidjan" | "Bouaké";
  address: string;
  phones: string[];
  whatsapp: string;
  hours: Hours;
  hoursLabel: string;
  status: Status;
  statusNote: string;
  since: string;
  lat: number;
  lng: number;
  franchise?: boolean;
  badge?: string;
  photo: string;
  gallery: string[];
  query: string;
  seo: string;
};

/**
 * Liste tirée du brief (Baab, Sika Finance, Abidjan.net, Facebook).
 * Chaque statut, numéro et horaire reste à confirmer avec Dabali Xpress avant la mise en ligne.
 */
export const RESTAURANTS: Restaurant[] = [
  {
    slug: "angre-les-oscars",
    name: "Dabali Xpress Angré les Oscars",
    short: "Angré les Oscars",
    commune: "Cocody",
    city: "Abidjan",
    address: "503 BPR 114, Cocody Angré les Oscars",
    phones: ["07 67 76 76 76"],
    whatsapp: "2250767767676",
    hours: { open: 7, close: 22, weekendOpen: 8 },
    hoursLabel: "7h – 22h (8h le week-end)",
    status: "ouvert",
    statusNote: "Premier restaurant et siège",
    since: "Sept. 2021",
    lat: 5.3985,
    lng: -3.9905,
    badge: "Le tout premier",
    photo: "/media/real/angre-comptoir.jpg",
    gallery: ["/media/real/angre-plats.jpg", "/media/real/buffet.jpg", "/media/real/comptoir-damier.jpg"],
    query: "Dabali Xpress Angré les Oscars Cocody Abidjan",
    seo: "fast-food ivoirien Angré, garba Cocody Angré",
  },
  {
    slug: "riviera-2",
    name: "Dabali Xpress Riviera 2",
    short: "Riviera 2",
    commune: "Cocody",
    city: "Abidjan",
    address: "Rond-point de la Riviera 2, derrière la station Total",
    phones: ["07 02 16 16 94", "07 02 14 72 72"],
    whatsapp: "2250767767676",
    hours: { open: 11, close: 22 },
    hoursLabel: "11h – 22h",
    status: "ouvert",
    statusNote: "4 caisses et 2 bornes de commande",
    since: "Mai 2022",
    lat: 5.3555,
    lng: -3.9735,
    badge: "Bornes de commande",
    photo: "/media/real/riviera-salle.jpg",
    gallery: ["/media/real/riviera-mur-vegetal.jpg", "/media/real/riviera-banquettes.jpg", "/media/real/riviera-fresque.jpg", "/media/real/riviera-salle-2.jpg"],
    query: "Dabali Xpress Riviera 2 Abidjan",
    seo: "fast-food ivoirien Riviera, attiéké poulet Riviera 2",
  },
  {
    slug: "palm-club",
    name: "Dabali Xpress Palm Club",
    short: "Cocody Palm Club",
    commune: "Cocody",
    city: "Abidjan",
    address: "Station Petro Ivoire, Palm Club, Cocody Saint-Jacques",
    phones: ["25 22 01 87 60"],
    whatsapp: "2250767767676",
    hours: { open: 11, close: 22 },
    hoursLabel: "11h – 22h, 7j/7",
    status: "ouvert",
    statusNote: "Première franchise de l'enseigne",
    since: "Nov. 2023",
    lat: 5.3405,
    lng: -3.9985,
    franchise: true,
    badge: "1re franchise",
    photo: "/media/real/palm-facade.jpg",
    gallery: ["/media/real/palm-facade-2.jpg", "/media/real/palm-salle.jpg", "/media/real/palm-salle-2.jpg", "/media/real/inauguration-caisse.jpg"],
    query: "Dabali Xpress Palm Club Petro Ivoire Cocody",
    seo: "fast-food ivoirien Cocody, garba Cocody",
  },
  {
    slug: "bingerville",
    name: "Dabali Xpress Bingerville",
    short: "Bingerville",
    commune: "Bingerville",
    city: "Abidjan",
    address: "Feh Kessé, carrefour Adama, station Petro Ivoire",
    phones: ["07 67 76 76 76", "25 22 01 87 60"],
    whatsapp: "2250767767676",
    hours: { open: 11, close: 22 },
    hoursLabel: "11h – 22h, 7j/7",
    status: "ouvert",
    statusNote: "8e restaurant de la chaîne",
    since: "2024",
    lat: 5.3565,
    lng: -3.8955,
    photo: "/media/real/bingerville-facade.jpg",
    gallery: ["/media/real/bingerville-mur.jpg", "/media/real/bingerville-salle.jpg", "/media/real/bingerville-escalier.jpg", "/media/real/bingerville-bar.jpg"],
    query: "Dabali Xpress Bingerville Feh Kessé",
    seo: "fast-food ivoirien Bingerville, alloco Bingerville",
  },
  {
    slug: "aeroport",
    name: "Air Dabali Premium · Aéroport",
    short: "Aéroport FHB",
    commune: "Port-Bouët",
    city: "Abidjan",
    address: "Complexe Airport Dabali, aéroport Félix Houphouët-Boigny, Port-Bouët",
    phones: ["25 22 01 87 60"],
    whatsapp: "2250767767676",
    hours: { open: 7, close: 22 },
    hoursLabel: "7h – 22h",
    status: "ouvert",
    statusNote: "Salon VIP de 20 places",
    since: "Juil. 2024",
    lat: 5.2595,
    lng: -3.9265,
    badge: "Salon VIP",
    photo: "/media/real/aeroport-comptoir.jpg",
    gallery: ["/media/real/salle-rouge.jpg", "/media/real/poulet-braise.jpg"],
    query: "Air Dabali Premium aéroport Félix Houphouët-Boigny",
    seo: "restaurant aéroport Abidjan, manger ivoirien aéroport",
  },
  {
    slug: "yopougon",
    name: "Dabali Xpress Yopougon",
    short: "Yopougon",
    commune: "Yopougon",
    city: "Abidjan",
    address: "Près du palais de justice de Yopougon",
    phones: ["07 67 76 76 76"],
    whatsapp: "2250767767676",
    hours: { open: 7, close: 22 },
    hoursLabel: "Horaires à confirmer",
    status: "ouvert",
    statusNote: "Ouvert le 5 nov. 2026 · 30 emplois créés",
    since: "Nov. 2026",
    lat: 5.3445,
    lng: -4.0755,
    badge: "Nouveau",
    photo: "/media/real/facade-nuit.jpg",
    gallery: ["/media/real/buffet.jpg", "/media/real/presentoir-sauces.jpg"],
    query: "Dabali Xpress Yopougon palais de justice",
    seo: "fast-food ivoirien Yopougon, garba Yopougon",
  },
  {
    slug: "bouake",
    name: "Dabali Xpress Bouaké",
    short: "Bouaké",
    commune: "Bouaké",
    city: "Bouaké",
    address: "Immeuble Aphram, derrière Sococé Procash, non loin de la RTI",
    phones: ["07 67 76 76 76"],
    whatsapp: "2250767767676",
    hours: { open: 10, close: 23 },
    hoursLabel: "10h – 23h, 7j/7",
    status: "ouvert",
    statusNote: "Deuxième franchise · livraison Glovo",
    since: "Déc. 2023",
    lat: 7.6895,
    lng: -5.0305,
    franchise: true,
    badge: "Franchise",
    photo: "/media/real/bouake-facade.jpg",
    gallery: ["/media/real/bouake-mur.jpg", "/media/real/bouake-salle.jpg", "/media/real/bouake-salle-2.jpg", "/media/real/bouake-terrasse.jpg"],
    query: "Dabali Xpress Bouaké",
    seo: "fast-food Bouaké, garba Bouaké",
  },
  {
    slug: "plateau",
    name: "Dabali Xpress Plateau",
    short: "Plateau",
    commune: "Plateau",
    city: "Abidjan",
    address: "Rue des Banques, Plateau",
    phones: ["25 22 01 87 60"],
    whatsapp: "2250767767676",
    hours: null,
    hoursLabel: "À confirmer",
    status: "ferme",
    statusNote: "Indiqué fermé par Baab, à confirmer",
    since: "—",
    lat: 5.3215,
    lng: -4.0175,
    photo: "/media/real/plateau-facade.jpg",
    gallery: ["/media/real/plateau-vitrine.jpg", "/media/real/facade-plateau-2.jpg"],
    query: "Dabali Xpress Plateau rue des Banques",
    seo: "garba Plateau, fast-food Plateau Abidjan",
  },
  {
    slug: "zone-4",
    name: "Dabali Xpress Marcory Zone 4",
    short: "Marcory Zone 4",
    commune: "Marcory",
    city: "Abidjan",
    address: "Boulevard de Marseille, Zone 4, Marcory",
    phones: ["07 02 14 72 72"],
    whatsapp: "2250767767676",
    hours: { open: 7, close: 22 },
    hoursLabel: "7h – 22h",
    status: "ferme",
    statusNote: "« Fermé définitivement » selon Baab, à confirmer",
    since: "—",
    lat: 5.2935,
    lng: -3.9845,
    photo: "/media/real/facade-fast-food-ivoire.jpg",
    gallery: ["/media/real/neon.jpg"],
    query: "Dabali Xpress Zone 4 Marcory",
    seo: "fast-food Zone 4, garba Marcory",
  },
];

export function restaurant(slug: string) {
  return RESTAURANTS.find((r) => r.slug === slug);
}

/** Heure d'Abidjan = UTC+0 toute l'année. */
export function isOpenNow(r: Restaurant, date = new Date()) {
  if (r.status === "ferme" || !r.hours) return false;
  const h = date.getUTCHours() + date.getUTCMinutes() / 60;
  const day = date.getUTCDay();
  const weekend = day === 0 || day === 6;
  const open = weekend && r.hours.weekendOpen ? r.hours.weekendOpen : r.hours.open;
  return h >= open && h < r.hours.close;
}

export function distanceKm(a: { lat: number; lng: number }, b: { lat: number; lng: number }) {
  const R = 6371;
  const dLat = ((b.lat - a.lat) * Math.PI) / 180;
  const dLng = ((b.lng - a.lng) * Math.PI) / 180;
  const s = Math.sin(dLat / 2) ** 2 + Math.cos((a.lat * Math.PI) / 180) * Math.cos((b.lat * Math.PI) / 180) * Math.sin(dLng / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(s));
}

export function mapEmbed(r: Restaurant) {
  return `https://maps.google.com/maps?q=${encodeURIComponent(r.query)}&ll=${r.lat},${r.lng}&z=15&output=embed`;
}

export function mapsDirections(r: Restaurant) {
  return `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(r.query)}`;
}

export const TIMELINE = [
  { date: "Sept. 2021", title: "Lancement à Angré les Oscars", text: "Après sept ans de maturation, Olivia et Daniel Aggré ouvrent le premier fast-food 100 % ivoirien à Cocody Angré." },
  { date: "10 mai 2022", title: "Riviera 2", text: "Deuxième adresse, avec 4 caisses et 2 bornes de commande pour servir encore plus vite." },
  { date: "21 fév. 2023", title: "Premier contrat de franchise", text: "Signature avec la Compagnie des Investisseurs Africains (CIA)." },
  { date: "5 sept. 2023", title: "Prix national d'Excellence", text: "Meilleur établissement de restauration de Côte d'Ivoire." },
  { date: "29 nov. 2023", title: "5e restaurant, 1re franchise", text: "Station Petro Ivoire, Cocody Saint-Jacques / Palm Club." },
  { date: "Déc. 2023", title: "Bouaké", text: "Deuxième franchise, première adresse hors d'Abidjan." },
  { date: "2 janv. 2024", title: "1 milliard FCFA", text: "La CIA entre au capital. Cap : 20 restaurants en 3 ans." },
  { date: "16 juil. 2024", title: "Air Dabali Premium", text: "Ouverture à l'aéroport Félix Houphouët-Boigny, avec un salon VIP de 20 places." },
  { date: "5 nov. 2026", title: "Yopougon", text: "Près du palais de justice. 30 emplois sur le site, 150 collaborateurs au total." },
];

export const PRESS = [
  { outlet: "Sika Finance", title: "La première chaîne de fast-food à l'ivoirienne ouvre ses portes", date: "Sept. 2021", url: "https://www.sikafinance.com/marches/dabali-xpress-la-premiere-chaine-de-fast-food-a-livoirienne-ouvre-ses-portes_30018" },
  { outlet: "Sika Finance", title: "Le fast-food à l'ivoirienne ouvre son second restaurant", date: "Mai 2022", url: "https://www.sikafinance.com/marches/dabali-xpress-le-fast-food-a-livoirienne-ouvre-son-second-restaurant-a-abidjan_34505" },
  { outlet: "Abidjan.net", title: "Dabali Xpress s'ouvre à la Compagnie des Investisseurs Africains", date: "2023", url: "https://news.abidjan.net/articles/718166/cote-divoire-le-restaurant-dabali-express-souvre-a-la-compagnie-des-investisseurs-africains" },
  { outlet: "Connection Ivoirienne", title: "L'Ivoirien Dabali Xpress face aux géants américains du fast-food", date: "Mai 2023", url: "https://connectionivoirienne.net/2023/05/08/livoirien-dabali-xpress-veut-relancer-la-concurrence-des-fast-food-face-aux-americains-kfc-et-burger-king/" },
  { outlet: "The Benchmark", title: "Akouba Aggré bouscule le fast-food ivoirien avec la cuisine locale", date: "", url: "https://thebenchmark.com.ng/dabali-xpress-akouba-aggre-disrupts-ivorian-fast-food-with-local-cuisine/" },
  { outlet: "Sika Finance", title: "Dabali Xpress inaugure son restaurant de Yopougon", date: "Nov. 2026", url: "https://www.sikafinance.com/marches/dabali-xpress-inaugure-son-restaurant-de-yopougon-a-abidjan_65542" },
];
