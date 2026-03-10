"use client"

import * as React from "react"
import { cn } from "@/lib/utils"
import { format, formatDistanceToNow } from "date-fns"
import { fr } from "date-fns/locale"

interface TimelineItem {
  id: string | number
  title: string
  description?: string
  timestamp: Date | string
  icon?: React.ReactNode
  status?: "success" | "warning" | "error" | "info" | "default"
  user?: {
    name: string
    avatar?: string
  }
}

interface ActivityTimelineProps {
  items: TimelineItem[]
  showRelativeTime?: boolean
  className?: string
}

export function ActivityTimeline({ items, showRelativeTime = true, className }: ActivityTimelineProps) {
  const getStatusColor = (status?: string) => {
    switch (status) {
      case "success": return "bg-emerald-500"
      case "warning": return "bg-amber-500"
      case "error": return "bg-red-500"
      case "info": return "bg-blue-500"
      default: return "bg-slate-400"
    }
  }

  return (
    <div className={cn("space-y-4", className)}>
      {items.map((item, index) => (
        <div key={item.id} className="relative flex gap-4">
          {/* Timeline line */}
          {index < items.length - 1 && (
            <div className="absolute left-[15px] top-8 w-0.5 h-full bg-slate-200 dark:bg-slate-800" />
          )}
          
          {/* Icon/Avatar */}
          <div className={cn(
            "relative z-10 flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center",
            item.icon ? getStatusColor(item.status) : "bg-slate-100 dark:bg-slate-800"
          )}>
            {item.icon ? (
              <div className="text-white w-4 h-4">
                {item.icon}
              </div>
            ) : item.user?.avatar ? (
              <img src={item.user.avatar} alt={item.user.name} className="w-full h-full rounded-full object-cover" />
            ) : (
              <span className="text-xs font-medium text-slate-600 dark:text-slate-400">
                {item.user?.name?.charAt(0) || "?"}
              </span>
            )}
          </div>

          {/* Content */}
          <div className="flex-1 min-w-0 pb-4">
            <div className="flex items-start justify-between gap-2">
              <div>
                <p className="text-sm font-medium text-slate-900 dark:text-white">
                  {item.title}
                </p>
                {item.description && (
                  <p className="text-sm text-slate-500 dark:text-slate-400 mt-0.5">
                    {item.description}
                  </p>
                )}
              </div>
              <time className="flex-shrink-0 text-xs text-slate-400">
                {showRelativeTime
                  ? formatDistanceToNow(new Date(item.timestamp), { addSuffix: true, locale: fr })
                  : format(new Date(item.timestamp), "dd/MM/yyyy HH:mm", { locale: fr })}
              </time>
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}

// Quick Actions Grid
interface QuickAction {
  id: string
  label: string
  description?: string
  icon: React.ReactNode
  onClick: () => void
  color?: "blue" | "purple" | "green" | "orange" | "pink"
}

interface QuickActionsProps {
  actions: QuickAction[]
  className?: string
}

export function QuickActions({ actions, className }: QuickActionsProps) {
  const colorClasses = {
    blue: "bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 hover:bg-blue-100 dark:hover:bg-blue-900/30",
    purple: "bg-purple-50 dark:bg-purple-900/20 text-purple-600 dark:text-purple-400 hover:bg-purple-100 dark:hover:bg-purple-900/30",
    green: "bg-emerald-50 dark:bg-emerald-900/20 text-emerald-600 dark:text-emerald-400 hover:bg-emerald-100 dark:hover:bg-emerald-900/30",
    orange: "bg-orange-50 dark:bg-orange-900/20 text-orange-600 dark:text-orange-400 hover:bg-orange-100 dark:hover:bg-orange-900/30",
    pink: "bg-pink-50 dark:bg-pink-900/20 text-pink-600 dark:text-pink-400 hover:bg-pink-100 dark:hover:bg-pink-900/30",
  }

  return (
    <div className={cn("grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3", className)}>
      {actions.map((action) => (
        <button
          key={action.id}
          onClick={action.onClick}
          className={cn(
            "p-4 rounded-xl text-left transition-all duration-200 hover:scale-[1.02] active:scale-[0.98]",
            colorClasses[action.color || "blue"]
          )}
        >
          <div className="w-10 h-10 rounded-lg bg-current/10 flex items-center justify-center mb-3">
            {action.icon}
          </div>
          <p className="font-medium text-sm">{action.label}</p>
          {action.description && (
            <p className="text-xs opacity-70 mt-0.5">{action.description}</p>
          )}
        </button>
      ))}
    </div>
  )
}

// Progress Ring
interface ProgressRingProps {
  progress: number
  size?: number
  strokeWidth?: number
  color?: string
  label?: string
  className?: string
}

export function ProgressRing({
  progress,
  size = 120,
  strokeWidth = 8,
  color = "#3b82f6",
  label,
  className,
}: ProgressRingProps) {
  const radius = (size - strokeWidth) / 2
  const circumference = radius * 2 * Math.PI
  const offset = circumference - (progress / 100) * circumference

  return (
    <div className={cn("relative inline-flex items-center justify-center", className)}>
      <svg width={size} height={size} className="transform -rotate-90">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="currentColor"
          strokeWidth={strokeWidth}
          className="text-slate-200 dark:text-slate-800"
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={color}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          className="transition-all duration-500 ease-out"
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-2xl font-bold text-slate-900 dark:text-white">{Math.round(progress)}%</span>
        {label && <span className="text-xs text-slate-500 dark:text-slate-400">{label}</span>}
      </div>
    </div>
  )
}
