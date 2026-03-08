import { Trophy, Star, Goal, Users } from "lucide-react"

const stats = [
  {
    icon: Trophy,
    value: "22",
    label: "Editions Played",
    description: "Since 1930",
  },
  {
    icon: Star,
    value: "5",
    label: "Most Titles",
    description: "Brazil (1958, 1962, 1970, 1994, 2002)",
  },
  {
    icon: Goal,
    value: "16",
    label: "Top Scorer",
    description: "Miroslav Klose (Germany)",
  },
  {
    icon: Users,
    value: "3.5B+",
    label: "Global Viewers",
    description: "Expected for 2026",
  },
]

export function StatisticsSection() {
  return (
    <section className="py-24 bg-background">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl font-bold text-foreground mb-4" style={{ fontFamily: "var(--font-bebas)" }}>
            WORLD CUP LEGACY
          </h2>
          <p className="text-lg text-muted-foreground">
            A history of passion, records, and unforgettable moments
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="flex flex-col items-center text-center p-6 rounded-2xl bg-muted/20 border border-border/50 shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-1"
            >
              <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mb-6 text-primary">
                <stat.icon className="h-8 w-8" />
              </div>
              <div className="text-5xl font-bold text-foreground mb-2" style={{ fontFamily: "var(--font-bebas)" }}>
                {stat.value}
              </div>
              <h3 className="text-xl font-semibold mb-2">{stat.label}</h3>
              <p className="text-sm text-muted-foreground">{stat.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
