"use client"

import type React from "react"

import { createContext, useContext, useState, useEffect } from "react"
import { useAuth } from "./auth"

interface Comment {
  id: string
  userId: string
  username: string
  avatar: string
  content: string
  timestamp: string
  parentId?: string
  replies?: Comment[]
}

interface Notification {
  id: string
  userId: string
  type: "match_reminder" | "ticket_confirmation" | "favorite_update"
  title: string
  message: string
  timestamp: string
  read: boolean
  actionUrl?: string
}

interface UserEngagementContextType {
  // Comments
  comments: Record<string, Comment[]>
  addComment: (entityId: string, content: string, parentId?: string) => void
  getComments: (entityId: string) => Comment[]

  // Favorites
  toggleFavorite: (type: "games" | "players" | "matches", itemId: string) => void
  isFavorite: (type: "games" | "players" | "matches", itemId: string) => boolean

  // Notifications
  notifications: Notification[]
  markNotificationRead: (notificationId: string) => void
  addNotification: (notification: Omit<Notification, "id" | "userId" | "timestamp" | "read">) => void

  // User Profile
  updateProfile: (updates: Partial<any>) => void
}

const UserEngagementContext = createContext<UserEngagementContextType | undefined>(undefined)

export function UserEngagementProvider({ children }: { children: React.ReactNode }) {
  const { user } = useAuth()
  const [comments, setComments] = useState<Record<string, Comment[]>>({})
  const [notifications, setNotifications] = useState<Notification[]>([])

  // Load data from localStorage
  useEffect(() => {
    const storedComments = localStorage.getItem("tournament_comments")
    if (storedComments) {
      setComments(JSON.parse(storedComments))
    }

    const storedNotifications = localStorage.getItem("tournament_notifications")
    if (storedNotifications) {
      setNotifications(JSON.parse(storedNotifications))
    }
  }, [])

  // Save comments to localStorage
  useEffect(() => {
    localStorage.setItem("tournament_comments", JSON.stringify(comments))
  }, [comments])

  // Save notifications to localStorage
  useEffect(() => {
    localStorage.setItem("tournament_notifications", JSON.stringify(notifications))
  }, [notifications])

  const addComment = (entityId: string, content: string, parentId?: string) => {
    if (!user) return

    const newComment: Comment = {
      id: Date.now().toString(),
      userId: user.id,
      username: user.username,
      avatar: user.avatar || "/diverse-user-avatars.png",
      content,
      timestamp: new Date().toISOString(),
      parentId,
      replies: [],
    }

    setComments((prev) => {
      const entityComments = prev[entityId] || []

      if (parentId) {
        // Add as reply
        const updatedComments = entityComments.map((comment) => {
          if (comment.id === parentId) {
            return {
              ...comment,
              replies: [...(comment.replies || []), newComment],
            }
          }
          return comment
        })
        return { ...prev, [entityId]: updatedComments }
      } else {
        // Add as top-level comment
        return { ...prev, [entityId]: [...entityComments, newComment] }
      }
    })
  }

  const getComments = (entityId: string): Comment[] => {
    return comments[entityId] || []
  }

  const toggleFavorite = (type: "games" | "players" | "matches", itemId: string) => {
    if (!user) return

    const storedUser = localStorage.getItem("tournament_user")
    if (storedUser) {
      const userData = JSON.parse(storedUser)
      const favorites = userData.favorites || { games: [], players: [], matches: [] }

      if (favorites[type].includes(itemId)) {
        favorites[type] = favorites[type].filter((id: string) => id !== itemId)
      } else {
        favorites[type].push(itemId)
      }

      userData.favorites = favorites
      localStorage.setItem("tournament_user", JSON.stringify(userData))
    }
  }

  const isFavorite = (type: "games" | "players" | "matches", itemId: string): boolean => {
    if (!user) return false

    const storedUser = localStorage.getItem("tournament_user")
    if (storedUser) {
      const userData = JSON.parse(storedUser)
      return userData.favorites?.[type]?.includes(itemId) || false
    }
    return false
  }

  const markNotificationRead = (notificationId: string) => {
    setNotifications((prev) =>
      prev.map((notification) => (notification.id === notificationId ? { ...notification, read: true } : notification)),
    )
  }

  const addNotification = (notification: Omit<Notification, "id" | "userId" | "timestamp" | "read">) => {
    if (!user) return

    const newNotification: Notification = {
      ...notification,
      id: Date.now().toString(),
      userId: user.id,
      timestamp: new Date().toISOString(),
      read: false,
    }

    setNotifications((prev) => [newNotification, ...prev])
  }

  const updateProfile = (updates: Partial<any>) => {
    if (!user) return

    const storedUser = localStorage.getItem("tournament_user")
    if (storedUser) {
      const userData = JSON.parse(storedUser)
      const updatedUser = { ...userData, ...updates }
      localStorage.setItem("tournament_user", JSON.stringify(updatedUser))
    }
  }

  return (
    <UserEngagementContext.Provider
      value={{
        comments,
        addComment,
        getComments,
        toggleFavorite,
        isFavorite,
        notifications: notifications.filter((n) => n.userId === user?.id),
        markNotificationRead,
        addNotification,
        updateProfile,
      }}
    >
      {children}
    </UserEngagementContext.Provider>
  )
}

export function useUserEngagement() {
  const context = useContext(UserEngagementContext)
  if (context === undefined) {
    throw new Error("useUserEngagement must be used within a UserEngagementProvider")
  }
  return context
}
