import Hero from "../components/Hero";
import MotionCards from "../components/MotionCards";
import VariableFontsMarquee from "../components/VariableFontsMarquee";
import DoubleMarquee from "../components/DoubleMarquee";
import Footer from "../components/Footer";

export default function Home() {
  return (
    <main>
      <Hero />
      <MotionCards />
      <VariableFontsMarquee />
      <DoubleMarquee />
      <Footer />
    </main>
  );
}
