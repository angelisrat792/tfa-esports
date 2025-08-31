"use client"

import Navigation from "@/components/navigation"
import Footer from "@/components/footer"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Clock, Trophy, TrendingUp, Eye } from "lucide-react"
import { useDataStore } from "@/lib/data-store"

export default function MatchesPage() {
  const { matches, games } = useDataStore()

  const getGameName = (gameId: string) => {
    const game = games.find((g) => g.id === gameId)
    return game?.name || "Unknown Game"
  }

  const liveMatches = matches.filter((match) => match.status === "live")
  const upcomingMatches = matches.filter((match) => match.status === "upcoming")
  const completedMatches = matches.filter((match) => match.status === "completed")

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <main className="max-w-7xl mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-serif font-bold text-foreground mb-2">Matches</h1>
          <p className="text-muted-foreground">Live matches, upcoming fixtures, and completed results</p>
        </div>

        <Tabs defaultValue="live" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="live">Live Matches</TabsTrigger>
            <TabsTrigger value="upcoming">Upcoming</TabsTrigger>
            <TabsTrigger value="completed">Completed</TabsTrigger>
            <TabsTrigger value="centre">Match Centre</TabsTrigger>
          </TabsList>

          <TabsContent value="live" className="space-y-4">
            <div className="grid gap-4">
              {liveMatches.length > 0 ? (
                liveMatches.map((match) => (
                  <Card key={match.id} className="border-l-4 border-l-red-500">
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between mb-4">
                        <Badge variant="destructive" className="animate-pulse">
                          {match.status}
                        </Badge>
                        {match.viewers && (
                          <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                            <Eye className="h-4 w-4" />
                            <span>{match.viewers.toLocaleString()} watching</span>
                          </div>
                        )}
                      </div>
                      <div className="flex items-center justify-between">
                        <div className="flex-1">
                          <div className="flex items-center justify-between mb-2">
                            <span className="font-semibold text-lg">{match.team1}</span>
                            <span className="text-2xl font-bold">{match.score?.split(" ")[0] || "0"}</span>
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="font-semibold text-lg">{match.team2}</span>
                            <span className="text-2xl font-bold">{match.score?.split(" ")[1] || "0"}</span>
                          </div>
                        </div>
                        <div className="ml-6 text-right">
                          <p className="text-sm text-muted-foreground">{getGameName(match.gameId)}</p>
                          <p className="text-sm font-medium">{match.venue}</p>
                          <Button size="sm" className="mt-2">
                            View Details
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))
              ) : (
                <Card>
                  <CardContent className="p-6 text-center text-muted-foreground">
                    No live matches at the moment. Check back later!
                  </CardContent>
                </Card>
              )}
            </div>
          </TabsContent>

          <TabsContent value="upcoming" className="space-y-4">
            <div className="grid gap-4">
              {upcomingMatches.length > 0 ? (
                upcomingMatches.map((match) => (
                  <Card key={match.id}>
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between">
                        <div className="flex-1">
                          <div className="flex items-center justify-between mb-2">
                            <span className="font-semibold text-lg">{match.team1}</span>
                            <span className="text-sm text-muted-foreground">vs</span>
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="font-semibold text-lg">{match.team2}</span>
                          </div>
                        </div>
                        <div className="ml-6 text-right">
                          <div className="flex items-center space-x-2 mb-1">
                            <Clock className="h-4 w-4 text-muted-foreground" />
                            <span className="text-sm">
                              {match.date} at {match.time}
                            </span>
                          </div>
                          <p className="text-sm text-muted-foreground">{getGameName(match.gameId)}</p>
                          <p className="text-sm font-medium">{match.venue}</p>
                          <Button size="sm" variant="outline" className="mt-2 bg-transparent">
                            Set Reminder
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))
              ) : (
                <Card>
                  <CardContent className="p-6 text-center text-muted-foreground">
                    No upcoming matches scheduled.
                  </CardContent>
                </Card>
              )}
            </div>
          </TabsContent>

          <TabsContent value="completed" className="space-y-4">
            <div className="grid gap-4">
              {completedMatches.length > 0 ? (
                completedMatches.map((match) => (
                  <Card key={match.id}>
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between">
                        <div className="flex-1">
                          <div className="flex items-center justify-between mb-2">
                            <span className="font-semibold text-lg">{match.team1}</span>
                            <span className="text-2xl font-bold">{match.score?.split(" ")[0] || "0"}</span>
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="font-semibold text-lg">{match.team2}</span>
                            <span className="text-2xl font-bold">{match.score?.split(" ")[1] || "0"}</span>
                          </div>
                        </div>
                        <div className="ml-6 text-right">
                          <p className="text-sm text-muted-foreground">{match.date}</p>
                          <p className="text-sm text-muted-foreground">{getGameName(match.gameId)}</p>
                          <p className="text-sm font-medium">{match.venue}</p>
                          <Button size="sm" variant="outline" className="mt-2 bg-transparent">
                            View Highlights
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))
              ) : (
                <Card>
                  <CardContent className="p-6 text-center text-muted-foreground">
                    No completed matches to display.
                  </CardContent>
                </Card>
              )}
            </div>
          </TabsContent>

          <TabsContent value="centre" className="space-y-6">
            <div className="grid lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Trophy className="h-5 w-5" />
                    <span>Match Statistics</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex justify-between">
                      <span>Total Matches</span>
                      <span className="font-bold">{matches.length}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Live Matches</span>
                      <span className="font-bold text-red-500">{liveMatches.length}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Upcoming Matches</span>
                      <span className="font-bold">{upcomingMatches.length}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Total Viewers</span>
                      <span className="font-bold">
                        {liveMatches.reduce((total, match) => total + (match.viewers || 0), 0).toLocaleString()}
                      </span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <TrendingUp className="h-5 w-5" />
                    <span>Tournament Highlights</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="p-3 bg-muted rounded-lg">
                      <h4 className="font-semibold">Championship Finals</h4>
                      <p className="text-sm text-muted-foreground">Don't miss the ultimate showdown!</p>
                    </div>
                    <div className="p-3 bg-muted rounded-lg">
                      <h4 className="font-semibold">Record Breaking Matches</h4>
                      <p className="text-sm text-muted-foreground">High viewer engagement across all games</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </main>
      <Footer />
    </div>
  )
}
