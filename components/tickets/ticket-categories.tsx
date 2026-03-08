import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Check } from "lucide-react"

const categories = [
  {
    name: "Economy",
    price: "From $45",
    description: "Upper stands, behind goals",
    features: ["Stadium Access", "Reserved Seat", "Pitch view"],
    color: "border-border",
  },
  {
    name: "Standard",
    price: "From $95",
    description: "Lower stands, side view",
    features: ["Stadium Access", "Reserved Seat", "Closer view", "Food & Beverage access"],
    color: "border-border",
  },
  {
    name: "Premium",
    price: "From $175",
    description: "Central stands",
    features: [
      "Stadium Access",
      "Premium Seat",
      "Optimal center view",
      "Food & Beverage access",
      "Official Program",
    ],
    color: "border-secondary",
    popular: true,
  },
  {
    name: "VIP",
    price: "From $750",
    description: "Exclusive Experience",
    features: [
      "Priority VIP Access",
      "Private Hospitality Box",
      "Panoramic view",
      "Gourmet Buffet",
      "Open bar",
      "Official Gift",
      "Reserved Parking",
    ],
    color: "border-accent",
  },
]

export function TicketCategories() {
  return (
    <section className="py-16 bg-muted/30">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-foreground mb-4" style={{ fontFamily: "var(--font-bebas)" }}>
            TICKET CATEGORIES
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Choose the experience that fits you perfectly. All categories provide great pitch views and an
            unforgettable atmosphere.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {categories.map((category, index) => (
            <Card
              key={index}
              className={`relative ${category.color} ${category.popular ? "ring-2 ring-secondary" : ""}`}
            >
              {category.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <span className="bg-secondary text-secondary-foreground text-xs font-medium px-3 py-1 rounded-full">
                    Popular
                  </span>
                </div>
              )}
              <CardHeader>
                <CardTitle className="text-xl">{category.name}</CardTitle>
                <CardDescription>{category.description}</CardDescription>
                <div className="text-2xl font-bold text-foreground pt-2" style={{ fontFamily: "var(--font-bebas)" }}>
                  {category.price}
                </div>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {category.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center gap-2 text-sm">
                      <Check className="h-4 w-4 text-secondary flex-shrink-0" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
