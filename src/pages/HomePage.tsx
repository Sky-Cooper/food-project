import Hero from "../components/Hero/Hero";
import Collections from "../components/sections/Collections";
import TopPicks from "../components/sections/TopPicks";
import Seasonal from "../components/sections/Seasonal";
import NewDish from "../components/sections/NewDish";
import SocialPromo from "../components/sections/SocialPromo";
import Services from "../components/sections/Services";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Collections />
      <TopPicks />
      <Seasonal />
      <NewDish />
      <SocialPromo />
      <Services />
    </>
  );
}
