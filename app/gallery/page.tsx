import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"
import { StadiumGallery } from "@/components/gallery/stadium-gallery"
import { TeamGallery } from "@/components/gallery/team-gallery"

export const metadata = {
  title: "Gallery - FIFA World Cup 2026",
  description: "Explore the host stadiums and qualified teams for the 2026 FIFA World Cup.",
}

export default function GalleryPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-24 pb-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12 text-center">
            <h1 className="text-5xl font-bold text-foreground mb-4" style={{ fontFamily: "var(--font-bebas)" }}>
              WORLD CUP 2026 GALLERY
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Discover the impressive venues that will host the matches and the teams that will compete for glory.
            </p>
          </div>
          
          <StadiumGallery />
          <div className="my-16 h-px bg-border" />
          <TeamGallery />
        </div>
      </main>
      <Footer />
    </div>
  )
}
