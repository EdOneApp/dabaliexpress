export type CategoryId = "petit-dejeuner" | "plats" | "grillades" | "box" | "boissons";

export const CATEGORIES: { id: CategoryId; label: string; short: string; hint: string; emoji: string }[] = [
  { id: "petit-dejeuner", label: "Petit-déjeuner", short: "Petit-déj", hint: "Dès 7h, pour bien démarrer", emoji: "☀️" },
  { id: "plats", label: "Plats", short: "Plats", hint: "Plus de 12 plats chaque jour", emoji: "🍲" },
  { id: "grillades", label: "Grillades", short: "Grill", hint: "Le grill et barbecue du soir", emoji: "🔥" },
  { id: "box", label: "Box", short: "Box", hint: "À partager en famille", emoji: "📦" },
  { id: "boissons", label: "Boissons et desserts", short: "Boissons", hint: "Fait maison, bien frais", emoji: "🥤" },
];

export type Tag = "vedette" | "epice" | "nouveau" | "local" | "partage";

export type Dish = {
  id: string;
  name: string;
  category: CategoryId;
  description: string;
  price: number;
  /** Prix relevé sur une page tierce ou estimé : à valider par Dabali Xpress. */
  priceSource: "dabalixpress-ci.com" | "Glovo Bouaké" | "indicatif";
  image: string;
  tags?: Tag[];
  sides?: boolean;
  available?: boolean;
};

export const SIDES = ["Attiéké", "Riz blanc", "Alloco", "Foutou banane", "Foutou igname", "Placali", "Couscous"];
export const DRINKS = [
  { id: "none", label: "Sans boisson", price: 0 },
  { id: "bissap", label: "Bissap", price: 500 },
  { id: "gingembre", label: "Gingembre", price: 500 },
  { id: "citron", label: "Citronnade", price: 500 },
  { id: "eau", label: "Eau minérale", price: 300 },
];

const p = (f: string) => `/media/photos/${f}.jpg`;
/** Vraies photos Dabali Xpress (Facebook, TripAdvisor, presse). */
const r = (f: string) => `/media/real/${f}.jpg`;

