import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"
import { HeroSection } from "@/components/home/hero-section"
import { FeaturesSection } from "@/components/home/features-section"
import { UpcomingMatches } from "@/components/home/upcoming-matches"
import { CTASection } from "@/components/home/cta-section"
import { StatisticsSection } from "@/components/home/statistics-section"

export default function HomePage() {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <HeroSection />
        <FeaturesSection />
        <UpcomingMatches />
        <StatisticsSection />
        <CTASection />
      </main>
      <Footer />
    </div>
  )
}
