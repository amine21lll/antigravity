"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Calendar, MapPin, Search, ShoppingCart, Users } from "lucide-react"
import { CountryFlag } from "@/components/ui/country-flag"

const availableMatches = [
  {
    id: 1,
    teamA: { name: "Mexico", code: "MEX" },
    teamB: { name: "Poland", code: "POL" },
    date: "11 Jun 2026",
    time: "20:00",
    stadium: "Estadio Azteca",
    city: "Mexico City",
    group: "A",
    prices: { economy: 45, standard: 95, premium: 175, vip: 750 },
    availability: { economy: 45, standard: 78, premium: 92, vip: 12 },
  },
  {
    id: 2,
    teamA: { name: "USA", code: "USA" },
    teamB: { name: "Wales", code: "WAL" },
    date: "12 Jun 2026",
    time: "17:00",
    stadium: "SoFi Stadium",
    city: "Los Angeles",
    group: "B",
    prices: { economy: 55, standard: 105, premium: 195, vip: 850 },
    availability: { economy: 62, standard: 85, premium: 95, vip: 25 },
  },
  {
    id: 3,
    teamA: { name: "Canada", code: "CAN" },
    teamB: { name: "Morocco", code: "MAR" },
    date: "13 Jun 2026",
    time: "17:00",
    stadium: "BMO Field",
    city: "Toronto",
    group: "C",
    prices: { economy: 50, standard: 100, premium: 180, vip: 800 },
    availability: { economy: 38, standard: 65, premium: 88, vip: 8 },
  },
  {
    id: 4,
    teamA: { name: "Argentina", code: "ARG" },
    teamB: { name: "Saudi Arabia", code: "KSA" },
    date: "14 Jun 2026",
    time: "20:00",
    stadium: "AT&T Stadium",
    city: "Dallas",
    group: "D",
    prices: { economy: 65, standard: 125, premium: 225, vip: 950 },
    availability: { economy: 55, standard: 72, premium: 90, vip: 18 },
  },
]

