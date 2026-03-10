"use client"

import * as React from "react"
import { cn } from "@/lib/utils"
import { cva, type VariantProps } from "class-variance-authority"
import { TrendingUp, TrendingDown, Minus } from "lucide-react"

const statCardVariants = cva(
  "relative overflow-hidden rounded-2xl p-6 transition-all duration-300 hover:shadow-xl",
  {
    variants: {
      variant: {
        default: "bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800",
        gradient: "bg-gradient-to-br text-white",
        glass: "bg-white/10 backdrop-blur-xl border border-white/20",
      },
      gradient: {
        blue: "from-blue-500 to-blue-600",
        purple: "from-purple-500 to-purple-600",
        green: "from-emerald-500 to-emerald-600",
        orange: "from-orange-500 to-orange-600",
        pink: "from-pink-500 to-pink-600",
        cyan: "from-cyan-500 to-cyan-600",
      }
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

interface StatCardProps extends VariantProps<typeof statCardVariants> {
  title: string
  value: string | number
  subtitle?: string
  change?: number
  changeLabel?: string
  icon?: React.ReactNode
  chart?: React.ReactNode
  className?: string
}

export function StatCard({
  title,
  value,
  subtitle,
  change,
  changeLabel,
  icon,
  chart,
  variant,
  gradient,
  className,
}: StatCardProps) {
  const isPositive = change && change > 0
  const isNegative = change && change < 0
  const isNeutral = change === 0

  return (
    <div className={cn(statCardVariants({ variant, gradient: variant === "gradient" ? gradient : undefined }), className)}>
      {/* Background decoration */}
      {variant === "gradient" && (
        <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2" />
      )}
      
      <div className="relative">
        {/* Header */}
        <div className="flex items-start justify-between mb-4">
          <div>
            <p className={cn(
              "text-sm font-medium",
              variant === "gradient" ? "text-white/80" : "text-slate-500 dark:text-slate-400"
            )}>
              {title}
            </p>
            <h3 className={cn(
              "text-3xl font-bold mt-1",
              variant === "gradient" ? "text-white" : "text-slate-900 dark:text-white"
            )}>
              {value}
            </h3>
            {subtitle && (
              <p className={cn(
                "text-xs mt-1",
                variant === "gradient" ? "text-white/60" : "text-slate-400"
              )}>
                {subtitle}
              </p>
            )}
          </div>
          {icon && (
            <div className={cn(
              "p-3 rounded-xl",
              variant === "gradient" 
                ? "bg-white/20" 
                : "bg-slate-100 dark:bg-slate-800"
            )}>
              {icon}
            </div>
          )}
        </div>

        {/* Change indicator */}
        {change !== undefined && (
          <div className="flex items-center gap-2">
            <div className={cn(
              "flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium",
              isPositive && "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400",
              isNegative && "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400",
              isNeutral && "bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-400",
              variant === "gradient" && "bg-white/20 text-white"
            )}>
              {isPositive && <TrendingUp className="w-3 h-3" />}
              {isNegative && <TrendingDown className="w-3 h-3" />}
              {isNeutral && <Minus className="w-3 h-3" />}
              <span>{isPositive ? "+" : ""}{change}%</span>
            </div>
            {changeLabel && (
              <span className={cn(
                "text-xs",
                variant === "gradient" ? "text-white/60" : "text-slate-400"
              )}>
                {changeLabel}
              </span>
            )}
          </div>
        )}

        {/* Optional chart */}
        {chart && (
          <div className="mt-4 h-16">
            {chart}
          </div>
        )}
      </div>
    </div>
  )
}

// Mini sparkline chart component
interface SparklineProps {
  data: number[]
  color?: string
  className?: string
}

export function Sparkline({ data, color = "currentColor", className }: SparklineProps) {
  const max = Math.max(...data)
  const min = Math.min(...data)
  const range = max - min || 1
  
  const points = data.map((value, index) => {
    const x = (index / (data.length - 1)) * 100
    const y = 100 - ((value - min) / range) * 100
    return `${x},${y}`
  }).join(" ")

  return (
    <svg viewBox="0 0 100 100" preserveAspectRatio="none" className={cn("w-full h-full", className)}>
      <polyline
        fill="none"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        points={points}
      />
    </svg>
  )
}
