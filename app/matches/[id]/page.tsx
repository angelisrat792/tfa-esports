"use client"

import { useParams } from "next/navigation"
import { useDataStore } from "@/lib/data-store"
import { useLiveMatchUpdates } from "@/lib/live-match-system"
import { useUserEngagement } from "@/lib/user-engagement"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { CommentSystem } from "@/components/comment-system"
import { FavoriteButton } from "@/components/favorite-button"
import { Clock, MapPin, Users, Trophy, Target, Activity, TrendingUp, Calendar } from "lucide-react"

export default function MatchDetailPage() {
  const params = useParams()
  const matchId = params.id as string
  const { matches, games, teams } = useDataStore()
  const { liveMatches } = useLiveMatchUpdates()
  const { addNotification } = useUserEngagement()

  const match = matches.find((m) => m.id === matchId)
  const game = match ? games.find((g) => g.id === match.gameId) : null
  const homeTeam = match ? teams.find((t) => t.name === match.homeTeam) : null
  const awayTeam = match ? teams.find((t) => t.name === match.awayTeam) : null

  if (!match || !game) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Card className="w-full max-w-md">
          <CardContent className="pt-6">
            <p className="text-center text-muted-foreground">Match not found.</p>
          </CardContent>
        </Card>
      </div>
    )
  }

  const handleSetReminder = () => {
    addNotification({
      type: "match_reminder",
      title: "Match Reminder Set",
      message: `You'll be notified before ${match.homeTeam} vs ${match.awayTeam} starts`,
    })
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "live":
        return "destructive"
      case "completed":
        return "secondary"
      default:
        return "default"
    }
  }

  const formatScore = () => {
    if (match.status === "upcoming") return "vs"
    return `${match.homeScore} - ${match.awayScore}`
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Match Info */}
          <div className="lg:col-span-2 space-y-6">
            {/* Match Header */}
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <Badge variant={getStatusColor(match.status)} className="mb-2">
                    {match.status.toUpperCase()}
                  </Badge>
                  <FavoriteButton type="matches" itemId={match.id} />
                </div>
                <CardTitle className="font-serif text-2xl">
                  {match.tournament && (
                    <p className="text-sm text-muted-foreground font-normal mb-2">
                      {match.tournament} • {match.round}
                    </p>
                  )}
                  {match.homeTeam} {formatScore()} {match.awayTeam}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                  <div className="flex items-center gap-2">
                    <Calendar className="h-4 w-4 text-muted-foreground" />
                    <span>{match.date}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="h-4 w-4 text-muted-foreground" />
                    <span>{match.time}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin className="h-4 w-4 text-muted-foreground" />
                    <span>{match.venue}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Users className="h-4 w-4 text-muted-foreground" />
                    <span>{match.viewers?.toLocaleString()} viewers</span>
                  </div>
                </div>

                {match.status === "upcoming" && (
                  <Button onClick={handleSetReminder} variant="outline" className="w-full bg-transparent">
                    <Clock className="h-4 w-4 mr-2" />
                    Set Match Reminder
                  </Button>
                )}
              </CardContent>
            </Card>

            {/* Live Events */}
            {match.status === "live" && match.liveEvents && match.liveEvents.length > 0 && (
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Activity className="h-5 w-5" />
                    Live Events
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {match.liveEvents
                      .sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime())
                      .slice(0, 10)
                      .map((event) => (
                        <div key={event.id} className="flex items-center gap-3 p-3 border rounded-lg">
                          <Badge variant="outline" className="min-w-fit">
                            {event.minute}'
                          </Badge>
                          <div className="flex-1">
                            <p className="font-medium text-sm">{event.description}</p>
                            {event.player && <p className="text-xs text-muted-foreground">{event.player}</p>}
                          </div>
                          <Badge variant={event.team === "home" ? "default" : "secondary"}>
                            {event.team === "home" ? match.homeTeam : match.awayTeam}
                          </Badge>
                        </div>
                      ))}
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Match Stats */}
            {match.stats && (
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Target className="h-5 w-5" />
                    Match Statistics
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {game.name === "Football" && (
                      <>
                        <div className="grid grid-cols-3 gap-4 text-center">
                          <div>
                            <p className="text-2xl font-bold">{match.stats.goals?.home || 0}</p>
                            <p className="text-sm text-muted-foreground">Goals</p>
                          </div>
                          <div className="flex items-center justify-center">
                            <Trophy className="h-6 w-6 text-muted-foreground" />
                          </div>
                          <div>
                            <p className="text-2xl font-bold">{match.stats.goals?.away || 0}</p>
                            <p className="text-sm text-muted-foreground">Goals</p>
                          </div>
                        </div>
                        <Separator />
                        <div className="grid grid-cols-2 gap-4 text-sm">
                          <div className="space-y-2">
                            <div className="flex justify-between">
                              <span>Shots</span>
                              <span>{match.stats.shots?.home || 0}</span>
                            </div>
                            <div className="flex justify-between">
                              <span>Possession</span>
                              <span>{match.stats.possession?.home || 0}%</span>
                            </div>
                            <div className="flex justify-between">
                              <span>Corners</span>
                              <span>{match.stats.corners?.home || 0}</span>
                            </div>
                          </div>
                          <div className="space-y-2">
                            <div className="flex justify-between">
                              <span>Shots</span>
                              <span>{match.stats.shots?.away || 0}</span>
                            </div>
                            <div className="flex justify-between">
                              <span>Possession</span>
                              <span>{match.stats.possession?.away || 0}%</span>
                            </div>
                            <div className="flex justify-between">
                              <span>Corners</span>
                              <span>{match.stats.corners?.away || 0}</span>
                            </div>
                          </div>
                        </div>
                      </>
                    )}

                    {game.name === "Cricket" && (
                      <>
                        <div className="grid grid-cols-3 gap-4 text-center">
                          <div>
                            <p className="text-2xl font-bold">{match.stats.runs?.home || 0}</p>
                            <p className="text-sm text-muted-foreground">Runs</p>
                          </div>
                          <div className="flex items-center justify-center">
                            <Trophy className="h-6 w-6 text-muted-foreground" />
                          </div>
                          <div>
                            <p className="text-2xl font-bold">{match.stats.runs?.away || 0}</p>
                            <p className="text-sm text-muted-foreground">Runs</p>
                          </div>
                        </div>
                        <Separator />
                        <div className="grid grid-cols-2 gap-4 text-sm">
                          <div className="space-y-2">
                            <div className="flex justify-between">
                              <span>Wickets</span>
                              <span>{match.stats.wickets?.home || 0}</span>
                            </div>
                            <div className="flex justify-between">
                              <span>Overs</span>
                              <span>{match.stats.overs?.home || "0.0"}</span>
                            </div>
                            <div className="flex justify-between">
                              <span>Run Rate</span>
                              <span>{match.stats.runRate?.home?.toFixed(2) || "0.00"}</span>
                            </div>
                          </div>
                          <div className="space-y-2">
                            <div className="flex justify-between">
                              <span>Wickets</span>
                              <span>{match.stats.wickets?.away || 0}</span>
                            </div>
                            <div className="flex justify-between">
                              <span>Overs</span>
                              <span>{match.stats.overs?.away || "0.0"}</span>
                            </div>
                            <div className="flex justify-between">
                              <span>Run Rate</span>
                              <span>{match.stats.runRate?.away?.toFixed(2) || "0.00"}</span>
                            </div>
                          </div>
                        </div>
                      </>
                    )}
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Comments */}
            <CommentSystem entityId={match.id} entityType="match" />
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Team Info */}
            {(homeTeam || awayTeam) && (
              <Card>
                <CardHeader>
                  <CardTitle>Team Information</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {homeTeam && (
                    <div className="space-y-2">
                      <h4 className="font-medium">{homeTeam.name}</h4>
                      <div className="text-sm text-muted-foreground space-y-1">
                        <p>Rank: #{homeTeam.rank}</p>
                        <p>Points: {homeTeam.points}</p>
                        <p>
                          Record: {homeTeam.wins}W-{homeTeam.losses}L-{homeTeam.draws}D
                        </p>
                      </div>
                    </div>
                  )}

                  {homeTeam && awayTeam && <Separator />}

                  {awayTeam && (
                    <div className="space-y-2">
                      <h4 className="font-medium">{awayTeam.name}</h4>
                      <div className="text-sm text-muted-foreground space-y-1">
                        <p>Rank: #{awayTeam.rank}</p>
                        <p>Points: {awayTeam.points}</p>
                        <p>
                          Record: {awayTeam.wins}W-{awayTeam.losses}L-{awayTeam.draws}D
                        </p>
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            )}

            {/* Other Live Matches */}
            {liveMatches.filter((m) => m.id !== match.id).length > 0 && (
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <TrendingUp className="h-5 w-5" />
                    Other Live Matches
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {liveMatches
                      .filter((m) => m.id !== match.id)
                      .slice(0, 3)
                      .map((liveMatch) => (
                        <div key={liveMatch.id} className="p-3 border rounded-lg">
                          <div className="flex items-center justify-between">
                            <div>
                              <p className="font-medium text-sm">
                                {liveMatch.homeTeam} vs {liveMatch.awayTeam}
                              </p>
                              <p className="text-xs text-muted-foreground">{liveMatch.venue}</p>
                            </div>
                            <Badge variant="destructive" className="text-xs">
                              LIVE
                            </Badge>
                          </div>
                          <p className="text-sm font-medium mt-1">
                            {liveMatch.homeScore} - {liveMatch.awayScore}
                          </p>
                        </div>
                      ))}
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
