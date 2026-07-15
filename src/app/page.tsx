import Hero from "../components/Hero";
import { TrendingCarousel } from "../components/blocks/trending-carousel";
import MotionCards from "../components/MotionCards";
import VariableFontsMarquee from "../components/VariableFontsMarquee";
import DoubleMarquee from "../components/DoubleMarquee";
import Footer from "../components/Footer";

export default function Home() {
  return (
    <main>
      <Hero />
      <TrendingCarousel />
      <MotionCards />
      <VariableFontsMarquee />
      <DoubleMarquee />
      <Footer />
    </main>
  );
}
