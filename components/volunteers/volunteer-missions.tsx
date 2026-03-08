import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Users, Shield, Truck, Heart, MessageSquare, Camera, Ticket, HelpCircle } from "lucide-react"

const missions = [
  {
    icon: Users,
    title: "Welcome & Orientation",
    description: "Welcome and guide spectators, delegations, and media in stadiums and official zones.",
    spots: 12000,
    color: "bg-primary",
  },
  {
    icon: Shield,
    title: "Security & Access",
    description: "Assist security teams with access control and managing spectator flow.",
    spots: 8000,
    color: "bg-secondary",
  },
  {
    icon: Truck,
    title: "Logistics & Transport",
    description: "Coordinate team transport, manage equipment, and ensure event logistics.",
    spots: 6500,
    color: "bg-accent",
  },
  {
    icon: Heart,
    title: "Medical Services",
    description: "Assist medical teams, direct to first aid posts, and manage basic care.",
    spots: 4000,
    color: "bg-destructive",
  },
  {
    icon: MessageSquare,
    title: "Communication",
    description:
      "Manage social media, assist journalists, and communicate with the public during the event.",
    spots: 5000,
    color: "bg-primary",
  },
  {
    icon: Camera,
    title: "Media & Press",
    description: "Accompany media personnel, manage press zones, and assist during conferences.",
    spots: 3000,
    color: "bg-secondary",
  },
  {
    icon: Ticket,
    title: "Ticketing",
    description: "Assist spectators with ticket purchasing and validation at gates and entrances.",
    spots: 4500,
    color: "bg-accent",
  },
  {
    icon: HelpCircle,
    title: "General Information",
    description: "Answer visitor questions, distribute programs, and provide information.",
    spots: 7000,
    color: "bg-primary",
  },
]

export function VolunteerMissions() {
  return (
    <section id="missions" className="py-16 bg-background">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-foreground mb-4" style={{ fontFamily: "var(--font-bebas)" }}>
            OUR MISSIONS
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Choose the mission that fits your skills and interests. Every role is essential to the success of the World Cup 2026.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {missions.map((mission, index) => (
            <Card key={index} className="group hover:shadow-lg transition-all duration-300">
              <CardHeader>
                <div
                  className={`w-12 h-12 rounded-lg ${mission.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}
                >
                  <mission.icon className="h-6 w-6 text-white" />
                </div>
                <div className="flex items-center justify-between">
                  <CardTitle className="text-lg">{mission.title}</CardTitle>
                  <Badge variant="secondary" className="text-xs">
                    {mission.spots} spots
                  </Badge>
                </div>
              </CardHeader>
              <CardContent>
                <CardDescription className="leading-relaxed">{mission.description}</CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
