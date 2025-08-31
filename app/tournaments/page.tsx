"use client"

import { useDataStore } from "@/lib/data-store"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Trophy, Calendar, Users, Target } from "lucide-react"

export default function TournamentsPage() {
  const { tournaments, games, teams } = useDataStore()

  const getStatusColor = (status: string) => {
    switch (status) {
      case "ongoing":
        return "destructive"
      case "completed":
        return "secondary"
      default:
        return "default"
    }
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-serif font-bold mb-2">Tournament Brackets</h1>
          <p className="text-muted-foreground">Follow the knockout stages and championship paths</p>
        </div>

        <div className="space-y-8">
          {tournaments.map((tournament) => {
            const game = games.find((g) => g.id === tournament.gameId)

            return (
              <Card key={tournament.id}>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle className="font-serif flex items-center gap-2">
                        <Trophy className="h-5 w-5" />
                        {tournament.name}
                      </CardTitle>
                      <p className="text-muted-foreground mt-1">{game?.name}</p>
                    </div>
                    <Badge variant={getStatusColor(tournament.status)}>{tournament.status.toUpperCase()}</Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                    <div className="flex items-center gap-2">
                      <Calendar className="h-4 w-4 text-muted-foreground" />
                      <span className="text-sm">
                        {tournament.startDate} - {tournament.endDate}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Users className="h-4 w-4 text-muted-foreground" />
                      <span className="text-sm">{tournament.teams.length} teams</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Target className="h-4 w-4 text-muted-foreground" />
                      <span className="text-sm">{tournament.type} format</span>
                    </div>
                  </div>

                  {/* Tournament Bracket */}
                  {tournament.bracket && (
                    <div className="space-y-6">
                      <h3 className="font-semibold">Tournament Bracket</h3>
                      <div className="overflow-x-auto">
                        <div className="flex gap-8 min-w-max">
                          {tournament.bracket.rounds.map((round, roundIndex) => (
                            <div key={roundIndex} className="space-y-4">
                              <h4 className="font-medium text-center text-sm text-muted-foreground">{round.name}</h4>
                              <div className="space-y-3">
                                {round.matches.map((match, matchIndex) => (
                                  <Card key={matchIndex} className="w-48">
                                    <CardContent className="p-3">
                                      <div className="space-y-2">
                                        <div className="flex items-center justify-between">
                                          <span className="text-sm font-medium">{match.team1 || "TBD"}</span>
                                          {match.winner === match.team1 && (
                                            <Badge variant="default" className="text-xs">
                                              W
                                            </Badge>
                                          )}
                                        </div>
                                        <div className="flex items-center justify-between">
                                          <span className="text-sm font-medium">{match.team2 || "TBD"}</span>
                                          {match.winner === match.team2 && (
                                            <Badge variant="default" className="text-xs">
                                              W
                                            </Badge>
                                          )}
                                        </div>
                                        {match.score && (
                                          <p className="text-xs text-center text-muted-foreground">{match.score}</p>
                                        )}
                                        <Badge
                                          variant={getStatusColor(match.status)}
                                          className="w-full justify-center text-xs"
                                        >
                                          {match.status.toUpperCase()}
                                        </Badge>
                                      </div>
                                    </CardContent>
                                  </Card>
                                ))}
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            )
          })}
        </div>

        {tournaments.length === 0 && (
          <Card>
            <CardContent className="pt-6">
              <p className="text-center text-muted-foreground">No tournaments available at the moment.</p>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  )
}
