import { Calendar, Ticket, Users, Shield, BarChart3, Globe } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

const features = [
  {
    icon: Calendar,
    title: "Match Schedule",
    description: "View all matches, group stages, and knockouts with official timings.",
    color: "bg-primary",
  },
  {
    icon: Ticket,
    title: "Online Ticketing",
    description: "Book your seats for all tournament matches in just a few clicks.",
    color: "bg-secondary",
  },
  {
    icon: Users,
    title: "Volunteer Portal",
    description: "Join our volunteer team and help organize the biggest sporting event.",
    color: "bg-accent",
  },
  {
    icon: Shield,
    title: "Security",
    description: "Secure system with robust authentication and data protection.",
    color: "bg-primary",
  },
  {
    icon: BarChart3,
    title: "Admin Dashboard",
    description: "Comprehensive dashboard for managing matches, tickets, and volunteers.",
    color: "bg-secondary",
  },
  {
    icon: Globe,
    title: "Multi-language",
    description: "Interface available in multiple languages for all visitors.",
    color: "bg-accent",
  },
]

export function FeaturesSection() {
  return (
    <section className="py-24 bg-background">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl font-bold text-foreground mb-4" style={{ fontFamily: "var(--font-bebas)" }}>
            EVERYTHING FOR WORLD CUP 2026
          </h2>
          <p className="text-lg text-muted-foreground">
            A comprehensive platform to experience the FIFA World Cup in North America
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, index) => (
            <Card
              key={index}
              className="group hover:shadow-lg transition-all duration-300 border-border/50 hover:border-primary/30"
            >
              <CardHeader>
                <div
                  className={`w-12 h-12 rounded-lg ${feature.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}
                >
                  <feature.icon className="h-6 w-6 text-white" />
                </div>
                <CardTitle className="text-xl">{feature.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base leading-relaxed">{feature.description}</CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
