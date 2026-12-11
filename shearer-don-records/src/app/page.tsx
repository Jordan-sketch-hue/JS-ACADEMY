import { HeroSection } from "@/components/home/HeroSection";
import { FeaturedRecord } from "@/components/home/FeaturedRecord";
import { VinylSection } from "@/components/home/VinylSection";
import { ArtistsTeaser } from "@/components/home/ArtistsTeaser";
import { VideosTeaser } from "@/components/home/VideosTeaser";
import { LabelStory } from "@/components/home/LabelStory";
import { WorkWithUs } from "@/components/home/WorkWithUs";
import { FanConnect } from "@/components/home/FanConnect";
import { FinalCTA } from "@/components/home/FinalCTA";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <FeaturedRecord />
      <VinylSection />
      <ArtistsTeaser />
      <VideosTeaser />
      <LabelStory />
      <WorkWithUs />
      <FanConnect />
      <FinalCTA />
    </>
  );
}
