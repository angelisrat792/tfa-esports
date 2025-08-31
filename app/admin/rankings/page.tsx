"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"
import { useAuth } from "@/lib/auth"
import { useDataStore } from "@/lib/data-store"
import AdminLayout from "@/components/admin-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Trophy, TrendingUp, TrendingDown, Minus, Target, Flag } from "lucide-react"
import { AuthGuard } from "@/components/auth-guard"

export default function AdminRankingsPage() {
  return (
    <AuthGuard requireAdmin={true} redirectTo="/login">
      <AdminRankingsContent />
    </AuthGuard>
  )
}

function AdminRankingsContent() {
  const { user, isLoading } = useAuth()
  const router = useRouter()
  const { players, games } = useDataStore()

  useEffect(() => {
    if (!isLoading && (!user || user.role !== "admin")) {
      router.push("/login")
    }
  }, [user, isLoading, router])

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-accent"></div>
      </div>
    )
  }

  if (!user || user.role !== "admin") {
    return null
  }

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
    return <Minus className="h-4 w-4 text-gray-500" />
  }

  const getRankColor = (rank: number) => {
    if (rank === 1) return "text-yellow-500"
    if (rank === 2) return "text-gray-400"
    if (rank === 3) return "text-amber-600"
    return "text-foreground"
  }

  // Group players by game
  const playersByGame = games.map((game) => ({
    game,
    players: players.filter((player) => player.gameId === game.id).sort((a, b) => a.rank - b.rank),
  }))

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-serif font-bold">Rankings Overview</h1>
          <p className="text-muted-foreground">View and monitor player rankings across all games</p>
        </div>

        {playersByGame.map(({ game, players: gamePlayers }) => (
          <Card key={game.id}>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Trophy className="h-5 w-5 text-accent" />
                <span>{game.name} Rankings</span>
              </CardTitle>
              <CardDescription>
                {gamePlayers.length} active players • {game.category}
              </CardDescription>
            </CardHeader>
            <CardContent>
              {gamePlayers.length > 0 ? (
                <div className="space-y-3">
                  {gamePlayers.slice(0, 10).map((player) => (
                    <div key={player.id} className="flex items-center space-x-4 p-3 rounded-lg border">
                      <div className={`text-2xl font-bold ${getRankColor(player.rank)} min-w-[3rem] text-center`}>
                        #{player.rank}
                      </div>
                      <Avatar>
                        <AvatarFallback>{player.name.charAt(0)}</AvatarFallback>
                      </Avatar>
                      <div className="flex-1">
                        <div className="flex items-center space-x-2">
                          <span className="font-medium">{player.name}</span>
                          <Badge variant={player.status === "active" ? "default" : "secondary"}>{player.status}</Badge>
                        </div>
                        <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                          <div className="flex items-center space-x-1">
                            <Flag className="h-3 w-3" />
                            <span>{player.country}</span>
                          </div>
                          <div className="flex items-center space-x-1">
                            <Target className="h-3 w-3" />
                            <span>{player.points} pts</span>
                          </div>
                          <div>
                            <span className="text-green-600">{player.wins}W</span> /{" "}
                            <span className="text-red-600">{player.losses}L</span>
                          </div>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="flex items-center space-x-2">
                          {getTrendIcon(player.rank)}
                          <span className="text-lg font-bold text-accent">
                            {getWinRate(player.wins, player.losses)}%
                          </span>
                        </div>
                        <div className="text-xs text-muted-foreground">Win Rate</div>
                      </div>
                    </div>
                  ))}
                  {gamePlayers.length > 10 && (
                    <div className="text-center text-sm text-muted-foreground py-2">
                      ... and {gamePlayers.length - 10} more players
                    </div>
                  )}
                </div>
              ) : (
                <div className="text-center py-8 text-muted-foreground">No players registered for {game.name} yet.</div>
              )}
            </CardContent>
          </Card>
        ))}

        {playersByGame.every(({ players }) => players.length === 0) && (
          <div className="text-center py-12">
            <p className="text-muted-foreground">No players found. Add players to see rankings.</p>
          </div>
        )}
      </div>
    </AdminLayout>
  )
}
