"use client"

import type React from "react"
import { createContext, useContext, useState, useEffect } from "react"

interface User {
  id: string
  username: string
  email: string
  role: "user" | "admin"
  avatar?: string
  favoriteTeam?: string
  favoriteGame?: string
  joinedDate: string
  matchHistory: string[]
  ticketPurchases: string[]
  favorites: {
    games: string[]
    players: string[]
    matches: string[]
  }
}

interface AuthContextType {
  user: User | null
  login: (email: string, password: string) => Promise<boolean>
  register: (username: string, email: string, password: string) => Promise<boolean>
  logout: () => void
  isLoading: boolean
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

// Dummy users data
const DUMMY_USERS = [
  {
    id: "1",
    username: "admin",
    email: "admin@tournament.com",
    password: "admin123",
    role: "admin" as const,
    avatar: "/admin-avatar.png",
    favoriteTeam: "Manchester United",
    favoriteGame: "Football",
    joinedDate: "2024-01-01",
    matchHistory: ["match-1", "match-2"],
    ticketPurchases: ["ticket-1"],
    favorites: {
      games: ["football"],
      players: ["player-1"],
      matches: ["match-1"],
    },
  },
  {
    id: "2",
    username: "johndoe",
    email: "john@example.com",
    password: "password123",
    role: "user" as const,
    avatar: "/diverse-user-avatars.png",
    favoriteTeam: "Arsenal",
    favoriteGame: "Football",
    joinedDate: "2024-02-15",
    matchHistory: ["match-3"],
    ticketPurchases: ["ticket-2", "ticket-3"],
    favorites: {
      games: ["football", "cricket"],
      players: ["player-2"],
      matches: ["match-2", "match-3"],
    },
  },
]

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Check for stored user on mount
    const storedUser = localStorage.getItem("tournament_user")
    if (storedUser) {
      setUser(JSON.parse(storedUser))
    }
    setIsLoading(false)
  }, [])

  const login = async (email: string, password: string): Promise<boolean> => {
    setIsLoading(true)

    // Simulate API call delay
    await new Promise((resolve) => setTimeout(resolve, 500))

    const foundUser = DUMMY_USERS.find((u) => u.email === email && u.password === password)

    if (foundUser) {
      const userWithoutPassword = {
        id: foundUser.id,
        username: foundUser.username,
        email: foundUser.email,
        role: foundUser.role,
        avatar: foundUser.avatar,
        favoriteTeam: foundUser.favoriteTeam,
        favoriteGame: foundUser.favoriteGame,
        joinedDate: foundUser.joinedDate,
        matchHistory: foundUser.matchHistory,
        ticketPurchases: foundUser.ticketPurchases,
        favorites: foundUser.favorites,
      }
      setUser(userWithoutPassword)
      localStorage.setItem("tournament_user", JSON.stringify(userWithoutPassword))
      setIsLoading(false)
      return true
    }

    setIsLoading(false)
    return false
  }

  const register = async (username: string, email: string, password: string): Promise<boolean> => {
    setIsLoading(true)

    // Simulate API call delay
    await new Promise((resolve) => setTimeout(resolve, 500))

    // Check if user already exists
    const existingUser = DUMMY_USERS.find((u) => u.email === email)
    if (existingUser) {
      setIsLoading(false)
      return false
    }

    // Create new user
    const newUser = {
      id: Date.now().toString(),
      username,
      email,
      password,
      role: "user" as const,
      avatar: "/abstract-user-avatar.png",
      favoriteTeam: "",
      favoriteGame: "",
      joinedDate: new Date().toISOString().split("T")[0],
      matchHistory: [],
      ticketPurchases: [],
      favorites: {
        games: [],
        players: [],
        matches: [],
      },
    }

    DUMMY_USERS.push(newUser)

    const userWithoutPassword = {
      id: newUser.id,
      username: newUser.username,
      email: newUser.email,
      role: newUser.role,
      avatar: newUser.avatar,
      favoriteTeam: newUser.favoriteTeam,
      favoriteGame: newUser.favoriteGame,
      joinedDate: newUser.joinedDate,
      matchHistory: newUser.matchHistory,
      ticketPurchases: newUser.ticketPurchases,
      favorites: newUser.favorites,
    }

    setUser(userWithoutPassword)
    localStorage.setItem("tournament_user", JSON.stringify(userWithoutPassword))
    setIsLoading(false)
    return true
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem("tournament_user")
  }

  return <AuthContext.Provider value={{ user, login, register, logout, isLoading }}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider")
  }
  return context
}
