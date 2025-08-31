"use client"

import type React from "react"

import { useState } from "react"
import { useDataStore, type Tournament } from "@/lib/data-store"
import { AuthGuard } from "@/components/auth-guard"
import AdminLayout from "@/components/admin-layout"
import { FileUpload } from "@/components/file-upload"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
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
import { Plus, Edit, Trash2, Calendar, Users, Trophy, Target } from "lucide-react"

function AdminTournamentsContent() {
  const { tournaments, games, teams, addTournament, updateTournament, deleteTournament } = useDataStore()
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [editingTournament, setEditingTournament] = useState<Tournament | null>(null)
  const [formData, setFormData] = useState({
    name: "",
    gameId: "",
    type: "knockout" as "knockout" | "league" | "group",
    status: "upcoming" as "upcoming" | "ongoing" | "completed",
    startDate: "",
    endDate: "",
    teams: [] as string[],
    matches: [] as string[],
    coverImage: null as string | null,
    description: "",
    prizePool: "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    if (editingTournament) {
      updateTournament(editingTournament.id, formData)
    } else {
      addTournament(formData)
    }

    setIsDialogOpen(false)
    setEditingTournament(null)
    resetForm()
  }

  const handleEdit = (tournament: Tournament) => {
    setEditingTournament(tournament)
    setFormData({
      name: tournament.name,
      gameId: tournament.gameId,
      type: tournament.type,
      status: tournament.status,
      startDate: tournament.startDate,
      endDate: tournament.endDate,
      teams: tournament.teams,
      matches: tournament.matches,
      coverImage: (tournament as any).coverImage || null,
      description: (tournament as any).description || "",
      prizePool: (tournament as any).prizePool || "",
    })
    setIsDialogOpen(true)
  }

  const handleDelete = (id: string) => {
    if (confirm("Are you sure you want to delete this tournament?")) {
      deleteTournament(id)
    }
  }

  const resetForm = () => {
    setEditingTournament(null)
    setFormData({
      name: "",
      gameId: "",
      type: "knockout",
      status: "upcoming",
      startDate: "",
      endDate: "",
      teams: [],
      matches: [],
      coverImage: null,
      description: "",
      prizePool: "",
    })
  }

  const getGameName = (gameId: string) => {
    const game = games.find((g) => g.id === gameId)
    return game?.name || "Unknown Game"
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "ongoing":
        return "bg-green-500"
      case "completed":
        return "bg-gray-500"
      default:
        return "bg-blue-500"
    }
  }

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "knockout":
        return <Target className="h-4 w-4" />
      case "league":
        return <Trophy className="h-4 w-4" />
      case "group":
        return <Users className="h-4 w-4" />
      default:
        return <Trophy className="h-4 w-4" />
    }
  }

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-serif font-bold">Tournaments Management</h1>
            <p className="text-muted-foreground">Manage tournament competitions and brackets</p>
          </div>
          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger asChild>
              <Button onClick={resetForm}>
                <Plus className="h-4 w-4 mr-2" />
                Add Tournament
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[500px] max-h-[80vh] overflow-y-auto">
              <DialogHeader>
                <DialogTitle>{editingTournament ? "Edit Tournament" : "Add New Tournament"}</DialogTitle>
                <DialogDescription>
                  {editingTournament ? "Update tournament information" : "Create a new tournament"}
                </DialogDescription>
              </DialogHeader>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="name">Tournament Name</Label>
                  <Input
                    id="name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="e.g., Premier League Cup, World Championship"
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
                  label="Tournament Cover Image"
                  currentImage={formData.coverImage}
                  onImageChange={(imageUrl) => setFormData({ ...formData, coverImage: imageUrl })}
                />
                <div className="space-y-2">
                  <Label htmlFor="description">Description</Label>
                  <Textarea
                    id="description"
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    placeholder="Tournament description"
                    rows={3}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="prizePool">Prize Pool</Label>
                  <Input
                    id="prizePool"
                    value={formData.prizePool}
                    onChange={(e) => setFormData({ ...formData, prizePool: e.target.value })}
                    placeholder="e.g., $10,000, 1 BTC"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="type">Tournament Type</Label>
                    <Select
                      value={formData.type}
                      onValueChange={(value: "knockout" | "league" | "group") =>
                        setFormData({ ...formData, type: value })
                      }
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="knockout">Knockout</SelectItem>
                        <SelectItem value="league">League</SelectItem>
                        <SelectItem value="group">Group Stage</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="status">Status</Label>
                    <Select
                      value={formData.status}
                      onValueChange={(value: "upcoming" | "ongoing" | "completed") =>
                        setFormData({ ...formData, status: value })
                      }
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="upcoming">Upcoming</SelectItem>
                        <SelectItem value="ongoing">Ongoing</SelectItem>
                        <SelectItem value="completed">Completed</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="startDate">Start Date</Label>
                    <Input
                      id="startDate"
                      type="date"
                      value={formData.startDate}
                      onChange={(e) => setFormData({ ...formData, startDate: e.target.value })}
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="endDate">End Date</Label>
                    <Input
                      id="endDate"
                      type="date"
                      value={formData.endDate}
                      onChange={(e) => setFormData({ ...formData, endDate: e.target.value })}
                      required
                    />
                  </div>
                </div>
                <div className="flex justify-end space-x-2">
                  <Button type="button" variant="outline" onClick={() => setIsDialogOpen(false)}>
                    Cancel
                  </Button>
                  <Button type="submit">{editingTournament ? "Update Tournament" : "Add Tournament"}</Button>
                </div>
              </form>
            </DialogContent>
          </Dialog>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {tournaments.map((tournament) => (
            <Card key={tournament.id}>
              <CardHeader>
                {(tournament as any).coverImage && (
                  <div className="w-full h-32 mb-3 rounded-lg overflow-hidden">
                    <img
                      src={(tournament as any).coverImage || "/placeholder.svg"}
                      alt={tournament.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                )}
                <div className="flex items-center justify-between">
                  <CardTitle className="text-lg flex items-center space-x-2">
                    {getTypeIcon(tournament.type)}
                    <span>{tournament.name}</span>
                  </CardTitle>
                  <Badge className={getStatusColor(tournament.status)}>{tournament.status}</Badge>
                </div>
                <CardDescription>{getGameName(tournament.gameId)}</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {(tournament as any).description && (
                    <p className="text-sm text-muted-foreground">{(tournament as any).description}</p>
                  )}
                  {(tournament as any).prizePool && (
                    <div className="text-sm font-medium text-green-600">
                      Prize Pool: {(tournament as any).prizePool}
                    </div>
                  )}
                  <div className="flex items-center justify-between text-sm">
                    <div className="flex items-center space-x-2">
                      <Calendar className="h-4 w-4 text-blue-500" />
                      <span>{tournament.startDate}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Calendar className="h-4 w-4 text-red-500" />
                      <span>{tournament.endDate}</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <div className="flex items-center space-x-2">
                      <Users className="h-4 w-4 text-green-500" />
                      <span>{tournament.teams.length} teams</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Trophy className="h-4 w-4 text-yellow-500" />
                      <span>{tournament.matches.length} matches</span>
                    </div>
                  </div>
                  <div className="text-center">
                    <Badge variant="outline" className="capitalize">
                      {tournament.type} Format
                    </Badge>
                  </div>
                </div>
                <div className="flex justify-end space-x-2 mt-4">
                  <Button size="sm" variant="outline" onClick={() => handleEdit(tournament)}>
                    <Edit className="h-3 w-3 mr-1" />
                    Edit
                  </Button>
                  <Button size="sm" variant="outline" onClick={() => handleDelete(tournament.id)}>
                    <Trash2 className="h-3 w-3 mr-1" />
                    Delete
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {tournaments.length === 0 && (
          <div className="text-center py-12">
            <p className="text-muted-foreground">No tournaments found. Add your first tournament to get started.</p>
          </div>
        )}
      </div>
    </AdminLayout>
  )
}

export default function AdminTournamentsPage() {
  return (
    <AuthGuard requireAdmin={true} redirectTo="/login">
      <AdminTournamentsContent />
    </AuthGuard>
  )
}
