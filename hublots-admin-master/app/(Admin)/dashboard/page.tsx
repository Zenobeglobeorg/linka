'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { motion } from 'framer-motion'
import { Users, ShoppingBag, DollarSign, Briefcase, Activity, TrendingUp, Clock, CheckCircle, AlertCircle, Shield, Eye } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'

interface User {
  id: string
  fullname: string
  email: string
  roles: string[]
  createdAt: string
}

interface Service {
  id: string
  name: string
  price: number
  category: string
  createdAt: string
}

interface KycItem {
  id: string
  label: string
  status: string
  createdAt: string
}

export default function DashboardPage() {
  const router = useRouter()
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalProviders: 0,
    totalServices: 0,
    pendingKyc: 0,
  })
  const [recentUsers, setRecentUsers] = useState<User[]>([])
  const [recentServices, setRecentServices] = useState<Service[]>([])
  const [pendingKyc, setPendingKyc] = useState<KycItem[]>([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    async function fetchData() {
      try {
        const [usersRes, servicesRes, kycRes] = await Promise.all([
          fetch('/api/users'),
          fetch('/api/services'),
          fetch('/api/kyc'),
        ])
        
        const usersData = await usersRes.json()
        const servicesData = await servicesRes.json()
        const kycData = await kycRes.json()
        
        const users = usersData.users || []
        const services = servicesData.services || servicesData.data || []
        const kycs = kycData.data || kycData.kycs || []
        
        const pendingKycItems = kycs.filter((k: KycItem) => k.status === 'submitted' || k.status === 'pending')
        
        setStats({
          totalUsers: users.length,
          totalProviders: users.filter((u: User) => u.roles?.includes('provider')).length,
          totalServices: services.length,
          pendingKyc: pendingKycItems.length,
        })
        
        // Recent users (last 5)
        const sortedUsers = [...users].sort((a: User, b: User) => 
          new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
        )
        setRecentUsers(sortedUsers.slice(0, 5))
        
        // Recent services (last 5)
        const sortedServices = [...services].sort((a: Service, b: Service) => 
          new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
        )
        setRecentServices(sortedServices.slice(0, 5))
        
        // Pending KYC (last 5)
        setPendingKyc(pendingKycItems.slice(0, 5))
        
      } catch (err) {
        console.error(err)
      } finally {
        setIsLoading(false)
      }
    }
    fetchData()
  }, [])

  const statCards = [
    { title: 'Utilisateurs', value: stats.totalUsers, icon: Users, color: 'text-blue-600', bg: 'bg-blue-100', path: '/users' },
    { title: 'Providers', value: stats.totalProviders, icon: Briefcase, color: 'text-purple-600', bg: 'bg-purple-100', path: '/users/providers' },
    { title: 'Services', value: stats.totalServices, icon: ShoppingBag, color: 'text-orange-600', bg: 'bg-orange-100', path: '/services' },
    { title: 'KYC en attente', value: stats.pendingKyc, icon: Shield, color: 'text-amber-600', bg: 'bg-amber-100', path: '/kyc', alert: stats.pendingKyc > 0 },
  ]

  const getTimeAgo = (date: string) => {
    const now = new Date()
    const past = new Date(date)
    const diffMs = now.getTime() - past.getTime()
    const diffMins = Math.floor(diffMs / 60000)
    const diffHours = Math.floor(diffMs / 3600000)
    const diffDays = Math.floor(diffMs / 86400000)
    
    if (diffMins < 60) return `Il y a ${diffMins} min`
    if (diffHours < 24) return `Il y a ${diffHours}h`
    return `Il y a ${diffDays}j`
  }

  return (
    <motion.div 
      initial={{ opacity: 0 }} 
      animate={{ opacity: 1 }}
      className="min-h-screen bg-slate-50 dark:bg-slate-950 p-6"
    >
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Tableau de bord</h1>
        <p className="text-slate-500">Bienvenue sur votre console d administration</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {statCards.map((stat, i) => (
          <Card 
            key={i} 
            className={`hover:shadow-lg transition-shadow cursor-pointer ${stat.alert ? 'ring-2 ring-amber-500' : ''}`}
            onClick={() => router.push(stat.path)}
          >
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-500">{stat.title}</p>
                  <div className="flex items-center gap-2">
                    <p className="text-2xl font-bold mt-1">{isLoading ? '...' : stat.value}</p>
                    {stat.alert && <Badge className="bg-amber-500 text-white animate-pulse">!</Badge>}
                  </div>
                </div>
                <div className={`p-3 rounded-xl ${stat.bg}`}>
                  <stat.icon className={`w-6 h-6 ${stat.color}`} />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Users */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-lg flex items-center gap-2">
              <Users className="w-5 h-5 text-blue-600" />
              Nouveaux utilisateurs
            </CardTitle>
            <Button variant="ghost" size="sm" onClick={() => router.push('/users')}>
              Voir tout
            </Button>
          </CardHeader>
          <CardContent>
            {isLoading ? (
              <div className="space-y-3">
                {[1,2,3].map(i => <div key={i} className="h-12 bg-slate-100 rounded animate-pulse" />)}
              </div>
            ) : recentUsers.length === 0 ? (
              <p className="text-center text-slate-500 py-8">Aucun utilisateur recent</p>
            ) : (
              <div className="space-y-3">
                {recentUsers.map((user) => (
                  <div key={user.id} className="flex items-center gap-3 p-2 rounded-lg hover:bg-slate-50 transition-colors">
                    <Avatar className="w-10 h-10">
                      <AvatarFallback className="bg-gradient-to-br from-blue-500 to-purple-600 text-white">
                        {user.fullname?.charAt(0) || '?'}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1 min-w-0">
                      <p className="font-medium truncate">{user.fullname || 'Sans nom'}</p>
                      <p className="text-xs text-slate-500 truncate">{user.email}</p>
                    </div>
                    <div className="text-right">
                      <Badge variant="outline" className="text-xs">
                        {user.roles?.includes('provider') ? 'Provider' : 'Client'}
                      </Badge>
                      <p className="text-xs text-slate-400 mt-1">{getTimeAgo(user.createdAt)}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Recent Services */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-lg flex items-center gap-2">
              <ShoppingBag className="w-5 h-5 text-orange-600" />
              Nouveaux services
            </CardTitle>
            <Button variant="ghost" size="sm" onClick={() => router.push('/services')}>
              Voir tout
            </Button>
          </CardHeader>
          <CardContent>
            {isLoading ? (
              <div className="space-y-3">
                {[1,2,3].map(i => <div key={i} className="h-12 bg-slate-100 rounded animate-pulse" />)}
              </div>
            ) : recentServices.length === 0 ? (
              <p className="text-center text-slate-500 py-8">Aucun service recent</p>
            ) : (
              <div className="space-y-3">
                {recentServices.map((service) => (
                  <div key={service.id} className="flex items-center gap-3 p-2 rounded-lg hover:bg-slate-50 transition-colors">
                    <div className="w-10 h-10 rounded-lg bg-orange-100 flex items-center justify-center">
                      <ShoppingBag className="w-5 h-5 text-orange-600" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-medium truncate">{service.name}</p>
                      <p className="text-xs text-slate-500">{service.category}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold text-orange-600">{service.price?.toLocaleString()} F</p>
                      <p className="text-xs text-slate-400">{getTimeAgo(service.createdAt)}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Pending KYC */}
        <Card className={pendingKyc.length > 0 ? 'ring-2 ring-amber-500' : ''}>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-lg flex items-center gap-2">
              <Shield className="w-5 h-5 text-amber-600" />
              KYC en attente
              {pendingKyc.length > 0 && <Badge className="bg-amber-500 text-white">{pendingKyc.length}</Badge>}
            </CardTitle>
            <Button variant="ghost" size="sm" onClick={() => router.push('/kyc')}>
              Voir tout
            </Button>
          </CardHeader>
          <CardContent>
            {isLoading ? (
              <div className="space-y-3">
                {[1,2,3].map(i => <div key={i} className="h-12 bg-slate-100 rounded animate-pulse" />)}
              </div>
            ) : pendingKyc.length === 0 ? (
              <div className="text-center py-8">
                <CheckCircle className="w-12 h-12 text-emerald-500 mx-auto mb-2" />
                <p className="text-slate-500">Aucun KYC en attente</p>
              </div>
            ) : (
              <div className="space-y-3">
                {pendingKyc.map((kyc) => (
                  <div key={kyc.id} className="flex items-center gap-3 p-2 rounded-lg bg-amber-50 border border-amber-200">
                    <div className="w-10 h-10 rounded-lg bg-amber-100 flex items-center justify-center">
                      <AlertCircle className="w-5 h-5 text-amber-600" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-medium truncate">{kyc.label || 'Document KYC'}</p>
                      <p className="text-xs text-amber-600 flex items-center gap-1">
                        <Clock className="w-3 h-3" />En attente de validation
                      </p>
                    </div>
                    <Button size="sm" variant="outline" onClick={() => router.push('/kyc')}>
                      <Eye className="w-4 h-4" />
                    </Button>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions */}
      <Card className="mt-6">
        <CardHeader>
          <CardTitle>Actions rapides</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <Button variant="outline" className="h-auto py-4 flex flex-col gap-2" onClick={() => router.push('/users')}>
              <Users className="w-6 h-6 text-blue-600" />
              <span>Gerer utilisateurs</span>
            </Button>
            <Button variant="outline" className="h-auto py-4 flex flex-col gap-2" onClick={() => router.push('/services')}>
              <ShoppingBag className="w-6 h-6 text-orange-600" />
              <span>Gerer services</span>
            </Button>
            <Button variant="outline" className="h-auto py-4 flex flex-col gap-2" onClick={() => router.push('/kyc')}>
              <Shield className="w-6 h-6 text-amber-600" />
              <span>Valider KYC</span>
            </Button>
            <Button variant="outline" className="h-auto py-4 flex flex-col gap-2" onClick={() => router.push('/support/tickets')}>
              <Activity className="w-6 h-6 text-emerald-600" />
              <span>Support</span>
            </Button>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  )
}