export function TicketMatchSelector() {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedCity, setSelectedCity] = useState("all")
  const [cart, setCart] = useState<{ matchId: number; category: string; quantity: number }[]>(() => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("worldcup_tickets_cart")
      if (saved) return JSON.parse(saved)
    }
    return []
  })

  const addToCart = (matchId: number, category: string) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.matchId === matchId && item.category === category)
      let currentCart;
      if (existing) {
        currentCart = prev.map((item) =>
          item.matchId === matchId && item.category === category ? { ...item, quantity: item.quantity + 1 } : item,
        )
      } else {
        currentCart = [...prev, { matchId, category, quantity: 1 }]
      }
      
      if (typeof window !== "undefined") {
        localStorage.setItem("worldcup_tickets_cart", JSON.stringify(currentCart))
      }
      return currentCart;
    })
  }

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0)

  return (
    <section className="py-12 bg-background">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header with search and cart */}
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4 mb-8">
          <div>
            <h2 className="text-3xl font-bold text-foreground" style={{ fontFamily: "var(--font-bebas)" }}>
              SELECT A MATCH
            </h2>
            <p className="text-muted-foreground mt-1">Choose the match and ticket category</p>
          </div>

          <div className="flex items-center gap-4">
            {/* Search */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Rechercher une equipe..."
                className="pl-10 w-64"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>

            {/* City filter */}
            <Select value={selectedCity} onValueChange={setSelectedCity}>
              <SelectTrigger className="w-40">
                <SelectValue placeholder="City" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All</SelectItem>
                <SelectItem value="new_york">New York</SelectItem>
                <SelectItem value="los_angeles">Los Angeles</SelectItem>
                <SelectItem value="mexico_city">Mexico City</SelectItem>
                <SelectItem value="toronto">Toronto</SelectItem>
                <SelectItem value="miami">Miami</SelectItem>
                <SelectItem value="dallas">Dallas</SelectItem>
              </SelectContent>
            </Select>

            {/* Cart */}
            <Button variant="outline" className="relative bg-transparent">
              <ShoppingCart className="h-5 w-5" />
              {totalItems > 0 && (
                <Badge className="absolute -top-2 -right-2 h-5 w-5 flex items-center justify-center p-0 text-xs bg-primary">
                  {totalItems}
                </Badge>
              )}
            </Button>
          </div>
        </div>

        {/* Match cards */}
        <div className="grid gap-6">
          {availableMatches.map((match) => (
            <Card key={match.id} className="overflow-hidden">
              <CardContent className="p-0">
                <div className="grid lg:grid-cols-[1fr_2fr] gap-0">
                  {/* Match info - Using CountryFlag component */}
                  <div className="bg-muted/50 p-6 flex flex-col justify-center">
                    <Badge variant="secondary" className="w-fit mb-4 bg-primary/10 text-primary">
                      Group {match.group}
                    </Badge>

                    <div className="flex items-center gap-6 mb-4">
                      <div className="text-center">
                        <div className="flex justify-center mb-1">
                          <CountryFlag code={match.teamA.code} size="lg" />
                        </div>
                        <div className="font-semibold text-sm">{match.teamA.name}</div>
                      </div>
                      <div className="text-2xl font-bold text-muted-foreground">VS</div>
                      <div className="text-center">
                        <div className="flex justify-center mb-1">
                          <CountryFlag code={match.teamB.code} size="lg" />
                        </div>
                        <div className="font-semibold text-sm">{match.teamB.name}</div>
                      </div>
                    </div>

                    <div className="space-y-1 text-sm text-muted-foreground">
                      <div className="flex items-center gap-2">
                        <Calendar className="h-4 w-4 text-primary" />
                        <span>
                          {match.date} - {match.time}
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <MapPin className="h-4 w-4 text-secondary" />
                        <span>
                          {match.stadium}, {match.city}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Ticket categories */}
                  <div className="p-6">
                    <h3 className="text-sm font-medium text-muted-foreground mb-4">Ticket Categories</h3>
                    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                      {/* Economy */}
                      <div className="border border-border rounded-lg p-4 hover:border-primary transition-colors">
                        <div className="flex justify-between items-start mb-2">
                          <span className="font-medium">Economy</span>
                          <Badge
                            variant={match.availability.economy > 50 ? "secondary" : "destructive"}
                            className="text-xs"
                          >
                            {match.availability.economy}% avail
                          </Badge>
                        </div>
                        <div className="text-2xl font-bold text-foreground mb-3">${match.prices.economy}</div>
                        <Button
                          size="sm"
                          className="w-full bg-primary hover:bg-primary/90"
                          onClick={() => addToCart(match.id, "economy")}
                        >
                          Add
                        </Button>
                      </div>

                      {/* Standard */}
                      <div className="border border-border rounded-lg p-4 hover:border-primary transition-colors">
                        <div className="flex justify-between items-start mb-2">
                          <span className="font-medium">Standard</span>
                          <Badge
                            variant={match.availability.standard > 50 ? "secondary" : "destructive"}
                            className="text-xs"
                          >
                            {match.availability.standard}% avail
                          </Badge>
                        </div>
                        <div className="text-2xl font-bold text-foreground mb-3">${match.prices.standard}</div>
                        <Button
                          size="sm"
                          className="w-full bg-primary hover:bg-primary/90"
                          onClick={() => addToCart(match.id, "standard")}
                        >
                          Add
                        </Button>
                      </div>

                      {/* Premium */}
                      <div className="border border-secondary rounded-lg p-4 hover:border-secondary/80 transition-colors bg-secondary/5">
                        <div className="flex justify-between items-start mb-2">
                          <span className="font-medium text-secondary">Premium</span>
                          <Badge
                            variant={match.availability.premium > 50 ? "secondary" : "destructive"}
                            className="text-xs"
                          >
                            {match.availability.premium}% avail
                          </Badge>
                        </div>
                        <div className="text-2xl font-bold text-secondary mb-3">${match.prices.premium}</div>
                        <Button
                          size="sm"
                          className="w-full bg-secondary hover:bg-secondary/90 text-secondary-foreground"
                          onClick={() => addToCart(match.id, "premium")}
                        >
                          Add
                        </Button>
                      </div>

                      {/* VIP */}
                      <div className="border border-accent rounded-lg p-4 hover:border-accent/80 transition-colors bg-accent/5">
                        <div className="flex justify-between items-start mb-2">
                          <span className="font-medium text-accent-foreground flex items-center gap-1">
                            <Users className="h-4 w-4" />
                            VIP
                          </span>
                          <Badge
                            variant={match.availability.vip > 20 ? "secondary" : "destructive"}
                            className="text-xs"
                          >
                            {match.availability.vip}% avail
                          </Badge>
                        </div>
                        <div className="text-2xl font-bold text-accent-foreground mb-3">${match.prices.vip}</div>
                        <Button
                          size="sm"
                          className="w-full bg-accent hover:bg-accent/90 text-accent-foreground"
                          onClick={() => addToCart(match.id, "vip")}
                        >
                          Add
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
