import Header from "@/components/sections/header";
import HeroSlider from "@/components/sections/hero-slider";
import MissionStatement from "@/components/sections/mission-statement";
import ValuesGrid from "@/components/sections/values-grid";
import Footer from "@/components/sections/footer";

export default function Home() {
  return (
    <main>
      <Header />
      <HeroSlider />
      <MissionStatement />
      <ValuesGrid />
      <Footer />
    </main>
  );
}
