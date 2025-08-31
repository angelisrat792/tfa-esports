"use client"

import { useAuth } from "@/lib/auth"
import { useUserEngagement } from "@/lib/user-engagement"
import { Button } from "@/components/ui/button"
import { Heart } from "lucide-react"

interface FavoriteButtonProps {
  type: "games" | "players" | "matches"
  itemId: string
  className?: string
}

export function FavoriteButton({ type, itemId, className }: FavoriteButtonProps) {
  const { user } = useAuth()
  const { toggleFavorite, isFavorite } = useUserEngagement()

  if (!user) return null

  const isItemFavorite = isFavorite(type, itemId)

  return (
    <Button
      variant={isItemFavorite ? "default" : "outline"}
      size="sm"
      onClick={() => toggleFavorite(type, itemId)}
      className={className}
    >
      <Heart className={`h-4 w-4 mr-1 ${isItemFavorite ? "fill-current" : ""}`} />
      {isItemFavorite ? "Favorited" : "Add to Favorites"}
    </Button>
  )
}
