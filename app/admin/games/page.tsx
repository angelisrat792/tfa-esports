"use client"

import type React from "react"

import { useState } from "react"
import { useDataStore, type Game } from "@/lib/data-store"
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
import { Plus, Edit, Trash2, Users, Calendar } from "lucide-react"

function AdminGamesContent() {
  const { games, addGame, updateGame, deleteGame } = useDataStore()
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [editingGame, setEditingGame] = useState<Game | null>(null)
  const [formData, setFormData] = useState({
    name: "",
    category: "",
    description: "",
    playerCount: 0,
    status: "active" as "active" | "inactive",
    coverImage: null as string | null,
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    if (editingGame) {
      updateGame(editingGame.id, formData)
    } else {
      addGame(formData)
    }

    setIsDialogOpen(false)
    setEditingGame(null)
    setFormData({
      name: "",
      category: "",
      description: "",
      playerCount: 0,
      status: "active",
      coverImage: null,
    })
  }

  const handleEdit = (game: Game) => {
    setEditingGame(game)
    setFormData({
      name: game.name,
      category: game.category,
      description: game.description,
      playerCount: game.playerCount,
      status: game.status,
      coverImage: (game as any).coverImage || null,
    })
    setIsDialogOpen(true)
  }

  const handleDelete = (id: string) => {
    if (confirm("Are you sure you want to delete this game?")) {
      deleteGame(id)
    }
  }

  const resetForm = () => {
    setEditingGame(null)
    setFormData({
      name: "",
      category: "",
      description: "",
      playerCount: 0,
      status: "active",
      coverImage: null,
    })
  }

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-serif font-bold">Games Management</h1>
            <p className="text-muted-foreground">Manage tournament games and categories</p>
          </div>
          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger asChild>
              <Button onClick={resetForm}>
                <Plus className="h-4 w-4 mr-2" />
                Add Game
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[500px] max-h-[80vh] overflow-y-auto">
              <DialogHeader>
                <DialogTitle>{editingGame ? "Edit Game" : "Add New Game"}</DialogTitle>
                <DialogDescription>
                  {editingGame ? "Update game information" : "Create a new game category"}
                </DialogDescription>
              </DialogHeader>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="name">Game Name</Label>
                  <Input
                    id="name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="e.g., Football, Cricket, League of Legends"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="category">Category</Label>
                  <Select
                    value={formData.category}
                    onValueChange={(value) => setFormData({ ...formData, category: value })}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select category" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Sports">Sports</SelectItem>
                      <SelectItem value="Esports">Esports</SelectItem>
                      <SelectItem value="Board Games">Board Games</SelectItem>
                      <SelectItem value="Card Games">Card Games</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="description">Description</Label>
                  <Textarea
                    id="description"
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    placeholder="Brief description of the game"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="playerCount">Player Count</Label>
                  <Input
                    id="playerCount"
                    type="number"
                    value={formData.playerCount}
                    onChange={(e) => setFormData({ ...formData, playerCount: Number.parseInt(e.target.value) || 0 })}
                    placeholder="Number of registered players"
                    min="0"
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
                <FileUpload
                  label="Cover Image"
                  currentImage={formData.coverImage}
                  onImageChange={(imageUrl) => setFormData({ ...formData, coverImage: imageUrl })}
                />
                <div className="flex justify-end space-x-2">
                  <Button type="button" variant="outline" onClick={() => setIsDialogOpen(false)}>
                    Cancel
                  </Button>
                  <Button type="submit">{editingGame ? "Update Game" : "Add Game"}</Button>
                </div>
              </form>
            </DialogContent>
          </Dialog>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {games.map((game) => (
            <Card key={game.id}>
              <CardHeader>
                {(game as any).coverImage && (
                  <div className="w-full h-32 mb-3 rounded-lg overflow-hidden">
                    <img
                      src={(game as any).coverImage || "/placeholder.svg"}
                      alt={game.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                )}
                <div className="flex items-center justify-between">
                  <CardTitle className="text-lg">{game.name}</CardTitle>
                  <Badge variant={game.status === "active" ? "default" : "secondary"}>{game.status}</Badge>
                </div>
                <CardDescription>{game.category}</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-4">{game.description}</p>
                <div className="flex items-center justify-between text-sm">
                  <div className="flex items-center space-x-1">
                    <Users className="h-4 w-4" />
                    <span>{game.playerCount} players</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Calendar className="h-4 w-4" />
                    <span>{game.createdAt}</span>
                  </div>
                </div>
                <div className="flex justify-end space-x-2 mt-4">
                  <Button size="sm" variant="outline" onClick={() => handleEdit(game)}>
                    <Edit className="h-3 w-3 mr-1" />
                    Edit
                  </Button>
                  <Button size="sm" variant="outline" onClick={() => handleDelete(game.id)}>
                    <Trash2 className="h-3 w-3 mr-1" />
                    Delete
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {games.length === 0 && (
          <div className="text-center py-12">
            <p className="text-muted-foreground">No games found. Add your first game to get started.</p>
          </div>
        )}
      </div>
    </AdminLayout>
  )
}

export default function AdminGamesPage() {
  return (
    <AuthGuard requireAdmin={true} redirectTo="/login">
      <AdminGamesContent />
    </AuthGuard>
  )
}
