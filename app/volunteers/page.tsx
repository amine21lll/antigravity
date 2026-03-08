import type { Metadata } from "next"
import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"
import { VolunteerHero } from "@/components/volunteers/volunteer-hero"
import { VolunteerMissions } from "@/components/volunteers/volunteer-missions"
import { VolunteerForm } from "@/components/volunteers/volunteer-form"
import { VolunteerBenefits } from "@/components/volunteers/volunteer-benefits"
import { VolunteerTestimonials } from "@/components/volunteers/volunteer-testimonials"

export const metadata: Metadata = {
  title: "Become a Volunteer | World Cup 2026 Hub",
  description: "Join our team of 50000+ volunteers for the FIFA World Cup 2026 in USA, Canada and Mexico",
}

export default function VolunteersPage() {
  return (
    <div className="min-h-screen">
      <Header />
      <main className="pt-20">
        <VolunteerHero />
        <VolunteerMissions />
        <VolunteerBenefits />
        <VolunteerForm />
        <VolunteerTestimonials />
      </main>
      <Footer />
    </div>
  )
}
