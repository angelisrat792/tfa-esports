"use client"

import { useState, useEffect } from "react"
import { useAuth } from "@/lib/auth"
import { useUserEngagement } from "@/lib/user-engagement"
import { useDataStore } from "@/lib/data-store"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Heart, Calendar, Ticket, Trophy, Settings, Bell } from "lucide-react"

export default function ProfilePage() {
  const { user } = useAuth()
  const { notifications, markNotificationRead } = useUserEngagement()
  const { games, matches, tickets } = useDataStore()
  const [isEditing, setIsEditing] = useState(false)
  const [profileData, setProfileData] = useState({
    username: "",
    email: "",
    favoriteTeam: "",
    favoriteGame: "",
    avatar: "",
  })

  useEffect(() => {
    if (user) {
      const storedUser = localStorage.getItem("tournament_user")
      if (storedUser) {
        const userData = JSON.parse(storedUser)
        setProfileData({
          username: userData.username || "",
          email: userData.email || "",
          favoriteTeam: userData.favoriteTeam || "",
          favoriteGame: userData.favoriteGame || "",
          avatar: userData.avatar || "",
        })
      }
    }
  }, [user])

  const handleSaveProfile = () => {
    const storedUser = localStorage.getItem("tournament_user")
    if (storedUser) {
      const userData = JSON.parse(storedUser)
      const updatedUser = { ...userData, ...profileData }
      localStorage.setItem("tournament_user", JSON.stringify(updatedUser))
      setIsEditing(false)
    }
  }

  const getUserMatches = () => {
    const storedUser = localStorage.getItem("tournament_user")
    if (storedUser) {
      const userData = JSON.parse(storedUser)
      return matches.filter((match) => userData.matchHistory?.includes(match.id))
    }
    return []
  }

  const getUserTickets = () => {
    const storedUser = localStorage.getItem("tournament_user")
    if (storedUser) {
      const userData = JSON.parse(storedUser)
      return tickets.filter((ticket) => userData.ticketPurchases?.includes(ticket.id))
    }
    return []
  }

  const getFavorites = () => {
    const storedUser = localStorage.getItem("tournament_user")
    if (storedUser) {
      const userData = JSON.parse(storedUser)
      return userData.favorites || { games: [], players: [], matches: [] }
    }
    return { games: [], players: [], matches: [] }
  }

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Card className="w-full max-w-md">
          <CardContent className="pt-6">
            <p className="text-center text-muted-foreground">Please log in to view your profile.</p>
          </CardContent>
        </Card>
      </div>
    )
  }

  const userMatches = getUserMatches()
  const userTickets = getUserTickets()
  const favorites = getFavorites()
  const unreadNotifications = notifications.filter((n) => !n.read)

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Profile Info */}
          <div className="lg:col-span-1">
            <Card>
              <CardHeader className="text-center">
                <div className="mx-auto w-24 h-24 rounded-full bg-muted flex items-center justify-center mb-4">
                  <img
                    src={profileData.avatar || "/placeholder.svg?height=96&width=96&query=user+avatar"}
                    alt="Profile"
                    className="w-full h-full rounded-full object-cover"
                  />
                </div>
                <CardTitle className="font-serif">{profileData.username}</CardTitle>
                <p className="text-muted-foreground">{profileData.email}</p>
                <Badge variant="secondary" className="mt-2">
                  {user.role === "admin" ? "Administrator" : "Member"}
                </Badge>
              </CardHeader>
              <CardContent className="space-y-4">
                {isEditing ? (
                  <div className="space-y-4">
                    <div>
                      <Label htmlFor="username">Username</Label>
                      <Input
                        id="username"
                        value={profileData.username}
                        onChange={(e) => setProfileData((prev) => ({ ...prev, username: e.target.value }))}
                      />
                    </div>
                    <div>
                      <Label htmlFor="favoriteTeam">Favorite Team</Label>
                      <Input
                        id="favoriteTeam"
                        value={profileData.favoriteTeam}
                        onChange={(e) => setProfileData((prev) => ({ ...prev, favoriteTeam: e.target.value }))}
                      />
                    </div>
                    <div>
                      <Label htmlFor="favoriteGame">Favorite Game</Label>
                      <Input
                        id="favoriteGame"
                        value={profileData.favoriteGame}
                        onChange={(e) => setProfileData((prev) => ({ ...prev, favoriteGame: e.target.value }))}
                      />
                    </div>
                    <div className="flex gap-2">
                      <Button onClick={handleSaveProfile} className="flex-1">
                        Save
                      </Button>
                      <Button variant="outline" onClick={() => setIsEditing(false)} className="flex-1">
                        Cancel
                      </Button>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-3">
                    <div className="flex items-center gap-2">
                      <Trophy className="h-4 w-4 text-muted-foreground" />
                      <span className="text-sm">Favorite Team: {profileData.favoriteTeam || "Not set"}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Heart className="h-4 w-4 text-muted-foreground" />
                      <span className="text-sm">Favorite Game: {profileData.favoriteGame || "Not set"}</span>
                    </div>
                    <Button onClick={() => setIsEditing(true)} className="w-full" variant="outline">
                      <Settings className="h-4 w-4 mr-2" />
                      Edit Profile
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Notifications */}
            <Card className="mt-6">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Bell className="h-5 w-5" />
                  Notifications
                  {unreadNotifications.length > 0 && (
                    <Badge variant="destructive" className="ml-auto">
                      {unreadNotifications.length}
                    </Badge>
                  )}
                </CardTitle>
              </CardHeader>
              <CardContent>
                {notifications.length === 0 ? (
                  <p className="text-muted-foreground text-sm">No notifications yet.</p>
                ) : (
                  <div className="space-y-3">
                    {notifications.slice(0, 5).map((notification) => (
                      <div
                        key={notification.id}
                        className={`p-3 rounded-lg border ${notification.read ? "bg-muted/50" : "bg-primary/5 border-primary/20"}`}
                        onClick={() => markNotificationRead(notification.id)}
                      >
                        <h4 className="font-medium text-sm">{notification.title}</h4>
                        <p className="text-xs text-muted-foreground mt-1">{notification.message}</p>
                        <p className="text-xs text-muted-foreground mt-2">
                          {new Date(notification.timestamp).toLocaleDateString()}
                        </p>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Activity & Favorites */}
          <div className="lg:col-span-2 space-y-6">
            {/* Favorites */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Heart className="h-5 w-5" />
                  My Favorites
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <h4 className="font-medium mb-2">Games ({favorites.games.length})</h4>
                    <div className="space-y-1">
                      {favorites.games.length === 0 ? (
                        <p className="text-sm text-muted-foreground">No favorite games</p>
                      ) : (
                        favorites.games.map((gameId) => {
                          const game = games.find((g) => g.id === gameId)
                          return game ? (
                            <Badge key={gameId} variant="secondary" className="mr-1">
                              {game.name}
                            </Badge>
                          ) : null
                        })
                      )}
                    </div>
                  </div>
                  <div>
                    <h4 className="font-medium mb-2">Players ({favorites.players.length})</h4>
                    <div className="space-y-1">
                      {favorites.players.length === 0 ? (
                        <p className="text-sm text-muted-foreground">No favorite players</p>
                      ) : (
                        favorites.players.map((playerId) => (
                          <Badge key={playerId} variant="secondary" className="mr-1">
                            Player {playerId}
                          </Badge>
                        ))
                      )}
                    </div>
                  </div>
                  <div>
                    <h4 className="font-medium mb-2">Matches ({favorites.matches.length})</h4>
                    <div className="space-y-1">
                      {favorites.matches.length === 0 ? (
                        <p className="text-sm text-muted-foreground">No favorite matches</p>
                      ) : (
                        favorites.matches.map((matchId) => {
                          const match = matches.find((m) => m.id === matchId)
                          return match ? (
                            <Badge key={matchId} variant="secondary" className="mr-1">
                              {match.homeTeam} vs {match.awayTeam}
                            </Badge>
                          ) : null
                        })
                      )}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Match History */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Calendar className="h-5 w-5" />
                  Match History
                </CardTitle>
              </CardHeader>
              <CardContent>
                {userMatches.length === 0 ? (
                  <p className="text-muted-foreground">No match history yet.</p>
                ) : (
                  <div className="space-y-3">
                    {userMatches.map((match) => (
                      <div key={match.id} className="flex items-center justify-between p-3 border rounded-lg">
                        <div>
                          <h4 className="font-medium">
                            {match.homeTeam} vs {match.awayTeam}
                          </h4>
                          <p className="text-sm text-muted-foreground">
                            {match.date} • {match.time}
                          </p>
                        </div>
                        <Badge variant={match.status === "live" ? "destructive" : "secondary"}>{match.status}</Badge>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Ticket Purchases */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Ticket className="h-5 w-5" />
                  My Tickets
                </CardTitle>
              </CardHeader>
              <CardContent>
                {userTickets.length === 0 ? (
                  <p className="text-muted-foreground">No ticket purchases yet.</p>
                ) : (
                  <div className="space-y-3">
                    {userTickets.map((ticket) => (
                      <div key={ticket.id} className="flex items-center justify-between p-3 border rounded-lg">
                        <div>
                          <h4 className="font-medium">{ticket.session}</h4>
                          <p className="text-sm text-muted-foreground">
                            {ticket.date} • {ticket.venue}
                          </p>
                        </div>
                        <div className="text-right">
                          <p className="font-medium">${ticket.price}</p>
                          <Badge variant="secondary">{ticket.category}</Badge>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
