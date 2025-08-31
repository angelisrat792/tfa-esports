"use client"

import Navigation from "@/components/navigation"
import Footer from "@/components/footer"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Search, TrendingUp, TrendingDown, Minus, Trophy, Target, Flag } from "lucide-react"
import { useDataStore } from "@/lib/data-store"
import { useState } from "react"

export default function PlayersPage() {
  const { players, games } = useDataStore()
  const [searchQuery, setSearchQuery] = useState("")

  const getGameName = (gameId: string) => {
    const game = games.find((g) => g.id === gameId)
    return game?.name || "Unknown Game"
  }

  const getWinRate = (wins: number, losses: number) => {
    const total = wins + losses
    if (total === 0) return 0
    return Math.round((wins / total) * 100)
  }

  const getTrendIcon = (rank: number) => {
    // Simulate trend based on rank (this would normally come from historical data)
    if (rank <= 3) return <TrendingUp className="h-4 w-4 text-green-500" />
    if (rank > 10) return <TrendingDown className="h-4 w-4 text-red-500" />
    return <Minus className="h-4 w-4 text-muted-foreground" />
  }

  const filteredPlayers = players.filter(
    (player) =>
      player.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      player.country.toLowerCase().includes(searchQuery.toLowerCase()) ||
      getGameName(player.gameId).toLowerCase().includes(searchQuery.toLowerCase()),
  )

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <main className="max-w-7xl mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-serif font-bold text-foreground mb-2">Players</h1>
          <p className="text-muted-foreground">Discover top players, their stats, and recent performances</p>
        </div>

        <Tabs defaultValue="search" className="space-y-6">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="search">Player Search</TabsTrigger>
            <TabsTrigger value="cards">Player Cards</TabsTrigger>
          </TabsList>

          <TabsContent value="search" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Search className="h-5 w-5" />
                  <span>Search Players</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex space-x-4">
                  <Input
                    placeholder="Search by name, team, or country..."
                    className="flex-1"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                  <Button>Search</Button>
                </div>
              </CardContent>
            </Card>

            <div className="grid gap-4">
              {filteredPlayers.length > 0 ? (
                filteredPlayers.map((player) => (
                  <Card key={player.id} className="hover:shadow-md transition-shadow">
                    <CardContent className="p-6">
                      <div className="flex items-center space-x-4">
                        <div className="relative">
                          <Avatar className="w-16 h-16">
                            <AvatarFallback>{player.name.charAt(0)}</AvatarFallback>
                          </Avatar>
                          <Badge className="absolute -top-2 -right-2 text-xs">#{player.rank}</Badge>
                        </div>

                        <div className="flex-1">
                          <div className="flex items-center space-x-2 mb-1">
                            <h3 className="text-lg font-semibold">{player.name}</h3>
                            {getTrendIcon(player.rank)}
                          </div>
                          <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                            <span>{player.country}</span>
                            <span>•</span>
                            <span>{getGameName(player.gameId)}</span>
                            <span>•</span>
                            <span>{player.points} points</span>
                          </div>
                        </div>

                        <div className="text-right">
                          <div className="text-sm text-muted-foreground mb-2">Win Rate</div>
                          <div className="text-lg font-bold text-accent">{getWinRate(player.wins, player.losses)}%</div>
                          <div className="text-xs text-muted-foreground">{player.wins + player.losses} matches</div>
                        </div>

                        <Button size="sm">View Profile</Button>
                      </div>
                    </CardContent>
                  </Card>
                ))
              ) : (
                <Card>
                  <CardContent className="p-6 text-center text-muted-foreground">
                    {searchQuery ? "No players found matching your search." : "No players available."}
                  </CardContent>
                </Card>
              )}
            </div>
          </TabsContent>

          <TabsContent value="cards" className="space-y-6">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {players.length > 0 ? (
                players.map((player) => (
                  <Card key={player.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                    <div className="relative p-6 bg-gradient-to-br from-accent/10 to-accent/5">
                      <div className="flex items-center justify-between mb-4">
                        <Badge>Rank #{player.rank}</Badge>
                        <div className="flex items-center space-x-1">
                          {getTrendIcon(player.rank)}
                          <Badge variant={player.status === "active" ? "default" : "secondary"}>{player.status}</Badge>
                        </div>
                      </div>
                      <div className="flex items-center space-x-3">
                        <Avatar className="w-12 h-12">
                          <AvatarFallback>{player.name.charAt(0)}</AvatarFallback>
                        </Avatar>
                        <div>
                          <h3 className="font-semibold text-lg">{player.name}</h3>
                          <p className="text-sm text-muted-foreground">{getGameName(player.gameId)}</p>
                        </div>
                      </div>
                    </div>

                    <CardContent className="p-6">
                      <div className="space-y-4">
                        <div className="grid grid-cols-2 gap-4 text-sm">
                          <div className="flex items-center space-x-2">
                            <Target className="h-4 w-4 text-blue-500" />
                            <div>
                              <div className="text-muted-foreground">Points</div>
                              <div className="font-bold">{player.points}</div>
                            </div>
                          </div>
                          <div className="flex items-center space-x-2">
                            <Trophy className="h-4 w-4 text-yellow-500" />
                            <div>
                              <div className="text-muted-foreground">Win Rate</div>
                              <div className="font-bold text-accent">{getWinRate(player.wins, player.losses)}%</div>
                            </div>
                          </div>
                        </div>

                        <div className="flex items-center justify-between text-sm">
                          <div className="flex items-center space-x-2">
                            <Flag className="h-4 w-4 text-green-500" />
                            <span>{player.country}</span>
                          </div>
                          <div>
                            <span className="text-green-600">{player.wins}W</span> /{" "}
                            <span className="text-red-600">{player.losses}L</span>
                          </div>
                        </div>

                        <Button className="w-full" size="sm">
                          View Full Profile
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))
              ) : (
                <div className="col-span-full">
                  <Card>
                    <CardContent className="p-6 text-center text-muted-foreground">
                      No players available at the moment.
                    </CardContent>
                  </Card>
                </div>
              )}
            </div>
          </TabsContent>
        </Tabs>
      </main>
      <Footer />
    </div>
  )
}
