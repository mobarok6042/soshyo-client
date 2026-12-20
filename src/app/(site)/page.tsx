import { HomeBatches } from "@/components/home-batches";
import { HomeHero } from "@/components/home-hero";
import { HowItWorks } from "@/components/how-it-works";
import { SeasonCalendar } from "@/components/season-calendar";

export default function HomePage() {
  return (
    <>
      <HomeHero />
      <HomeBatches />
      <HowItWorks />
      <SeasonCalendar />
    </>
  );
}
