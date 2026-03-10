'use client'

import { useSession } from "next-auth/react"
import Panel from "@/components/Panel"
import { usePathname, useRouter } from "next/navigation"
import { useEffect } from "react"
import { BarLoader } from "react-spinners"
import toast, { Toaster } from 'react-hot-toast'

export default function AuthWrapper({ children }: { children: React.ReactNode }) {
  const { data: session, status } = useSession()
  const pathname = usePathname()
  const router = useRouter()
  const isAuthPage = pathname === "/login" 

  useEffect(() => {
    if (status === "unauthenticated" && !isAuthPage) {
      toast.error("Veuillez vous connecter pour accéder à cette page.")
      router.push("/login")
    }
  }, [status, router, isAuthPage])

  if (status === "loading") {
    return (
      <div className="flex items-center justify-center h-screen bg-slate-950">
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-purple-600 animate-pulse" />
          <BarLoader color="#3b82f6" />
        </div>
      </div>
    )
  }

  if (!session && !isAuthPage) {
    return null
  }

  if (session) {
    return (
      <div className="min-h-screen bg-slate-50 dark:bg-slate-950">
        <Toaster 
          position="top-right" 
          toastOptions={{
            className: 'bg-white dark:bg-slate-800 text-slate-900 dark:text-white',
            duration: 4000,
          }}
        />
        <Panel />
        <main className="ml-72 min-h-screen transition-all duration-300">
          {children}
        </main>
      </div>
    )
  }

  return (
    <>
      <Toaster position="top-right" />
      {children}
    </>
  )
}