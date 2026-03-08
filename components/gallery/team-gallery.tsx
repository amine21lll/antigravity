import { CountryFlag } from "@/components/ui/country-flag"

const teams = [
  { name: "USA", code: "US", group: "Host" },
  { name: "Canada", code: "CA", group: "Host" },
  { name: "Mexico", code: "MX", group: "Host" },
  { name: "France", code: "FR", group: "Qualified" },
  { name: "Brazil", code: "BR", group: "Qualified" },
  { name: "Argentina", code: "AR", group: "Qualified" },
  { name: "Germany", code: "DE", group: "Qualified" },
  { name: "Spain", code: "ES", group: "Qualified" },
  { name: "England", code: "GB", group: "Qualified" },
  { name: "Japan", code: "JP", group: "Qualified" },
  { name: "Senegal", code: "SN", group: "Qualified" },
  { name: "Morocco", code: "MA", group: "Qualified" },
]

export function TeamGallery() {
  return (
    <section>
      <div className="mb-8 flex justify-between items-end">
        <div>
          <h2 className="text-3xl font-bold" style={{ fontFamily: "var(--font-bebas)" }}>
            QUALIFIED TEAMS
          </h2>
          <p className="text-muted-foreground mt-2">48 teams will compete for the ultimate prize.</p>
        </div>
      </div>

      <div className="grid gap-4 grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6">
        {teams.map((team, i) => (
          <div
            key={i}
            className="flex flex-col items-center justify-center p-6 bg-card rounded-xl border border-border/50 hover:border-primary/50 hover:shadow-md hover:-translate-y-1 transition-all duration-300"
          >
            <div className="mb-4">
              <CountryFlag code={team.code} size="lg" />
            </div>
            <h3 className="font-semibold text-center">{team.name}</h3>
            <span className="text-xs text-muted-foreground mt-1">{team.group}</span>
          </div>
        ))}
      </div>
    </section>
  )
}
