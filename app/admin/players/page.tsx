"use client"

import type React from "react"

import { useState } from "react"
import { useDataStore, type Player } from "@/lib/data-store"
import { AuthGuard } from "@/components/auth-guard"
import AdminLayout from "@/components/admin-layout"
import { FileUpload } from "@/components/file-upload"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Plus, Edit, Trash2, Trophy, Target, Flag } from "lucide-react"

function AdminPlayersContent() {
  const { players, games, addPlayer, updatePlayer, deletePlayer } = useDataStore()
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [editingPlayer, setEditingPlayer] = useState<Player | null>(null)
  const [formData, setFormData] = useState({
    name: "",
    gameId: "",
    rank: 1,
    points: 0,
    wins: 0,
    losses: 0,
    country: "",
    status: "active" as "active" | "inactive",
    avatar: null as string | null,
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    if (editingPlayer) {
      updatePlayer(editingPlayer.id, formData)
    } else {
      addPlayer(formData)
    }

    setIsDialogOpen(false)
    setEditingPlayer(null)
    resetForm()
  }

  const handleEdit = (player: Player) => {
    setEditingPlayer(player)
    setFormData({
      name: player.name,
      gameId: player.gameId,
      rank: player.rank,
      points: player.points,
      wins: player.wins,
      losses: player.losses,
      country: player.country,
      status: player.status,
      avatar: player.avatar || null,
    })
    setIsDialogOpen(true)
  }

  const handleDelete = (id: string) => {
    if (confirm("Are you sure you want to delete this player?")) {
      deletePlayer(id)
    }
  }

  const resetForm = () => {
    setEditingPlayer(null)
    setFormData({
      name: "",
      gameId: "",
      rank: 1,
      points: 0,
      wins: 0,
      losses: 0,
      country: "",
      status: "active",
      avatar: null,
    })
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

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-serif font-bold">Players Management</h1>
            <p className="text-muted-foreground">Manage player profiles and statistics</p>
          </div>
          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger asChild>
              <Button onClick={resetForm}>
                <Plus className="h-4 w-4 mr-2" />
                Add Player
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[500px] max-h-[80vh] overflow-y-auto">
              <DialogHeader>
                <DialogTitle>{editingPlayer ? "Edit Player" : "Add New Player"}</DialogTitle>
                <DialogDescription>
                  {editingPlayer ? "Update player information" : "Register a new player"}
                </DialogDescription>
              </DialogHeader>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="name">Player Name</Label>
                  <Input
                    id="name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Player full name"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="gameId">Game</Label>
                  <Select
                    value={formData.gameId}
                    onValueChange={(value) => setFormData({ ...formData, gameId: value })}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select game" />
                    </SelectTrigger>
                    <SelectContent>
                      {games.map((game) => (
                        <SelectItem key={game.id} value={game.id}>
                          {game.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <FileUpload
                  label="Player Avatar"
                  currentImage={formData.avatar}
                  onImageChange={(imageUrl) => setFormData({ ...formData, avatar: imageUrl })}
                />
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="rank">Rank</Label>
                    <Input
                      id="rank"
                      type="number"
                      value={formData.rank}
                      onChange={(e) => setFormData({ ...formData, rank: Number.parseInt(e.target.value) || 1 })}
                      min="1"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="points">Points</Label>
                    <Input
                      id="points"
                      type="number"
                      value={formData.points}
                      onChange={(e) => setFormData({ ...formData, points: Number.parseInt(e.target.value) || 0 })}
                      min="0"
                      required
                    />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="wins">Wins</Label>
                    <Input
                      id="wins"
                      type="number"
                      value={formData.wins}
                      onChange={(e) => setFormData({ ...formData, wins: Number.parseInt(e.target.value) || 0 })}
                      min="0"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="losses">Losses</Label>
                    <Input
                      id="losses"
                      type="number"
                      value={formData.losses}
                      onChange={(e) => setFormData({ ...formData, losses: Number.parseInt(e.target.value) || 0 })}
                      min="0"
                      required
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="country">Country</Label>
                  <Input
                    id="country"
                    value={formData.country}
                    onChange={(e) => setFormData({ ...formData, country: e.target.value })}
                    placeholder="Player country"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="status">Status</Label>
                  <Select
                    value={formData.status}
                    onValueChange={(value: "active" | "inactive") => setFormData({ ...formData, status: value })}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="active">Active</SelectItem>
                      <SelectItem value="inactive">Inactive</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="flex justify-end space-x-2">
                  <Button type="button" variant="outline" onClick={() => setIsDialogOpen(false)}>
                    Cancel
                  </Button>
                  <Button type="submit">{editingPlayer ? "Update Player" : "Add Player"}</Button>
                </div>
              </form>
            </DialogContent>
          </Dialog>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {players.map((player) => (
            <Card key={player.id}>
              <CardHeader>
                <div className="flex items-center space-x-3">
                  <Avatar>
                    <AvatarImage src={player.avatar || "/placeholder.svg"} alt={player.name} />
                    <AvatarFallback>{player.name.charAt(0)}</AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <CardTitle className="text-lg">{player.name}</CardTitle>
                    <CardDescription>{getGameName(player.gameId)}</CardDescription>
                  </div>
                  <Badge variant={player.status === "active" ? "default" : "secondary"}>{player.status}</Badge>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <Trophy className="h-4 w-4 text-yellow-500" />
                      <span className="text-sm">Rank #{player.rank}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Target className="h-4 w-4 text-blue-500" />
                      <span className="text-sm">{player.points} pts</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <Flag className="h-4 w-4 text-green-500" />
                      <span className="text-sm">{player.country}</span>
                    </div>
                    <div className="text-sm">
                      <span className="text-green-600">{player.wins}W</span> /{" "}
                      <span className="text-red-600">{player.losses}L</span>
                    </div>
                  </div>
                  <div className="text-center">
                    <div className="text-lg font-bold text-accent">{getWinRate(player.wins, player.losses)}%</div>
                    <div className="text-xs text-muted-foreground">Win Rate</div>
                  </div>
                </div>
                <div className="flex justify-end space-x-2 mt-4">
                  <Button size="sm" variant="outline" onClick={() => handleEdit(player)}>
                    <Edit className="h-3 w-3 mr-1" />
                    Edit
                  </Button>
                  <Button size="sm" variant="outline" onClick={() => handleDelete(player.id)}>
                    <Trash2 className="h-3 w-3 mr-1" />
                    Delete
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {players.length === 0 && (
          <div className="text-center py-12">
            <p className="text-muted-foreground">No players found. Add your first player to get started.</p>
          </div>
        )}
      </div>
    </AdminLayout>
  )
}

export default function AdminPlayersPage() {
  return (
    <AuthGuard requireAdmin={true} redirectTo="/login">
      <AdminPlayersContent />
    </AuthGuard>
  )
}
