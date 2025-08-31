"use client"

import type React from "react"

import { useState } from "react"
import { AuthGuard } from "@/components/auth-guard"
import AdminLayout from "@/components/admin-layout"
import { useDataStore, type Match } from "@/lib/data-store"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Plus, Edit, Trash2, MapPin, Clock, Users } from "lucide-react"

function AdminMatchesContent() {
  const { matches, games, addMatch, updateMatch, deleteMatch } = useDataStore()
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [editingMatch, setEditingMatch] = useState<Match | null>(null)
  const [formData, setFormData] = useState({
    gameId: "",
    team1: "",
    team2: "",
    date: "",
    time: "",
    venue: "",
    status: "upcoming" as "upcoming" | "live" | "completed",
    score: "",
    viewers: 0,
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    const matchData = {
      ...formData,
      score: formData.score || undefined,
      viewers: formData.viewers || undefined,
    }

    if (editingMatch) {
      updateMatch(editingMatch.id, matchData)
    } else {
      addMatch(matchData)
    }

    setIsDialogOpen(false)
    setEditingMatch(null)
    resetForm()
  }

  const handleEdit = (match: Match) => {
    setEditingMatch(match)
    setFormData({
      gameId: match.gameId,
      team1: match.team1,
      team2: match.team2,
      date: match.date,
      time: match.time,
      venue: match.venue,
      status: match.status,
      score: match.score || "",
      viewers: match.viewers || 0,
    })
    setIsDialogOpen(true)
  }

  const handleDelete = (id: string) => {
    if (confirm("Are you sure you want to delete this match?")) {
      deleteMatch(id)
    }
  }

  const resetForm = () => {
    setEditingMatch(null)
    setFormData({
      gameId: "",
      team1: "",
      team2: "",
      date: "",
      time: "",
      venue: "",
      status: "upcoming",
      score: "",
      viewers: 0,
    })
  }

  const getGameName = (gameId: string) => {
    const game = games.find((g) => g.id === gameId)
    return game?.name || "Unknown Game"
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "live":
        return "bg-red-500"
      case "completed":
        return "bg-green-500"
      default:
        return "bg-blue-500"
    }
  }

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-serif font-bold">Matches Management</h1>
            <p className="text-muted-foreground">Manage tournament matches and schedules</p>
          </div>
          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger asChild>
              <Button onClick={resetForm}>
                <Plus className="h-4 w-4 mr-2" />
                Add Match
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[500px]">
              <DialogHeader>
                <DialogTitle>{editingMatch ? "Edit Match" : "Add New Match"}</DialogTitle>
                <DialogDescription>
                  {editingMatch ? "Update match information" : "Schedule a new match"}
                </DialogDescription>
              </DialogHeader>
              <form onSubmit={handleSubmit} className="space-y-4">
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
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="team1">Team 1</Label>
                    <Input
                      id="team1"
                      value={formData.team1}
                      onChange={(e) => setFormData({ ...formData, team1: e.target.value })}
                      placeholder="Team/Player 1"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="team2">Team 2</Label>
                    <Input
                      id="team2"
                      value={formData.team2}
                      onChange={(e) => setFormData({ ...formData, team2: e.target.value })}
                      placeholder="Team/Player 2"
                      required
                    />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="date">Date</Label>
                    <Input
                      id="date"
                      type="date"
                      value={formData.date}
                      onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="time">Time</Label>
                    <Input
                      id="time"
                      type="time"
                      value={formData.time}
                      onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                      required
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="venue">Venue</Label>
                  <Input
                    id="venue"
                    value={formData.venue}
                    onChange={(e) => setFormData({ ...formData, venue: e.target.value })}
                    placeholder="Match venue"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="status">Status</Label>
                  <Select
                    value={formData.status}
                    onValueChange={(value: "upcoming" | "live" | "completed") =>
                      setFormData({ ...formData, status: value })
                    }
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="upcoming">Upcoming</SelectItem>
                      <SelectItem value="live">Live</SelectItem>
                      <SelectItem value="completed">Completed</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                {formData.status !== "upcoming" && (
                  <div className="space-y-2">
                    <Label htmlFor="score">Score (optional)</Label>
                    <Input
                      id="score"
                      value={formData.score}
                      onChange={(e) => setFormData({ ...formData, score: e.target.value })}
                      placeholder="e.g., 2-1, Team A 245/4"
                    />
                  </div>
                )}
                <div className="space-y-2">
                  <Label htmlFor="viewers">Viewers (optional)</Label>
                  <Input
                    id="viewers"
                    type="number"
                    value={formData.viewers}
                    onChange={(e) => setFormData({ ...formData, viewers: Number.parseInt(e.target.value) || 0 })}
                    placeholder="Number of viewers"
                    min="0"
                  />
                </div>
                <div className="flex justify-end space-x-2">
                  <Button type="button" variant="outline" onClick={() => setIsDialogOpen(false)}>
                    Cancel
                  </Button>
                  <Button type="submit">{editingMatch ? "Update Match" : "Add Match"}</Button>
                </div>
              </form>
            </DialogContent>
          </Dialog>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {matches.map((match) => (
            <Card key={match.id}>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="text-lg">
                    {match.team1} vs {match.team2}
                  </CardTitle>
                  <Badge className={getStatusColor(match.status)}>{match.status}</Badge>
                </div>
                <CardDescription>{getGameName(match.gameId)}</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-2 text-sm">
                  <div className="flex items-center space-x-2">
                    <Clock className="h-4 w-4" />
                    <span>
                      {match.date} at {match.time}
                    </span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <MapPin className="h-4 w-4" />
                    <span>{match.venue}</span>
                  </div>
                  {match.viewers && (
                    <div className="flex items-center space-x-2">
                      <Users className="h-4 w-4" />
                      <span>{match.viewers.toLocaleString()} viewers</span>
                    </div>
                  )}
                  {match.score && <div className="font-medium text-accent">Score: {match.score}</div>}
                </div>
                <div className="flex justify-end space-x-2 mt-4">
                  <Button size="sm" variant="outline" onClick={() => handleEdit(match)}>
                    <Edit className="h-3 w-3 mr-1" />
                    Edit
                  </Button>
                  <Button size="sm" variant="outline" onClick={() => handleDelete(match.id)}>
                    <Trash2 className="h-3 w-3 mr-1" />
                    Delete
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {matches.length === 0 && (
          <div className="text-center py-12">
            <p className="text-muted-foreground">No matches found. Add your first match to get started.</p>
          </div>
        )}
      </div>
    </AdminLayout>
  )
}

export default function AdminMatchesPage() {
  return (
    <AuthGuard requireAdmin={true} redirectTo="/login">
      <AdminMatchesContent />
    </AuthGuard>
  )
}
