"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Checkbox } from "@/components/ui/checkbox"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Button } from "@/components/ui/button"
import { Filter, X } from "lucide-react"

const phases = [
  { id: "group", label: "Group Stage" },
  { id: "round32", label: "Round of 32" },
  { id: "round16", label: "Round of 16" },
  { id: "quarter", label: "Quarter-finals" },
  { id: "semi", label: "Semi-finals" },
  { id: "third", label: "Third place play-off" },
  { id: "final", label: "Final" },
]

const groups = ["A", "B", "C", "D", "E", "F", "G", "H", "I", "J", "K", "L"]

const cities = [
  { id: "new_york", label: "New York/New Jersey" },
  { id: "los_angeles", label: "Los Angeles" },
  { id: "mexico_city", label: "Mexico City" },
  { id: "toronto", label: "Toronto" },
  { id: "miami", label: "Miami" },
  { id: "dallas", label: "Dallas" },
]

export function MatchFilters() {
  const [selectedPhases, setSelectedPhases] = useState<string[]>([])
  const [selectedGroup, setSelectedGroup] = useState<string>("")
  const [selectedCity, setSelectedCity] = useState<string>("")

  const togglePhase = (phaseId: string) => {
    setSelectedPhases((prev) => (prev.includes(phaseId) ? prev.filter((p) => p !== phaseId) : [...prev, phaseId]))
  }

  const clearFilters = () => {
    setSelectedPhases([])
    setSelectedGroup("")
    setSelectedCity("")
  }

  const hasFilters = selectedPhases.length > 0 || selectedGroup || selectedCity

  return (
    <Card className="sticky top-24">
      <CardHeader className="flex flex-row items-center justify-between pb-4">
        <CardTitle className="flex items-center gap-2 text-lg">
          <Filter className="h-5 w-5" />
          Filters
        </CardTitle>
        {hasFilters && (
          <Button variant="ghost" size="sm" onClick={clearFilters} className="h-8 px-2 text-muted-foreground">
            <X className="h-4 w-4 mr-1" />
            Clear
          </Button>
        )}
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Phase filter */}
        <div className="space-y-3">
          <Label className="text-sm font-medium">Tournament Phase</Label>
          <div className="space-y-2">
            {phases.map((phase) => (
              <div key={phase.id} className="flex items-center gap-2">
                <Checkbox
                  id={phase.id}
                  checked={selectedPhases.includes(phase.id)}
                  onCheckedChange={() => togglePhase(phase.id)}
                />
                <Label htmlFor={phase.id} className="text-sm font-normal cursor-pointer">
                  {phase.label}
                </Label>
              </div>
            ))}
          </div>
        </div>

        {/* Group filter */}
        <div className="space-y-3">
          <Label className="text-sm font-medium">Group</Label>
          <Select value={selectedGroup} onValueChange={setSelectedGroup}>
            <SelectTrigger>
              <SelectValue placeholder="All groups" />
            </SelectTrigger>
            <SelectContent className="max-h-[300px]">
              <SelectItem value="all">All groups</SelectItem>
              {groups.map((group) => (
                <SelectItem key={group} value={group}>
                  Group {group}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* City filter */}
        <div className="space-y-3">
          <Label className="text-sm font-medium">Host City</Label>
          <Select value={selectedCity} onValueChange={setSelectedCity}>
            <SelectTrigger>
              <SelectValue placeholder="All cities" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All cities</SelectItem>
              {cities.map((city) => (
                <SelectItem key={city.id} value={city.id}>
                  {city.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <Button className="w-full bg-primary hover:bg-primary/90">Apply Filters</Button>
      </CardContent>
    </Card>
  )
}
