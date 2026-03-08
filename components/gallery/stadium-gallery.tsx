import { Card, CardContent } from "@/components/ui/card"
import { MapPin } from "lucide-react"

const stadiums = [
  {
    name: "Azteca Stadium",
    city: "Mexico City, Mexico",
    capacity: "87,523",
    image: "/images/stadiums/azteca.jpg", // Placeholder paths, we can use a gradient if not found
  },
  {
    name: "MetLife Stadium",
    city: "New York/New Jersey, USA",
    capacity: "82,500",
    image: "/images/stadiums/metlife.jpg",
  },
  {
    name: "BMO Field",
    city: "Toronto, Canada",
    capacity: "30,000",
    image: "/images/stadiums/bmo.jpg",
  },
  {
    name: "Hard Rock Stadium",
    city: "Miami, USA",
    capacity: "64,767",
    image: "/images/stadiums/hardrock.jpg",
  },
  {
    name: "Estadio BBVA",
    city: "Monterrey, Mexico",
    capacity: "53,500",
    image: "/images/stadiums/bbva.jpg",
  },
  {
    name: "BC Place",
    city: "Vancouver, Canada",
    capacity: "54,500",
    image: "/images/stadiums/bcplace.jpg",
  },
]

export function StadiumGallery() {
  return (
    <section>
      <div className="mb-8">
        <h2 className="text-3xl font-bold" style={{ fontFamily: "var(--font-bebas)" }}>
          HOST STADIUMS
        </h2>
        <p className="text-muted-foreground mt-2">16 iconic venues across 3 countries.</p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {stadiums.map((stadium, i) => (
          <Card key={i} className="overflow-hidden group hover:shadow-xl transition-all duration-300">
            <div className="aspect-[16/9] relative bg-muted overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-tr from-primary/80 to-secondary/80 mix-blend-multiply opacity-50 group-hover:opacity-30 transition-opacity z-10" />
              <div
                className="absolute inset-0 bg-cover bg-center transform group-hover:scale-105 transition-transform duration-500"
                style={{
                  backgroundImage: `url('https://images.unsplash.com/photo-1577223625816-7546f13df25d?q=80&w=600&auto=format&fit=crop')`,
                }}
              />
            </div>
            <CardContent className="p-5">
              <h3 className="text-xl font-bold mb-2">{stadium.name}</h3>
              <div className="flex items-center text-sm text-muted-foreground mb-2">
                <MapPin className="mr-1.5 h-4 w-4 text-primary" />
                {stadium.city}
              </div>
              <div className="text-sm font-medium">Capacity: {stadium.capacity}</div>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  )
}
