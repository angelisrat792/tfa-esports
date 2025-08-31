"use client"

import type React from "react"

import { useAuth } from "./auth"

export interface Permission {
  resource: string
  action: "create" | "read" | "update" | "delete"
}

export function usePermissions() {
  const { user } = useAuth()

  const hasPermission = (resource: string, action: "create" | "read" | "update" | "delete"): boolean => {
    if (!user) {
      // Unauthenticated users can only read public content
      return action === "read" && !resource.startsWith("admin")
    }

    if (user.role === "admin") {
      // Admins have full access to everything
      return true
    }

    if (user.role === "user") {
      // Regular users can only read content, no admin access
      return action === "read" && !resource.startsWith("admin")
    }

    return false
  }

  const canCreate = (resource: string) => hasPermission(resource, "create")
  const canRead = (resource: string) => hasPermission(resource, "read")
  const canUpdate = (resource: string) => hasPermission(resource, "update")
  const canDelete = (resource: string) => hasPermission(resource, "delete")
  const canAccessAdmin = () => user?.role === "admin"

  return {
    hasPermission,
    canCreate,
    canRead,
    canUpdate,
    canDelete,
    canAccessAdmin,
    isAdmin: user?.role === "admin",
    isUser: user?.role === "user",
    isAuthenticated: !!user,
  }
}

// Higher-order component for protecting routes
export function withPermission<T extends object>(
  Component: React.ComponentType<T>,
  requiredPermission: { resource: string; action: "create" | "read" | "update" | "delete" },
) {
  return function ProtectedComponent(props: T) {
    const { hasPermission } = usePermissions()

    if (!hasPermission(requiredPermission.resource, requiredPermission.action)) {
      return (
        <div className="min-h-screen flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-2xl font-bold text-foreground mb-2">Access Denied</h1>
            <p className="text-muted-foreground">You don't have permission to access this resource.</p>
          </div>
        </div>
      )
    }

    return <Component {...props} />
  }
}
