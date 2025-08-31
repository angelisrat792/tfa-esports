"use client"

import type React from "react"

import { useState } from "react"
import { useDataStore, type TicketPackage } from "@/lib/data-store"
import { AuthGuard } from "@/components/auth-guard"
import AdminLayout from "@/components/admin-layout"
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
import { Plus, Edit, Trash2, DollarSign, Package, Users } from "lucide-react"

function AdminTicketsContent() {
  const { tickets, addTicket, updateTicket, deleteTicket } = useDataStore()
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [editingTicket, setEditingTicket] = useState<TicketPackage | null>(null)
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    price: 0,
    features: [] as string[],
    availability: 0,
    category: "individual" as "individual" | "package",
  })
  const [featureInput, setFeatureInput] = useState("")

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    if (editingTicket) {
      updateTicket(editingTicket.id, formData)
    } else {
      addTicket(formData)
    }

    setIsDialogOpen(false)
    setEditingTicket(null)
    resetForm()
  }

  const handleEdit = (ticket: TicketPackage) => {
    setEditingTicket(ticket)
    setFormData({
      name: ticket.name,
      description: ticket.description,
      price: ticket.price,
      features: [...ticket.features],
      availability: ticket.availability,
      category: ticket.category,
    })
    setIsDialogOpen(true)
  }

  const handleDelete = (id: string) => {
    if (confirm("Are you sure you want to delete this ticket package?")) {
      deleteTicket(id)
    }
  }

  const resetForm = () => {
    setEditingTicket(null)
    setFormData({
      name: "",
      description: "",
      price: 0,
      features: [],
      availability: 0,
      category: "individual",
    })
    setFeatureInput("")
  }

  const addFeature = () => {
    if (featureInput.trim() && !formData.features.includes(featureInput.trim())) {
      setFormData({
        ...formData,
        features: [...formData.features, featureInput.trim()],
      })
      setFeatureInput("")
    }
  }

  const removeFeature = (index: number) => {
    setFormData({
      ...formData,
      features: formData.features.filter((_, i) => i !== index),
    })
  }

  const handleFeatureKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      e.preventDefault()
      addFeature()
    }
  }

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-serif font-bold">Tickets Management</h1>
            <p className="text-muted-foreground">Manage ticket packages and pricing</p>
          </div>
          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger asChild>
              <Button onClick={resetForm}>
                <Plus className="h-4 w-4 mr-2" />
                Add Ticket Package
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[500px]">
              <DialogHeader>
                <DialogTitle>{editingTicket ? "Edit Ticket Package" : "Add New Ticket Package"}</DialogTitle>
                <DialogDescription>
                  {editingTicket ? "Update ticket package information" : "Create a new ticket package"}
                </DialogDescription>
              </DialogHeader>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="name">Package Name</Label>
                  <Input
                    id="name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="e.g., VIP Experience, General Admission"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="category">Category</Label>
                  <Select
                    value={formData.category}
                    onValueChange={(value: "individual" | "package") => setFormData({ ...formData, category: value })}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="individual">Individual Ticket</SelectItem>
                      <SelectItem value="package">Package Deal</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="description">Description</Label>
                  <Textarea
                    id="description"
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    placeholder="Package description"
                    required
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="price">Price ($)</Label>
                    <Input
                      id="price"
                      type="number"
                      value={formData.price}
                      onChange={(e) => setFormData({ ...formData, price: Number.parseFloat(e.target.value) || 0 })}
                      min="0"
                      step="0.01"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="availability">Availability</Label>
                    <Input
                      id="availability"
                      type="number"
                      value={formData.availability}
                      onChange={(e) => setFormData({ ...formData, availability: Number.parseInt(e.target.value) || 0 })}
                      min="0"
                      required
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label>Features</Label>
                  <div className="flex space-x-2">
                    <Input
                      value={featureInput}
                      onChange={(e) => setFeatureInput(e.target.value)}
                      placeholder="Add a feature"
                      onKeyPress={handleFeatureKeyPress}
                    />
                    <Button type="button" onClick={addFeature}>
                      Add
                    </Button>
                  </div>
                  <div className="flex flex-wrap gap-2 mt-2">
                    {formData.features.map((feature, index) => (
                      <Badge
                        key={index}
                        variant="secondary"
                        className="cursor-pointer"
                        onClick={() => removeFeature(index)}
                      >
                        {feature} ×
                      </Badge>
                    ))}
                  </div>
                </div>
                <div className="flex justify-end space-x-2">
                  <Button type="button" variant="outline" onClick={() => setIsDialogOpen(false)}>
                    Cancel
                  </Button>
                  <Button type="submit">{editingTicket ? "Update Package" : "Add Package"}</Button>
                </div>
              </form>
            </DialogContent>
          </Dialog>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {tickets.map((ticket) => (
            <Card key={ticket.id}>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="text-lg">{ticket.name}</CardTitle>
                  <Badge variant={ticket.category === "package" ? "default" : "secondary"}>
                    {ticket.category === "package" ? (
                      <Package className="h-3 w-3 mr-1" />
                    ) : (
                      <Users className="h-3 w-3 mr-1" />
                    )}
                    {ticket.category}
                  </Badge>
                </div>
                <CardDescription>{ticket.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <DollarSign className="h-4 w-4 text-green-500" />
                      <span className="text-lg font-bold">${ticket.price}</span>
                    </div>
                    <div className="text-sm text-muted-foreground">{ticket.availability} available</div>
                  </div>
                  <div className="space-y-1">
                    <div className="text-sm font-medium">Features:</div>
                    <div className="flex flex-wrap gap-1">
                      {ticket.features.map((feature, index) => (
                        <Badge key={index} variant="outline" className="text-xs">
                          {feature}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>
                <div className="flex justify-end space-x-2 mt-4">
                  <Button size="sm" variant="outline" onClick={() => handleEdit(ticket)}>
                    <Edit className="h-3 w-3 mr-1" />
                    Edit
                  </Button>
                  <Button size="sm" variant="outline" onClick={() => handleDelete(ticket.id)}>
                    <Trash2 className="h-3 w-3 mr-1" />
                    Delete
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {tickets.length === 0 && (
          <div className="text-center py-12">
            <p className="text-muted-foreground">No ticket packages found. Add your first package to get started.</p>
          </div>
        )}
      </div>
    </AdminLayout>
  )
}

export default function AdminTicketsPage() {
  return (
    <AuthGuard requireAdmin={true} redirectTo="/login">
      <AdminTicketsContent />
    </AuthGuard>
  )
}
