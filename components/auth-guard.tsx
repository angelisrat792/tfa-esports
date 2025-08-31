"use client"

import type React from "react"
import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { useAuth } from "@/lib/auth"

interface AuthGuardProps {
  children: React.ReactNode
  requireAuth?: boolean
  requireAdmin?: boolean
  redirectTo?: string
}

export function AuthGuard({
  children,
  requireAuth = false,
  requireAdmin = false,
  redirectTo = "/login",
}: AuthGuardProps) {
  const { user, isLoading } = useAuth()
  const router = useRouter()
  const [isChecking, setIsChecking] = useState(true)

  useEffect(() => {
    if (!isLoading) {
      if (requireAuth && !user) {
        router.push(redirectTo)
        return
      }

      if (requireAdmin && (!user || user.role !== "admin")) {
        router.push(redirectTo)
        return
      }

      setIsChecking(false)
    }
  }, [user, isLoading, requireAuth, requireAdmin, router, redirectTo])

  if (isLoading || isChecking) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-accent mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading...</p>
        </div>
      </div>
    )
  }

  // If we need auth and user is not authenticated
  if (requireAuth && !user) {
    return null
  }

  // If we need admin and user is not admin
  if (requireAdmin && (!user || user.role !== "admin")) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-foreground mb-2">Access Denied</h1>
          <p className="text-muted-foreground mb-4">You need administrator privileges to access this page.</p>
          <button onClick={() => router.push("/")} className="text-accent hover:underline">
            Return to Home
          </button>
        </div>
      </div>
    )
  }

  return <>{children}</>
}

// Higher-order component for protecting pages
export function withAuthGuard<T extends object>(
  Component: React.ComponentType<T>,
  options: { requireAuth?: boolean; requireAdmin?: boolean; redirectTo?: string } = {},
) {
  return function GuardedComponent(props: T) {
    return (
      <AuthGuard {...options}>
        <Component {...props} />
      </AuthGuard>
    )
  }
}
