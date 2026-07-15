import { Logos3 } from "@/components/blocks/logos3"

const workingLogos = [
  { id: "logo-1",  description: "Dhamaal 4",      image: "https://www.tseries.com/assets/album/images/180_180/SFCD-1-2841.jpg",  className: "h-16 w-auto rounded-lg" },
  { id: "logo-2",  description: "Chann",           image: "https://www.tseries.com/assets/album/images/180_180/SCIDG-19927.jpg", className: "h-16 w-auto rounded-lg" },
  { id: "logo-3",  description: "Kaafi Hai Na",    image: "https://www.tseries.com/assets/album/images/180_180/SCIDG-23665.jpg", className: "h-16 w-auto rounded-lg" },
  { id: "logo-4",  description: "Kali Activa 2",   image: "https://www.tseries.com/assets/album/images/180_180/SCIDG-23626.jpg", className: "h-16 w-auto rounded-lg" },
  { id: "logo-5",  description: "Move Body",       image: "https://www.tseries.com/assets/album/images/180_180/SCIDG-23608.jpg", className: "h-16 w-auto rounded-lg" },
  { id: "logo-6",  description: "Jooti Kasoori",   image: "https://www.tseries.com/assets/album/images/180_180/SCIDG-23414.jpg", className: "h-16 w-auto rounded-lg" },
  { id: "logo-7",  description: "Saree",           image: "https://www.tseries.com/assets/album/images/180_180/SCIDG-23482.jpg", className: "h-16 w-auto rounded-lg" },
  { id: "logo-8",  description: "Chatni",          image: "https://www.tseries.com/assets/album/images/180_180/SCIDG-23384.jpg", className: "h-16 w-auto rounded-lg" },
  { id: "logo-9",  description: "Saath",           image: "https://www.tseries.com/assets/album/images/180_180/SCIDG-23480.jpg", className: "h-16 w-auto rounded-lg" },
  { id: "logo-10", description: "52 Bahane",       image: "https://www.tseries.com/assets/album/images/180_180/SCIDG-23420.jpg", className: "h-16 w-auto rounded-lg" },
]

const demoData = {
  heading: "Trending Now on T-Series",
  logos: workingLogos,
}

function TrendingCarousel() {
  return <Logos3 {...demoData} logos={[...demoData.logos, ...demoData.logos, ...demoData.logos]} />
}

export { TrendingCarousel }
