"use client"

import type React from "react"
import { usePermissions } from "@/lib/permissions"

interface PermissionGuardProps {
  children: React.ReactNode
  resource: string
  action: "create" | "read" | "update" | "delete"
  fallback?: React.ReactNode
}

export function PermissionGuard({ children, resource, action, fallback = null }: PermissionGuardProps) {
  const { hasPermission } = usePermissions()

  if (!hasPermission(resource, action)) {
    return <>{fallback}</>
  }

  return <>{children}</>
}

interface AdminOnlyProps {
  children: React.ReactNode
  fallback?: React.ReactNode
}

export function AdminOnly({ children, fallback = null }: AdminOnlyProps) {
  const { canAccessAdmin } = usePermissions()

  if (!canAccessAdmin()) {
    return <>{fallback}</>
  }

  return <>{children}</>
}

interface AuthenticatedOnlyProps {
  children: React.ReactNode
  fallback?: React.ReactNode
}

export function AuthenticatedOnly({ children, fallback = null }: AuthenticatedOnlyProps) {
  const { isAuthenticated } = usePermissions()

  if (!isAuthenticated) {
    return <>{fallback}</>
  }

  return <>{children}</>
}
