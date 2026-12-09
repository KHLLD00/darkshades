import { AboutTeaser } from "@/components/home/AboutTeaser";
import { BookingCta } from "@/components/home/BookingCta";
import { Cinematic } from "@/components/home/Cinematic";
import { Hero } from "@/components/home/Hero";
import { Intro } from "@/components/home/Intro";
import { SelectedWork } from "@/components/home/SelectedWork";

export default function Home() {
  return (
    <main>
      <Hero />
      <Intro />
      <SelectedWork />
      <Cinematic />
      <AboutTeaser />
      <BookingCta />
    </main>
  );
}
