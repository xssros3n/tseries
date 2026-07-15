import type { Metadata } from "next";
import { Playfair_Display, Work_Sans, JetBrains_Mono } from "next/font/google";

import Preloader from "../components/Preloader";
import SmoothScroll from "../components/SmoothScroll";
import Navbar from "../components/Navbar";
import PageTransition from "../components/PageTransition";

import "./globals.css";
import "./styles/base.css";
import "./styles/navbar.css";
import "./styles/preloader.css";
import "./styles/hero.css";
import "./styles/variable-fonts-marquee.css";
import "./styles/motion-cards.css";
import "./styles/marquee.css";
import "./styles/footer.css";
import "./styles/artists.css";
import "./styles/news.css";
import "./styles/responsive.css";

const playfair = Playfair_Display({
  variable: "--font-display",
  subsets: ["latin"],
});

const workSans = Work_Sans({
  variable: "--font-body",
  subsets: ["latin"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "T-Series | The Sound of a Billion Stories",
  description:
    "From timeless melodies to chart-topping hits — T-Series brings the rhythm of India to the world, across music, films, and digital entertainment.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${workSans.variable} ${jetbrainsMono.variable}`}
    >
      <body>
        <Preloader />
        <SmoothScroll />
        <Navbar />
        <PageTransition />
        {children}
      </body>
    </html>
  );
}
