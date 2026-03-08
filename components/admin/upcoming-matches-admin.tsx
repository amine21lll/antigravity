import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { MoreHorizontal, Edit, Eye } from "lucide-react"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { CountryFlag } from "@/components/ui/country-flag"

const matches = [
  {
    id: 1,
    teamA: { name: "USA", code: "US" },
    teamB: { name: "Mexico", code: "MX" },
    date: "11 Jun 2026",
    time: "20:00",
    stadium: "Azteca Stadium",
    ticketsSold: 85000,
    capacity: 87523,
    status: "confirmed",
  },
  {
    id: 2,
    teamA: { name: "Canada", code: "CA" },
    teamB: { name: "Brazil", code: "BR" },
    date: "12 Jun 2026",
    time: "17:00",
    stadium: "BMO Field",
    ticketsSold: 30000,
    capacity: 30000,
    status: "confirmed",
  },
  {
    id: 3,
    teamA: { name: "France", code: "FR" },
    teamB: { name: "Germany", code: "DE" },
    date: "13 Jun 2026",
    time: "20:00",
    stadium: "MetLife Stadium",
    ticketsSold: 82000,
    capacity: 82500,
    status: "pending",
  },
  {
    id: 4,
    teamA: { name: "Argentina", code: "AR" },
    teamB: { name: "Spain", code: "ES" },
    date: "14 Jun 2026",
    time: "17:00",
    stadium: "Hard Rock Stadium",
    ticketsSold: 65000,
    capacity: 65326,
    status: "confirmed",
  },
]

export function UpcomingMatchesAdmin() {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <div>
          <CardTitle>Upcoming Matches</CardTitle>
          <CardDescription>Management of future matches</CardDescription>
        </div>
        <Button variant="outline" size="sm">
          View all
        </Button>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Match</TableHead>
              <TableHead>Date</TableHead>
              <TableHead>Stadium</TableHead>
              <TableHead>Tickets</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="w-[50px]"></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {matches.map((match) => (
              <TableRow key={match.id}>
                <TableCell className="font-medium">
                  <div className="flex items-center gap-2">
                    <CountryFlag code={match.teamA.code} size="sm" />
                    <span>{match.teamA.name}</span>
                    <span className="text-muted-foreground">vs</span>
                    <CountryFlag code={match.teamB.code} size="sm" />
                    <span>{match.teamB.name}</span>
                  </div>
                </TableCell>
                <TableCell>
                  {match.date}
                  <br />
                  <span className="text-muted-foreground text-sm">{match.time}</span>
                </TableCell>
                <TableCell className="max-w-[150px] truncate">{match.stadium}</TableCell>
                <TableCell>
                  <div className="flex flex-col">
                    <span>
                      {match.ticketsSold.toLocaleString()} / {match.capacity.toLocaleString()}
                    </span>
                    <div className="w-full bg-muted rounded-full h-1.5 mt-1">
                      <div
                        className="bg-primary h-1.5 rounded-full"
                        style={{ width: `${(match.ticketsSold / match.capacity) * 100}%` }}
                      />
                    </div>
                  </div>
                </TableCell>
                <TableCell>
                  <Badge variant={match.status === "confirmed" ? "default" : "secondary"}>
                    {match.status === "confirmed" ? "Confirmed" : "Pending"}
                  </Badge>
                </TableCell>
                <TableCell>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="icon">
                        <MoreHorizontal className="h-4 w-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem>
                        <Eye className="h-4 w-4 mr-2" />
                        View
                      </DropdownMenuItem>
                      <DropdownMenuItem>
                        <Edit className="h-4 w-4 mr-2" />
                        Edit
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  )
}
