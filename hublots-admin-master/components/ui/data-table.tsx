"use client"

import * as React from "react"
import { cn } from "@/lib/utils"
import { MoreHorizontal, ArrowUpRight } from "lucide-react"
import { Button } from "./button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "./dropdown-menu"

interface DataTableProps<T> {
  data: T[]
  columns: {
    key: keyof T | string
    header: string
    render?: (item: T) => React.ReactNode
    className?: string
  }[]
  onRowClick?: (item: T) => void
  actions?: {
    label: string
    onClick: (item: T) => void
    icon?: React.ReactNode
  }[]
  isLoading?: boolean
  emptyMessage?: string
  className?: string
}

export function DataTable<T extends { id?: string | number }>({
  data,
  columns,
  onRowClick,
  actions,
  isLoading,
  emptyMessage = "Aucune donnée disponible",
  className,
}: DataTableProps<T>) {
  if (isLoading) {
    return (
      <div className={cn("rounded-xl border border-slate-200 dark:border-slate-800 overflow-hidden", className)}>
        <div className="animate-pulse">
          <div className="h-12 bg-slate-100 dark:bg-slate-800" />
          {[...Array(5)].map((_, i) => (
            <div key={i} className="h-16 border-t border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900" />
          ))}
        </div>
      </div>
    )
  }

  if (data.length === 0) {
    return (
      <div className={cn("rounded-xl border border-slate-200 dark:border-slate-800 p-12 text-center", className)}>
        <p className="text-slate-500">{emptyMessage}</p>
      </div>
    )
  }

  return (
    <div className={cn("rounded-xl border border-slate-200 dark:border-slate-800 overflow-hidden", className)}>
      <table className="w-full">
        <thead>
          <tr className="bg-slate-50 dark:bg-slate-800/50">
            {columns.map((col) => (
              <th
                key={String(col.key)}
                className={cn(
                  "px-4 py-3 text-left text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider",
                  col.className
                )}
              >
                {col.header}
              </th>
            ))}
            {actions && <th className="px-4 py-3 w-12" />}
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
          {data.map((item, index) => (
            <tr
              key={item.id || index}
              onClick={() => onRowClick?.(item)}
              className={cn(
                "bg-white dark:bg-slate-900 transition-colors",
                onRowClick && "cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-800/50"
              )}
            >
              {columns.map((col) => (
                <td
                  key={String(col.key)}
                  className={cn("px-4 py-4 text-sm text-slate-700 dark:text-slate-300", col.className)}
                >
                  {col.render 
                    ? col.render(item) 
                    : String((item as any)[col.key] ?? "-")}
                </td>
              ))}
              {actions && (
                <td className="px-4 py-4">
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="icon" className="h-8 w-8">
                        <MoreHorizontal className="h-4 w-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      {actions.map((action, i) => (
                        <DropdownMenuItem
                          key={i}
                          onClick={(e) => {
                            e.stopPropagation()
                            action.onClick(item)
                          }}
                        >
                          {action.icon}
                          <span className="ml-2">{action.label}</span>
                        </DropdownMenuItem>
                      ))}
                    </DropdownMenuContent>
                  </DropdownMenu>
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

// Status Badge component
interface StatusBadgeProps {
  status: "active" | "inactive" | "pending" | "success" | "warning" | "error"
  label?: string
  className?: string
}

export function StatusBadge({ status, label, className }: StatusBadgeProps) {
  const statusConfig = {
    active: { bg: "bg-emerald-100 dark:bg-emerald-900/30", text: "text-emerald-700 dark:text-emerald-400", dot: "bg-emerald-500" },
    inactive: { bg: "bg-slate-100 dark:bg-slate-800", text: "text-slate-600 dark:text-slate-400", dot: "bg-slate-400" },
    pending: { bg: "bg-amber-100 dark:bg-amber-900/30", text: "text-amber-700 dark:text-amber-400", dot: "bg-amber-500" },
    success: { bg: "bg-emerald-100 dark:bg-emerald-900/30", text: "text-emerald-700 dark:text-emerald-400", dot: "bg-emerald-500" },
    warning: { bg: "bg-amber-100 dark:bg-amber-900/30", text: "text-amber-700 dark:text-amber-400", dot: "bg-amber-500" },
    error: { bg: "bg-red-100 dark:bg-red-900/30", text: "text-red-700 dark:text-red-400", dot: "bg-red-500" },
  }

  const config = statusConfig[status]
  const defaultLabels = {
    active: "Actif",
    inactive: "Inactif", 
    pending: "En attente",
    success: "Succès",
    warning: "Attention",
    error: "Erreur",
  }

  return (
    <span className={cn(
      "inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium",
      config.bg,
      config.text,
      className
    )}>
      <span className={cn("w-1.5 h-1.5 rounded-full", config.dot)} />
      {label || defaultLabels[status]}
    </span>
  )
}

// Avatar Group component
interface AvatarGroupProps {
  avatars: { src?: string; name: string }[]
  max?: number
  size?: "sm" | "md" | "lg"
  className?: string
}

export function AvatarGroup({ avatars, max = 4, size = "md", className }: AvatarGroupProps) {
  const displayed = avatars.slice(0, max)
  const remaining = avatars.length - max

  const sizeClasses = {
    sm: "w-6 h-6 text-xs",
    md: "w-8 h-8 text-sm",
    lg: "w-10 h-10 text-base",
  }

  return (
    <div className={cn("flex -space-x-2", className)}>
      {displayed.map((avatar, i) => (
        <div
          key={i}
          className={cn(
            "rounded-full ring-2 ring-white dark:ring-slate-900 bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white font-medium",
            sizeClasses[size]
          )}
        >
          {avatar.src ? (
            <img src={avatar.src} alt={avatar.name} className="w-full h-full rounded-full object-cover" />
          ) : (
            avatar.name.charAt(0).toUpperCase()
          )}
        </div>
      ))}
      {remaining > 0 && (
        <div
          className={cn(
            "rounded-full ring-2 ring-white dark:ring-slate-900 bg-slate-200 dark:bg-slate-700 flex items-center justify-center text-slate-600 dark:text-slate-300 font-medium",
            sizeClasses[size]
          )}
        >
          +{remaining}
        </div>
      )}
    </div>
  )
}
