import Hero from "../components/Hero";
import HorizontalWords from "../components/HorizontalWords";
import MotionCards from "../components/MotionCards";
import DoubleMarquee from "../components/DoubleMarquee";
import Footer from "../components/Footer";

export default function Home() {
  return (
    <main>
      <Hero />
      <MotionCards />
      <HorizontalWords />
      <DoubleMarquee />
      <Footer />
    </main>
  );
}
