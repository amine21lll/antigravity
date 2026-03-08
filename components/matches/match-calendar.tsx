"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Calendar, MapPin, Clock, Ticket } from "lucide-react"
import { CountryFlag } from "@/components/ui/country-flag"
import Link from "next/link"

const matchesByDate = {
  "11 Jun 2026": [
    {
      id: 1,
      teamA: { name: "Mexico", code: "MEX" },
      teamB: { name: "Poland", code: "POL" },
      time: "20:00",
      stadium: "Estadio Azteca",
      city: "Mexico City",
      group: "A",
      phase: "Group",
    },
    {
      id: 2,
      teamA: { name: "USA", code: "USA" },
      teamB: { name: "Wales", code: "WAL" },
      time: "17:00",
      stadium: "SoFi Stadium",
      city: "Los Angeles",
      group: "B",
      phase: "Group",
    },
  ],
  "12 Jun 2026": [
    {
      id: 3,
      teamA: { name: "Canada", code: "CAN" },
      teamB: { name: "Morocco", code: "MAR" },
      time: "17:00",
      stadium: "BMO Field",
      city: "Toronto",
      group: "C",
      phase: "Group",
    },
    {
      id: 4,
      teamA: { name: "Argentina", code: "ARG" },
      teamB: { name: "Saudi Arabia", code: "KSA" },
      time: "20:00",
      stadium: "AT&T Stadium",
      city: "Dallas",
      group: "D",
      phase: "Group",
    },
  ],
  "13 Jun 2026": [
    {
      id: 5,
      teamA: { name: "France", code: "FRA" },
      teamB: { name: "Australia", code: "AUS" },
      time: "17:00",
      stadium: "MetLife Stadium",
      city: "New York/New Jersey",
      group: "E",
      phase: "Group",
    },
    {
      id: 6,
      teamA: { name: "Spain", code: "ESP" },
      teamB: { name: "Costa Rica", code: "CRC" },
      time: "20:00",
      stadium: "Hard Rock Stadium",
      city: "Miami",
      group: "F",
      phase: "Group",
    },
  ],
}

export function MatchCalendar() {
  const [activeTab, setActiveTab] = useState("all")

  return (
    <div className="space-y-6">
      <Tabs defaultValue="all" className="w-full">
        <TabsList className="grid w-full grid-cols-4 lg:w-auto lg:inline-grid">
          <TabsTrigger value="all">All</TabsTrigger>
          <TabsTrigger value="group">Groups</TabsTrigger>
          <TabsTrigger value="knockout">Knockouts</TabsTrigger>
          <TabsTrigger value="final">Final</TabsTrigger>
        </TabsList>

        <TabsContent value="all" className="mt-6 space-y-8">
          {Object.entries(matchesByDate).map(([date, matches]) => (
            <div key={date}>
              {/* Date header */}
              <div className="flex items-center gap-3 mb-4">
                <div className="flex items-center gap-2 bg-primary text-primary-foreground px-4 py-2 rounded-lg">
                  <Calendar className="h-4 w-4" />
                  <span className="font-semibold">{date}</span>
                </div>
                <div className="flex-1 h-px bg-border" />
              </div>

              {/* Matches */}
              <div className="space-y-4">
                {matches.map((match) => (
                  <Card
                    key={match.id}
                    className="overflow-hidden hover:shadow-lg transition-shadow border-l-4 border-l-primary"
                  >
                    <CardContent className="p-0">
                      <div className="grid md:grid-cols-[1fr_auto_1fr_auto] gap-4 p-4 items-center">
                        {/* Team A - Using CountryFlag component */}
                        <div className="flex items-center gap-4 justify-end md:justify-end">
                          <div className="text-right">
                            <div className="font-semibold text-foreground">{match.teamA.name}</div>
                            <div className="text-sm text-muted-foreground">{match.teamA.code}</div>
                          </div>
                          <CountryFlag code={match.teamA.code} size="lg" />
                        </div>

                        {/* VS / Time */}
                        <div className="flex flex-col items-center px-4">
                          <Badge variant="secondary" className="mb-2">
                            Group {match.group}
                          </Badge>
                          <div className="flex items-center gap-2 text-2xl font-bold text-muted-foreground">
                            <Clock className="h-5 w-5" />
                            <span>{match.time}</span>
                          </div>
                        </div>

                        {/* Team B - Using CountryFlag component */}
                        <div className="flex items-center gap-4">
                          <CountryFlag code={match.teamB.code} size="lg" />
                          <div>
                            <div className="font-semibold text-foreground">{match.teamB.name}</div>
                            <div className="text-sm text-muted-foreground">{match.teamB.code}</div>
                          </div>
                        </div>

                        {/* Actions */}
                        <div className="flex flex-col gap-2 md:border-l md:pl-4 border-border">
                          <div className="flex items-center gap-1 text-sm text-muted-foreground">
                            <MapPin className="h-4 w-4 text-secondary" />
                            <span className="truncate">{match.city}</span>
                          </div>
                          <Button size="sm" className="bg-primary hover:bg-primary/90 gap-1" asChild>
                            <Link href={`/tickets?match=${match.id}`}>
                              <Ticket className="h-4 w-4" />
                              Tickets
                            </Link>
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          ))}
        </TabsContent>

        <TabsContent value="group">
          <div className="text-center py-12 text-muted-foreground">
            Displaying group stage matches only
          </div>
        </TabsContent>

        <TabsContent value="knockout">
          <div className="text-center py-12 text-muted-foreground">
            Displaying knockout matches only
          </div>
        </TabsContent>

        <TabsContent value="final">
          <div className="text-center py-12 text-muted-foreground">Displaying final match only</div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
