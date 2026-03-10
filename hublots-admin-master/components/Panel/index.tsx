'use client'

import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { usePathname } from 'next/navigation'
import { useSession, signOut } from 'next-auth/react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  ChevronDown,
  ChevronRight,
  LogOut,
  Moon,
  Sun,
  Search,
  Command,
} from 'lucide-react'

import { Button } from '@/components/ui/button'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip'
import menuItems from './menuData'
import { cn } from '@/lib/utils'

const Sidebar = () => {
  const { data: session } = useSession()
  const pathname = usePathname()
  const [expandedMenus, setExpandedMenus] = useState<number[]>([])
  const [isCollapsed, setIsCollapsed] = useState(false)
  const [isDarkMode, setIsDarkMode] = useState(false)

  const toggleMenu = (id: number) => {
    setExpandedMenus((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
    )
  }

  const isActive = (path: string) => pathname === path
  const isParentActive = (item: typeof menuItems[0]) => {
    if (item.submenu) {
      return item.submenu.some((sub) => pathname === sub.path)
    }
    return pathname === item.path
  }

  const getInitials = (name?: string | null) => {
    if (!name) return 'AD'
    return name
      .split(' ')
      .map((n) => n[0])
      .join('')
      .toUpperCase()
      .slice(0, 2)
  }

  return (
    <TooltipProvider>
      <motion.aside
        initial={{ x: -20, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        className={cn(
          'fixed top-0 left-0 z-40 h-screen bg-gradient-to-b from-slate-900 via-slate-900 to-slate-950 border-r border-slate-800/50 transition-all duration-300',
          isCollapsed ? 'w-20' : 'w-72'
        )}
      >
        <div className="flex flex-col h-full">
          {/* Header avec Logo */}
          <div className="flex items-center justify-between h-16 px-4 border-b border-slate-800/50">
            <Link href="/dashboard" className="flex items-center gap-3">
              <div className="relative w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center shadow-lg shadow-blue-500/20">
                <Image
                  src="/logo.png"
                  alt="Hublots"
                  width={28}
                  height={28}
                  className="object-contain"
                />
              </div>
              {!isCollapsed && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="flex flex-col"
                >
                  <span className="text-lg font-bold bg-gradient-to-r from-white to-slate-300 bg-clip-text text-transparent">
                    Hublots
                  </span>
                  <span className="text-[10px] text-slate-500 uppercase tracking-wider">
                    Admin Console
                  </span>
                </motion.div>
              )}
            </Link>
          </div>

          {/* Search Bar */}
          {!isCollapsed && (
            <div className="px-4 py-3">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                <Input
                  placeholder="Rechercher..."
                  className="pl-9 pr-12 bg-slate-800/50 border-slate-700/50 text-slate-200 placeholder:text-slate-500 focus:ring-blue-500/20 focus:border-blue-500/50"
                />
                <kbd className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none inline-flex h-5 select-none items-center gap-1 rounded border border-slate-700 bg-slate-800 px-1.5 font-mono text-[10px] font-medium text-slate-400">
                  <Command className="w-3 h-3" />K
                </kbd>
              </div>
            </div>
          )}

          {/* Navigation */}
          <nav className="flex-1 overflow-y-auto py-4 px-3 scrollbar-thin scrollbar-thumb-slate-700 scrollbar-track-transparent">
            <ul className="space-y-1">
              {menuItems.map((item) => (
                <li key={item.id}>
                  {item.submenu ? (
                    // Menu avec sous-menu
                    <div>
                      <button
                        onClick={() => toggleMenu(item.id)}
                        className={cn(
                          'w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-200',
                          isParentActive(item)
                            ? 'bg-blue-500/10 text-blue-400'
                            : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
                        )}
                      >
                        <span className="flex items-center gap-3">
                          <item.icon
                            className={cn(
                              'w-5 h-5',
                              isParentActive(item)
                                ? 'text-blue-400'
                                : 'text-slate-500'
                            )}
                          />
                          {!isCollapsed && <span>{item.title}</span>}
                        </span>
                        {!isCollapsed && (
                          <motion.div
                            animate={{
                              rotate: expandedMenus.includes(item.id) ? 180 : 0,
                            }}
                            transition={{ duration: 0.2 }}
                          >
                            <ChevronDown className="w-4 h-4" />
                          </motion.div>
                        )}
                      </button>

                      <AnimatePresence>
                        {expandedMenus.includes(item.id) && !isCollapsed && (
                          <motion.ul
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.2 }}
                            className="overflow-hidden ml-4 mt-1 space-y-1 border-l border-slate-800"
                          >
                            {item.submenu.map((subItem) => (
                              <li key={subItem.id}>
                                <Link
                                  href={subItem.path}
                                  className={cn(
                                    'flex items-center gap-3 px-4 py-2 text-sm rounded-r-lg transition-all duration-200',
                                    isActive(subItem.path)
                                      ? 'bg-blue-500/10 text-blue-400 border-l-2 border-blue-500 -ml-[1px]'
                                      : 'text-slate-500 hover:text-slate-300 hover:bg-slate-800/30'
                                  )}
                                >
                                  <subItem.icon className="w-4 h-4" />
                                  <span>{subItem.title}</span>
                                </Link>
                              </li>
                            ))}
                          </motion.ul>
                        )}
                      </AnimatePresence>
                    </div>
                  ) : (
                    // Menu simple
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <Link
                          href={item.path}
                          className={cn(
                            'flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-200',
                            isActive(item.path)
                              ? 'bg-gradient-to-r from-blue-500/20 to-purple-500/10 text-white shadow-lg shadow-blue-500/5'
                              : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
                          )}
                        >
                          <item.icon
                            className={cn(
                              'w-5 h-5',
                              isActive(item.path)
                                ? 'text-blue-400'
                                : 'text-slate-500'
                            )}
                          />
                          {!isCollapsed && <span>{item.title}</span>}
                          {item.title === 'Notifications' && !isCollapsed && (
                            <Badge className="ml-auto bg-red-500/20 text-red-400 border-red-500/30 text-[10px]">
                              3
                            </Badge>
                          )}
                        </Link>
                      </TooltipTrigger>
                      {isCollapsed && (
                        <TooltipContent side="right">
                          {item.title}
                        </TooltipContent>
                      )}
                    </Tooltip>
                  )}
                </li>
              ))}
            </ul>
          </nav>

          {/* Footer avec User Info */}
          <div className="border-t border-slate-800/50 p-4">
            {/* Theme Toggle */}
            <div className="flex items-center justify-between mb-4">
              {!isCollapsed && (
                <span className="text-xs text-slate-500">Thème</span>
              )}
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setIsDarkMode(!isDarkMode)}
                className="text-slate-400 hover:text-slate-200 hover:bg-slate-800/50"
              >
                {isDarkMode ? (
                  <Moon className="w-4 h-4" />
                ) : (
                  <Sun className="w-4 h-4" />
                )}
              </Button>
            </div>

            {/* User Info */}
            <div
              className={cn(
                'flex items-center gap-3 p-2 rounded-lg bg-slate-800/30',
                isCollapsed && 'justify-center'
              )}
            >
              <Avatar className="w-10 h-10 ring-2 ring-blue-500/20">
                <AvatarImage src={session?.user?.image || ''} />
                <AvatarFallback className="bg-gradient-to-br from-blue-500 to-purple-600 text-white text-sm font-medium">
                  {getInitials(session?.user?.name)}
                </AvatarFallback>
              </Avatar>
              {!isCollapsed && (
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-slate-200 truncate">
                    {session?.user?.name || 'Admin'}
                  </p>
                  <p className="text-xs text-slate-500 truncate">
                    {session?.user?.email || 'admin@example.com'}
                  </p>
                </div>
              )}
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => signOut({ callbackUrl: '/' })}
                    className="text-slate-400 hover:text-red-400 hover:bg-red-500/10"
                  >
                    <LogOut className="w-4 h-4" />
                  </Button>
                </TooltipTrigger>
                <TooltipContent>Déconnexion</TooltipContent>
              </Tooltip>
            </div>
          </div>
        </div>
      </motion.aside>
    </TooltipProvider>
  )
}

export default Sidebar