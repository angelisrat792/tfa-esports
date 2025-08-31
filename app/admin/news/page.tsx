"use client"

import type React from "react"

import { useState } from "react"
import { AuthGuard } from "@/components/auth-guard"
import AdminLayout from "@/components/admin-layout"
import { FileUpload } from "@/components/file-upload"
import { useDataStore, type NewsArticle } from "@/lib/data-store"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Checkbox } from "@/components/ui/checkbox"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Plus, Edit, Trash2, Calendar, User, Star } from "lucide-react"

function AdminNewsContent() {
  const { news, addNews, updateNews, deleteNews } = useDataStore()
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [editingNews, setEditingNews] = useState<NewsArticle | null>(null)
  const [formData, setFormData] = useState({
    title: "",
    content: "",
    category: "announcement" as "announcement" | "player-news" | "tournament-update",
    author: "",
    featured: false,
    image: null as string | null,
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    if (editingNews) {
      updateNews(editingNews.id, formData)
    } else {
      addNews(formData)
    }

    setIsDialogOpen(false)
    setEditingNews(null)
    resetForm()
  }

  const handleEdit = (article: NewsArticle) => {
    setEditingNews(article)
    setFormData({
      title: article.title,
      content: article.content,
      category: article.category,
      author: article.author,
      featured: article.featured,
      image: (article as any).image || null,
    })
    setIsDialogOpen(true)
  }

  const handleDelete = (id: string) => {
    if (confirm("Are you sure you want to delete this article?")) {
      deleteNews(id)
    }
  }

  const resetForm = () => {
    setEditingNews(null)
    setFormData({
      title: "",
      content: "",
      category: "announcement",
      author: "",
      featured: false,
      image: null,
    })
  }

  const getCategoryColor = (category: string) => {
    switch (category) {
      case "announcement":
        return "bg-blue-500"
      case "player-news":
        return "bg-green-500"
      case "tournament-update":
        return "bg-purple-500"
      default:
        return "bg-gray-500"
    }
  }

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-serif font-bold">News Management</h1>
            <p className="text-muted-foreground">Manage news articles and announcements</p>
          </div>
          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger asChild>
              <Button onClick={resetForm}>
                <Plus className="h-4 w-4 mr-2" />
                Add Article
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[600px] max-h-[80vh] overflow-y-auto">
              <DialogHeader>
                <DialogTitle>{editingNews ? "Edit Article" : "Add New Article"}</DialogTitle>
                <DialogDescription>
                  {editingNews ? "Update article information" : "Create a new news article"}
                </DialogDescription>
              </DialogHeader>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="title">Title</Label>
                  <Input
                    id="title"
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    placeholder="Article title"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="category">Category</Label>
                  <Select
                    value={formData.category}
                    onValueChange={(value: "announcement" | "player-news" | "tournament-update") =>
                      setFormData({ ...formData, category: value })
                    }
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="announcement">Announcement</SelectItem>
                      <SelectItem value="player-news">Player News</SelectItem>
                      <SelectItem value="tournament-update">Tournament Update</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="author">Author</Label>
                  <Input
                    id="author"
                    value={formData.author}
                    onChange={(e) => setFormData({ ...formData, author: e.target.value })}
                    placeholder="Article author"
                    required
                  />
                </div>
                <FileUpload
                  label="Article Image"
                  currentImage={formData.image}
                  onImageChange={(imageUrl) => setFormData({ ...formData, image: imageUrl })}
                />
                <div className="space-y-2">
                  <Label htmlFor="content">Content</Label>
                  <Textarea
                    id="content"
                    value={formData.content}
                    onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                    placeholder="Article content"
                    rows={6}
                    required
                  />
                </div>
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="featured"
                    checked={formData.featured}
                    onCheckedChange={(checked) => setFormData({ ...formData, featured: !!checked })}
                  />
                  <Label htmlFor="featured">Featured article</Label>
                </div>
                <div className="flex justify-end space-x-2">
                  <Button type="button" variant="outline" onClick={() => setIsDialogOpen(false)}>
                    Cancel
                  </Button>
                  <Button type="submit">{editingNews ? "Update Article" : "Add Article"}</Button>
                </div>
              </form>
            </DialogContent>
          </Dialog>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {news.map((article) => (
            <Card key={article.id}>
              <CardHeader>
                {(article as any).image && (
                  <div className="w-full h-32 mb-3 rounded-lg overflow-hidden">
                    <img
                      src={(article as any).image || "/placeholder.svg"}
                      alt={article.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                )}
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <CardTitle className="text-lg flex items-center space-x-2">
                      <span>{article.title}</span>
                      {article.featured && <Star className="h-4 w-4 text-yellow-500" />}
                    </CardTitle>
                    <CardDescription className="mt-1">
                      <Badge className={getCategoryColor(article.category)}>{article.category.replace("-", " ")}</Badge>
                    </CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-4 line-clamp-3">{article.content}</p>
                <div className="flex items-center justify-between text-xs text-muted-foreground mb-4">
                  <div className="flex items-center space-x-2">
                    <User className="h-3 w-3" />
                    <span>{article.author}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Calendar className="h-3 w-3" />
                    <span>{article.publishedAt}</span>
                  </div>
                </div>
                <div className="flex justify-end space-x-2">
                  <Button size="sm" variant="outline" onClick={() => handleEdit(article)}>
                    <Edit className="h-3 w-3 mr-1" />
                    Edit
                  </Button>
                  <Button size="sm" variant="outline" onClick={() => handleDelete(article.id)}>
                    <Trash2 className="h-3 w-3 mr-1" />
                    Delete
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {news.length === 0 && (
          <div className="text-center py-12">
            <p className="text-muted-foreground">No articles found. Add your first article to get started.</p>
          </div>
        )}
      </div>
    </AdminLayout>
  )
}

export default function AdminNewsPage() {
  return (
    <AuthGuard requireAdmin={true} redirectTo="/login">
      <AdminNewsContent />
    </AuthGuard>
  )
}
