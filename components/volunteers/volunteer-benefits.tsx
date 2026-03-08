import { CheckCircle, Award, Users, Briefcase, Gift, GraduationCap } from "lucide-react"

const benefits = [
  {
    icon: Award,
    title: "Official Certificate",
    description: "Receive a participation certificate signed by FIFA",
  },
  {
    icon: Gift,
    title: "Volunteer Kit",
    description: "Full uniform, bag, and exclusive World Cup 2026 goodies",
  },
  {
    icon: Users,
    title: "International Network",
    description: "Meet volunteers from around the world",
  },
  {
    icon: Briefcase,
    title: "Professional Experience",
    description: "Develop your skills in event management",
  },
  {
    icon: GraduationCap,
    title: "Comprehensive Training",
    description: "Training sessions before the event",
  },
  {
    icon: CheckCircle,
    title: "Exclusive Access",
    description: "Experience the matches from behind the scenes",
  },
]

export function VolunteerBenefits() {
  return (
    <section className="py-16 bg-muted/30">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-foreground mb-4" style={{ fontFamily: "var(--font-bebas)" }}>
            YOUR BENEFITS
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            As a volunteer, you will enjoy many exclusive benefits
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {benefits.map((benefit, index) => (
            <div key={index} className="flex gap-4">
              <div className="h-12 w-12 rounded-lg bg-secondary/10 flex items-center justify-center flex-shrink-0">
                <benefit.icon className="h-6 w-6 text-secondary" />
              </div>
              <div>
                <h3 className="font-semibold text-foreground mb-1">{benefit.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{benefit.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