export const MENU: Dish[] = [
  // Petit-déjeuner
  { id: "sandwich-viande", name: "Sandwich viande", category: "petit-dejeuner", description: "Pain croustillant, viande et crudités.", price: 1000, priceSource: "dabalixpress-ci.com", image: p("sandwich") },
  { id: "tra-tra-bissap", name: "Tra Tra + bissap", category: "petit-dejeuner", description: "Beignets en tartine et jus de bissap maison.", price: 1000, priceSource: "dabalixpress-ci.com", image: p("tra-tra"), tags: ["local"] },
  { id: "jaune-jaune-bissap", name: "Jaune jaune + bissap", category: "petit-dejeuner", description: "Beignets jaunes aux vermicelles et jus de bissap.", price: 1000, priceSource: "dabalixpress-ci.com", image: p("jaune-jaune"), tags: ["local"] },
  { id: "pain-fourre", name: "Pain fourré", category: "petit-dejeuner", description: "Pain fourré à la viande hachée, bien relevé.", price: 1000, priceSource: "dabalixpress-ci.com", image: p("sandwich") },
  { id: "galettes", name: "Galettes aller-retour", category: "petit-dejeuner", description: "Les galettes du matin, dorées des deux côtés.", price: 1000, priceSource: "indicatif", image: p("alloco-fork"), tags: ["local"] },

  // Plats
  { id: "garba-ivoire", name: "Garba Ivoire", category: "plats", description: "Attiéké, thon frit, oignon, tomate et piment frais. Le classique d'Abidjan.", price: 1500, priceSource: "Glovo Bouaké", image: p("garba"), tags: ["vedette", "local", "epice"] },
  { id: "pepper-soup", name: "Pepper soup de tripes", category: "plats", description: "Sauce épicée aux abats de mouton.", price: 2500, priceSource: "dabalixpress-ci.com", image: p("pepper-soup"), tags: ["epice"], sides: true },
  { id: "sauce-kope", name: "Sauce Kopè", category: "plats", description: "Sauce aux gombos frais, viande ou poisson.", price: 2750, priceSource: "Glovo Bouaké", image: p("sauce-kope"), tags: ["local"], sides: true },
  { id: "sauce-legumes-poulet", name: "Sauce légumes poulet", category: "plats", description: "Avec riz ou couscous.", price: 3500, priceSource: "dabalixpress-ci.com", image: p("sauce-legumes"), sides: true },
  { id: "foutou-graine", name: "Foutou sauce graine", category: "plats", description: "Foutou banane ou igname pilé minute, sauce graine onctueuse.", price: 3000, priceSource: "indicatif", image: p("foutou"), tags: ["vedette", "local"] },
  { id: "placali-kope", name: "Placali sauce kopè", category: "plats", description: "Placali bien lisse et sauce gombo, comme au village.", price: 2500, priceSource: "indicatif", image: p("placali"), tags: ["local"] },
  { id: "riz-sauce-graine", name: "Riz sauce graine", category: "plats", description: "Riz parfumé et sauce graine au poisson fumé.", price: 2500, priceSource: "indicatif", image: p("riz-sauce-graine") },
  { id: "sauce-arachide", name: "Sauce arachide", category: "plats", description: "Sauce pâte d'arachide, poulet tendre.", price: 2500, priceSource: "indicatif", image: p("sauce-arachide"), sides: true },
  { id: "kedjenou", name: "Kédjenou de poulet", category: "plats", description: "Poulet mijoté à l'étouffée dans ses légumes. Pintade sur demande.", price: 3500, priceSource: "indicatif", image: p("kedjenou"), tags: ["vedette"], sides: true },
  { id: "soupe-cabri", name: "Soupe de cabri", category: "plats", description: "Bouillon pimenté et cabri fondant.", price: 3000, priceSource: "indicatif", image: p("soupe-cabri"), tags: ["epice"], sides: true },
  { id: "tchep", name: "Tchèp poulet", category: "plats", description: "Riz gras à la tomate, poulet doré.", price: 2500, priceSource: "indicatif", image: p("tchep") },
  { id: "riz-frit", name: "Riz frit", category: "plats", description: "Riz sauté aux légumes, à l'ouest-africaine.", price: 2000, priceSource: "indicatif", image: p("riz-frit") },
  { id: "red-red", name: "Red-red ghanéen", category: "plats", description: "Haricots à l'huile rouge et alloco.", price: 2000, priceSource: "indicatif", image: p("red-red"), tags: ["nouveau"] },
  { id: "alloco-poisson", name: "Alloco poisson", category: "plats", description: "Banane plantain frite, poisson et piment.", price: 2000, priceSource: "indicatif", image: r("alloco"), tags: ["local"] },

  // Grillades
  { id: "attieke-poulet", name: "Attiéké poulet", category: "grillades", description: "Attiéké et poulet grillé, crudités.", price: 3375, priceSource: "Glovo Bouaké", image: r("poulet-attieke"), tags: ["vedette"] },
  { id: "poulet-mako", name: "1/4 poulet Makô", category: "grillades", description: "Poulet braisé à la sauce spéciale Makô.", price: 3375, priceSource: "Glovo Bouaké", image: r("poulet-braise"), tags: ["vedette", "epice"], sides: true },
  { id: "choukouya", name: "Choukouya de poulet", category: "grillades", description: "Poulet sauté avec attiéké ou riz.", price: 4500, priceSource: "dabalixpress-ci.com", image: p("choukouya"), sides: true },
  { id: "poisson-braise", name: "Poisson braisé", category: "grillades", description: "Poisson braisé au feu de bois, attiéké ou alloco.", price: 4000, priceSource: "indicatif", image: r("poisson-braise"), sides: true },
  { id: "brochettes", name: "Brochettes du soir", category: "grillades", description: "Brochettes de bœuf ou de poulet, piment à part.", price: 2500, priceSource: "indicatif", image: p("brochettes"), tags: ["nouveau"] },

  // Box
  { id: "box-familiale", name: "Box familiale", category: "box", description: "2 poulets Makô, 650 g d'attiéké, 600 g d'alloco, 2 jus et une carte.", price: 20125, priceSource: "Glovo Bouaké", image: p("box-familiale"), tags: ["partage", "vedette"] },
  { id: "box-dabasseur", name: "Box Dabasseur", category: "box", description: "Un plat du jour, alloco, boisson. Le midi au bureau, réglé.", price: 4500, priceSource: "indicatif", image: p("takeaway"), tags: ["nouveau"] },
  { id: "box-grill", name: "Box grill duo", category: "box", description: "Brochettes, 1/2 poulet Makô, attiéké et alloco pour deux.", price: 9500, priceSource: "indicatif", image: p("grill-platter-2"), tags: ["partage"] },

  // Boissons et desserts
  { id: "bissap", name: "Bissap", category: "boissons", description: "Fleurs d'hibiscus, menthe, bien glacé.", price: 500, priceSource: "indicatif", image: p("bissap"), tags: ["local"] },
  { id: "gingembre", name: "Gingembre", category: "boissons", description: "Gingembre frais pressé, ça pique un peu.", price: 500, priceSource: "indicatif", image: p("gingembre"), tags: ["local"] },
  { id: "degue", name: "Dégué", category: "boissons", description: "Mil et lait caillé sucré, frais.", price: 1000, priceSource: "indicatif", image: p("degue") },
  { id: "yaourt-grotto", name: "Yaourt grotto", category: "boissons", description: "Le yaourt maison, épais et doux.", price: 700, priceSource: "indicatif", image: p("yaourt") },
  { id: "tomi", name: "Tomi", category: "boissons", description: "Jus de tamarin fait maison.", price: 500, priceSource: "indicatif", image: p("bissap"), available: false },
];

export const FEATURED = ["garba-ivoire", "poulet-mako", "foutou-graine", "kedjenou", "attieke-poulet", "box-familiale"];

export function dish(id: string) {
  return MENU.find((d) => d.id === id);
}
