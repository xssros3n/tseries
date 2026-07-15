import Hero from "../components/Hero";
import { TrendingCarousel } from "../components/blocks/trending-carousel";
import ArtistsSection from "../components/ArtistsSection";
import MotionCards from "../components/MotionCards";
import VariableFontsMarquee from "../components/VariableFontsMarquee";
import DoubleMarquee from "../components/DoubleMarquee";
import Footer from "../components/Footer";

export default function Home() {
  return (
    <main>
      <Hero />
      <TrendingCarousel />
      <ArtistsSection />
      <MotionCards />
      <VariableFontsMarquee />
      <DoubleMarquee />
      <Footer />
    </main>
  );
}
