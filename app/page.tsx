import { HeroSection } from "@/components/hero-section"
import { AboutSection } from "@/components/about-section"
import { ActivitySection } from "@/components/activity-section"

export default function Home() {
  return (
    <main className="flex-1">
      <HeroSection />
      <AboutSection />
      <ActivitySection />
    </main>
  );
}
