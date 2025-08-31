"use client"

import { useState } from "react"
import { useDataStore } from "@/lib/data-store"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Trophy, Users, Target, TrendingUp, Search } from "lucide-react"

export default function TeamsPage() {
  const { teams, games, matches } = useDataStore()
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedGame, setSelectedGame] = useState<string>("all")

  const filteredTeams = teams.filter((team) => {
    const matchesSearch =
      team.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      team.country.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesGame = selectedGame === "all" || team.gameId === selectedGame
    return matchesSearch && matchesGame
  })

  const getTeamRecentMatches = (teamName: string) => {
    return matches
      .filter((match) => match.homeTeam === teamName || match.awayTeam === teamName)
      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
      .slice(0, 3)
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-serif font-bold mb-2">Teams</h1>
          <p className="text-muted-foreground">Explore team profiles, stats, and recent performances</p>
        </div>

        {/* Search and Filters */}
        <Card className="mb-8">
          <CardContent className="pt-6">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search teams by name or country..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
              <Select value={selectedGame} onValueChange={setSelectedGame}>
                <SelectTrigger className="w-full md:w-48">
                  <SelectValue placeholder="Filter by game" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Games</SelectItem>
                  {games.map((game) => (
                    <SelectItem key={game.id} value={game.id}>
                      {game.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        {/* Teams Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredTeams.map((team) => {
            const game = games.find((g) => g.id === team.gameId)
            const recentMatches = getTeamRecentMatches(team.name)

            return (
              <Card key={team.id} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-full bg-muted flex items-center justify-center">
                      <img
                        src={team.logo || `/placeholder.svg?height=48&width=48&query=${team.name}+logo`}
                        alt={`${team.name} logo`}
                        className="w-full h-full rounded-full object-cover"
                      />
                    </div>
                    <div>
                      <CardTitle className="font-serif">{team.name}</CardTitle>
                      <p className="text-sm text-muted-foreground">{team.country}</p>
                    </div>
                  </div>
                  <Badge variant="secondary" className="w-fit">
                    {game?.name}
                  </Badge>
                </CardHeader>
                <CardContent className="space-y-4">
                  {/* Team Stats */}
                  <div className="grid grid-cols-2 gap-4">
                    <div className="text-center">
                      <div className="flex items-center justify-center gap-1 mb-1">
                        <Trophy className="h-4 w-4 text-muted-foreground" />
                        <span className="text-sm text-muted-foreground">Rank</span>
                      </div>
                      <p className="text-2xl font-bold">#{team.rank}</p>
                    </div>
                    <div className="text-center">
                      <div className="flex items-center justify-center gap-1 mb-1">
                        <Target className="h-4 w-4 text-muted-foreground" />
                        <span className="text-sm text-muted-foreground">Points</span>
                      </div>
                      <p className="text-2xl font-bold">{team.points}</p>
                    </div>
                  </div>

                  {/* Record */}
                  <div className="text-center">
                    <p className="text-sm text-muted-foreground mb-1">Season Record</p>
                    <div className="flex justify-center gap-4 text-sm">
                      <span className="text-green-600">{team.wins}W</span>
                      <span className="text-red-600">{team.losses}L</span>
                      <span className="text-yellow-600">{team.draws}D</span>
                    </div>
                  </div>

                  {/* Goals (for football teams) */}
                  {team.goalsFor !== undefined && (
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div className="text-center">
                        <p className="text-muted-foreground">Goals For</p>
                        <p className="font-semibold">{team.goalsFor}</p>
                      </div>
                      <div className="text-center">
                        <p className="text-muted-foreground">Goals Against</p>
                        <p className="font-semibold">{team.goalsAgainst}</p>
                      </div>
                    </div>
                  )}

                  {/* Recent Matches */}
                  {recentMatches.length > 0 && (
                    <div>
                      <div className="flex items-center gap-2 mb-2">
                        <TrendingUp className="h-4 w-4 text-muted-foreground" />
                        <span className="text-sm font-medium">Recent Matches</span>
                      </div>
                      <div className="space-y-2">
                        {recentMatches.map((match) => (
                          <div
                            key={match.id}
                            className="flex items-center justify-between text-xs p-2 bg-muted rounded"
                          >
                            <span>
                              {match.homeTeam === team.name ? "vs" : "@"}{" "}
                              {match.homeTeam === team.name ? match.awayTeam : match.homeTeam}
                            </span>
                            <div className="flex items-center gap-2">
                              {match.status === "completed" && (
                                <span className="font-medium">
                                  {match.homeScore} - {match.awayScore}
                                </span>
                              )}
                              <Badge
                                variant={
                                  match.status === "live"
                                    ? "destructive"
                                    : match.status === "completed"
                                      ? "secondary"
                                      : "default"
                                }
                                className="text-xs"
                              >
                                {match.status}
                              </Badge>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  <Button variant="outline" className="w-full bg-transparent">
                    <Users className="h-4 w-4 mr-2" />
                    View Team Details
                  </Button>
                </CardContent>
              </Card>
            )
          })}
        </div>

        {filteredTeams.length === 0 && (
          <Card>
            <CardContent className="pt-6">
              <p className="text-center text-muted-foreground">
                {searchTerm || selectedGame !== "all"
                  ? "No teams found matching your criteria."
                  : "No teams available at the moment."}
              </p>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  )
}
