import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Trophy, Calendar, ArrowRight } from "lucide-react"

const fixtures = [
  {
    id: 1,
    team1: "Thunder Hawks",
    team2: "Storm Eagles",
    date: "Mar 15, 2:00 PM",
    tournament: "World Championship",
    round: "Semi-Final",
  },
  {
    id: 2,
    team1: "Fire Dragons",
    team2: "Ice Wolves",
    date: "Mar 16, 4:00 PM",
    tournament: "Spring Invitational",
    round: "Quarter-Final",
  },
]

const results = [
  {
    id: 1,
    team1: "Cyber Knights",
    team2: "Digital Samurai",
    score1: 3,
    score2: 2,
    date: "Mar 12",
    tournament: "Regional Qualifiers",
  },
  {
    id: 2,
    team1: "Lightning Bolts",
    team2: "Shadow Hunters",
    score1: 2,
    score2: 0,
    date: "Mar 11",
    tournament: "World Championship",
  },
]

export default function TournamentCentre() {
  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-serif font-bold text-foreground">Tournament Centre</h2>
        <Button variant="ghost" size="sm">
          View All <ArrowRight className="h-4 w-4 ml-1" />
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Trophy className="h-5 w-5 text-accent" />
            Fixtures & Results
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="fixtures" className="w-full">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="fixtures">Upcoming</TabsTrigger>
              <TabsTrigger value="results">Results</TabsTrigger>
            </TabsList>

            <TabsContent value="fixtures" className="space-y-3 mt-4">
              {fixtures.map((fixture) => (
                <div
                  key={fixture.id}
                  className="p-3 border border-border rounded-lg hover:bg-muted/50 transition-colors"
                >
                  <div className="flex items-center justify-between mb-2">
                    <Badge variant="outline" className="text-xs">
                      {fixture.round}
                    </Badge>
                    <div className="flex items-center text-xs text-muted-foreground">
                      <Calendar className="h-3 w-3 mr-1" />
                      {fixture.date}
                    </div>
                  </div>
                  <div className="text-sm font-medium">
                    {fixture.team1} vs {fixture.team2}
                  </div>
                  <div className="text-xs text-muted-foreground mt-1">{fixture.tournament}</div>
                </div>
              ))}
            </TabsContent>

            <TabsContent value="results" className="space-y-3 mt-4">
              {results.map((result) => (
                <div
                  key={result.id}
                  className="p-3 border border-border rounded-lg hover:bg-muted/50 transition-colors"
                >
                  <div className="flex items-center justify-between mb-2">
                    <div className="text-sm font-medium">
                      {result.team1} {result.score1} - {result.score2} {result.team2}
                    </div>
                    <div className="text-xs text-muted-foreground">{result.date}</div>
                  </div>
                  <div className="text-xs text-muted-foreground">{result.tournament}</div>
                </div>
              ))}
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  )
}
