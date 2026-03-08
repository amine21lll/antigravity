import type { Metadata } from "next"
import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"
import { PartnersGrid } from "@/components/partners/partners-grid"

export const metadata: Metadata = {
  title: "Partners & Sponsors | World Cup 2026 Hub",
  description: "Discover our official partners and sponsors for the FIFA World Cup 2026",
}

export default function PartnersPage() {
  return (
    <div className="min-h-screen">
      <Header />
      <main className="pt-20">
        <PartnersGrid />
      </main>
      <Footer />
    </div>
  )
}

