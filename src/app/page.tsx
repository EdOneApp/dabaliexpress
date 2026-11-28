import Hero from "@/components/home/Hero";
import { Categories, Decor, Featured, Founders, FranchiseTeaser, HowTo, Press, RestaurantsTeaser, Stats, Ticker, WhatsAppCTA } from "@/components/home/Sections";

export default function Home() {
  return (
    <>
      <Hero />
      <Ticker items={["garba", "foutou banane", "placali", "alloco", "kédjenou", "poulet makô", "dégué", "bissap"]} />
      <Stats />
      <Featured />
      <Categories />
      <Decor />
      <HowTo />
      <RestaurantsTeaser />
      <Ticker dark items={["made in côte d'ivoire", "prix d'excellence 2023", "servi en 10 minutes", "dabasseurs"]} />
      <Founders />
      <Press />
      <FranchiseTeaser />
      <WhatsAppCTA />
    </>
  );
}
