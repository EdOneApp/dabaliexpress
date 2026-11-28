export const BRAND = {
  name: "Dabali Xpress",
  tagline: "Le fast-food à l'ivoirienne",
  promise: "Être servi vite et bien manger",
  site: "https://dabaliexpress.myoctogone.com",
  phone: "25 22 01 87 60",
  phoneIntl: "+2252522018760",
  whatsapp: "07 67 76 76 76",
  whatsappIntl: "2250767767676",
  email: "info@dabalixpress.com",
  hq: "503 BPR 114, Cocody Angré les Oscars, Abidjan",
  founded: "1er septembre 2021",
  socials: [
    { label: "Facebook", url: "https://www.facebook.com/dabalixpress" },
    { label: "Chaîne WhatsApp", url: "https://wa.me/2250767767676" },
    { label: "LinkedIn", url: "https://www.linkedin.com/company/dabali-xpress" },
  ],
};

export const NAV = [
  { href: "/menu/", label: "Menu" },
  { href: "/restaurants/", label: "Restaurants" },
  { href: "/histoire/", label: "Notre histoire" },
  { href: "/franchise/", label: "Franchise" },
  { href: "/recrutement/", label: "Recrutement" },
  { href: "/contact/", label: "Contact" },
];

export function waLink(text: string, number = BRAND.whatsappIntl) {
  return `https://wa.me/${number}?text=${encodeURIComponent(text)}`;
}

export function fcfa(n: number) {
  return `${n.toLocaleString("fr-FR").replace(/ | /g, " ")} FCFA`;
}
