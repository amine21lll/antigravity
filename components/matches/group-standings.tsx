import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { CountryFlag } from "@/components/ui/country-flag"

const groups = {
  A: {
    teams: [
      { name: "Mexico", code: "MEX", played: 0, won: 0, drawn: 0, lost: 0, gf: 0, ga: 0, gd: 0, points: 0 },
      { name: "Poland", code: "POL", played: 0, won: 0, drawn: 0, lost: 0, gf: 0, ga: 0, gd: 0, points: 0 },
      { name: "Egypt", code: "EGY", played: 0, won: 0, drawn: 0, lost: 0, gf: 0, ga: 0, gd: 0, points: 0 },
      { name: "Bolivia", code: "BOL", played: 0, won: 0, drawn: 0, lost: 0, gf: 0, ga: 0, gd: 0, points: 0 },
    ],
  },
  B: {
    teams: [
      { name: "USA", code: "USA", played: 0, won: 0, drawn: 0, lost: 0, gf: 0, ga: 0, gd: 0, points: 0 },
      { name: "Wales", code: "WAL", played: 0, won: 0, drawn: 0, lost: 0, gf: 0, ga: 0, gd: 0, points: 0 },
      { name: "Ghana", code: "GHA", played: 0, won: 0, drawn: 0, lost: 0, gf: 0, ga: 0, gd: 0, points: 0 },
      { name: "Iraq", code: "IRQ", played: 0, won: 0, drawn: 0, lost: 0, gf: 0, ga: 0, gd: 0, points: 0 },
    ],
  },
  C: {
    teams: [
      { name: "Canada", code: "CAN", played: 0, won: 0, drawn: 0, lost: 0, gf: 0, ga: 0, gd: 0, points: 0 },
      { name: "Morocco", code: "MAR", played: 0, won: 0, drawn: 0, lost: 0, gf: 0, ga: 0, gd: 0, points: 0 },
      { name: "Japan", code: "JPN", played: 0, won: 0, drawn: 0, lost: 0, gf: 0, ga: 0, gd: 0, points: 0 },
      { name: "Panama", code: "PAN", played: 0, won: 0, drawn: 0, lost: 0, gf: 0, ga: 0, gd: 0, points: 0 },
    ],
  },
  D: {
    teams: [
      { name: "Argentina", code: "ARG", played: 0, won: 0, drawn: 0, lost: 0, gf: 0, ga: 0, gd: 0, points: 0 },
      { name: "Saudi Arabia", code: "KSA", played: 0, won: 0, drawn: 0, lost: 0, gf: 0, ga: 0, gd: 0, points: 0 },
      { name: "Sweden", code: "SWE", played: 0, won: 0, drawn: 0, lost: 0, gf: 0, ga: 0, gd: 0, points: 0 },
      { name: "Jamaica", code: "JAM", played: 0, won: 0, drawn: 0, lost: 0, gf: 0, ga: 0, gd: 0, points: 0 },
    ],
  },
}

export function GroupStandings() {
  return (
    <div className="grid gap-6 md:grid-cols-2">
      {Object.entries(groups).map(([groupName, group]) => (
        <Card key={groupName}>
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2">
              <span className="h-8 w-8 rounded-lg bg-primary text-primary-foreground flex items-center justify-center font-bold">
                {groupName}
              </span>
              <span>Group {groupName}</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-[40px]">#</TableHead>
                  <TableHead>Team</TableHead>
                  <TableHead className="text-center w-[40px]">P</TableHead>
                  <TableHead className="text-center w-[40px]">W</TableHead>
                  <TableHead className="text-center w-[40px]">D</TableHead>
                  <TableHead className="text-center w-[40px]">L</TableHead>
                  <TableHead className="text-center w-[50px]">GD</TableHead>
                  <TableHead className="text-center w-[50px]">Pts</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {group.teams.map((team, index) => (
                  <TableRow key={team.code}>
                    <TableCell className="font-medium">{index + 1}</TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <CountryFlag code={team.code} size="sm" />
                        <span className="font-medium">{team.code}</span>
                      </div>
                    </TableCell>
                    <TableCell className="text-center">{team.played}</TableCell>
                    <TableCell className="text-center">{team.won}</TableCell>
                    <TableCell className="text-center">{team.drawn}</TableCell>
                    <TableCell className="text-center">{team.lost}</TableCell>
                    <TableCell className="text-center">{team.gd}</TableCell>
                    <TableCell className="text-center font-bold">{team.points}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
