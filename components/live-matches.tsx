"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Play, Clock, Users } from "lucide-react"

const liveMatches = [
  {
    id: 1,
    team1: { name: "Thunder Hawks", logo: "/esports-team-logo-thunder.png", score: 2 },
    team2: { name: "Storm Eagles", logo: "/esports-team-logo-storm.png", score: 1 },
    tournament: "World Championship",
    status: "Live",
    viewers: "45.2K",
    time: "32:45",
  },
  {
    id: 2,
    team1: { name: "Fire Dragons", logo: "/esports-team-logo-fire.png", score: 0 },
    team2: { name: "Ice Wolves", logo: "/esports-team-logo-ice.png", score: 1 },
    tournament: "Spring Invitational",
    status: "Live",
    viewers: "28.7K",
    time: "18:23",
  },
  {
    id: 3,
    team1: { name: "Cyber Knights", logo: "/esports-team-logo-cyber.png", score: 3 },
    team2: { name: "Digital Samurai", logo: "/esports-team-logo-samurai.png", score: 2 },
    tournament: "Regional Qualifiers",
    status: "Finished",
    viewers: "12.1K",
    time: "Final",
  },
]

export default function LiveMatches() {
  return (
    <section className="py-12 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-3xl font-serif font-bold text-foreground">Live Matches</h2>
          <Button variant="outline">View All Matches</Button>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {liveMatches.map((match) => (
            <Card key={match.id} className="hover:shadow-lg transition-shadow">
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <Badge
                    variant={
                      match.status === "Live" ? "destructive" : match.status === "Finished" ? "secondary" : "default"
                    }
                    className="text-xs"
                  >
                    {match.status === "Live" && <div className="w-2 h-2 bg-red-500 rounded-full mr-1 animate-pulse" />}
                    {match.status}
                  </Badge>
                  <div className="flex items-center text-xs text-muted-foreground">
                    <Users className="h-3 w-3 mr-1" />
                    {match.viewers}
                  </div>
                </div>
                <CardTitle className="text-sm text-muted-foreground">{match.tournament}</CardTitle>
              </CardHeader>

              <CardContent>
                <div className="space-y-4">
                  {/* Team 1 */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <img
                        src={match.team1.logo || "/placeholder.svg"}
                        alt={match.team1.name}
                        className="w-8 h-8 rounded"
                      />
                      <span className="font-medium">{match.team1.name}</span>
                    </div>
                    <span className="text-2xl font-bold">{match.team1.score}</span>
                  </div>

                  {/* Team 2 */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <img
                        src={match.team2.logo || "/placeholder.svg"}
                        alt={match.team2.name}
                        className="w-8 h-8 rounded"
                      />
                      <span className="font-medium">{match.team2.name}</span>
                    </div>
                    <span className="text-2xl font-bold">{match.team2.score}</span>
                  </div>

                  <div className="flex items-center justify-between pt-2 border-t border-border">
                    <div className="flex items-center text-sm text-muted-foreground">
                      <Clock className="h-4 w-4 mr-1" />
                      {match.time}
                    </div>
                    <Button size="sm" variant={match.status === "Live" ? "default" : "outline"}>
                      <Play className="h-3 w-3 mr-1" />
                      {match.status === "Live" ? "Watch" : "Replay"}
                    </Button>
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
