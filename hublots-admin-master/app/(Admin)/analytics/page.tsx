'use client'

import { useState, useEffect, useMemo } from 'react'
import { BarChart3, TrendingUp, Users, Target, Download, Calendar, RefreshCcw, Eye, Globe, Smartphone, Activity, Loader2, Package, DollarSign, ShoppingBag, Briefcase } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { toast } from 'sonner'

export default function AnalyticsPage() {
  const [period, setPeriod] = useState('month')
  const [isLoading, setIsLoading] = useState(true)
  const [data, setData] = useState({
    users: [] as any[],
    services: [] as any[],
    blots: [] as any[],
    payments: [] as any[],
  })

  useEffect(() => {
    fetchData()
  }, [])

  const fetchData = async () => {
    setIsLoading(true)
    try {
      const [usersRes, servicesRes, blotsRes, paymentsRes] = await Promise.all([
        fetch('/api/users'),
        fetch('/api/services'),
        fetch('/api/blots'),
        fetch('/api/payments'),
      ])
      
      const [usersData, servicesData, blotsData, paymentsData] = await Promise.all([
        usersRes.json(),
        servicesRes.json(),
        blotsRes.json(),
        paymentsRes.json(),
      ])
      
      setData({
        users: usersData.users || [],
        services: servicesData.services || servicesData.data || [],
        blots: blotsData.data || blotsData.blots || [],
        payments: paymentsData.data || paymentsData.payments || [],
      })
    } catch (error) {
      console.error('Error:', error)
      toast.error('Erreur lors du chargement des donnees')
    } finally {
      setIsLoading(false)
    }
  }

  const stats = useMemo(() => {
    const providers = data.users.filter((u: any) => u.roles?.includes('provider'))
    const clients = data.users.filter((u: any) => !u.roles?.includes('provider') || u.roles?.includes('client'))
    const completedBlots = data.blots.filter((b: any) => b.status === 'completed' || b.status === 'finalized')
    const totalRevenue = data.payments.reduce((sum: number, p: any) => sum + (p.amount || 0), 0)
    
    return {
      totalUsers: data.users.length,
      providers: providers.length,
      clients: clients.length,
      totalServices: data.services.length,
      totalBlots: data.blots.length,
      completedBlots: completedBlots.length,
      totalRevenue,
      conversionRate: data.blots.length > 0 ? ((completedBlots.length / data.blots.length) * 100).toFixed(1) : 0,
    }
  }, [data])

  const categoryStats = useMemo(() => {
    const categories: Record<string, number> = {}
    data.services.forEach((s: any) => {
      const cat = s.category || 'Autre'
      categories[cat] = (categories[cat] || 0) + 1
    })
    return Object.entries(categories)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 5)
      .map(([name, count]) => ({
        name,
        count,
        percentage: data.services.length > 0 ? Math.round((count / data.services.length) * 100) : 0,
      }))
  }, [data.services])

  const recentActivity = useMemo(() => {
    const activities: { type: string; label: string; date: string; icon: any }[] = []
    
    // Recent users
    data.users.slice(0, 3).forEach((u: any) => {
      activities.push({
        type: 'user',
        label: `Nouvel utilisateur: ${u.fullname || u.email}`,
        date: u.createdAt,
        icon: Users,
      })
    })
    
    // Recent services
    data.services.slice(0, 3).forEach((s: any) => {
      activities.push({
        type: 'service',
        label: `Nouveau service: ${s.name}`,
        date: s.createdAt,
        icon: ShoppingBag,
      })
    })
    
    // Recent blots
    data.blots.slice(0, 3).forEach((b: any) => {
      activities.push({
        type: 'blot',
        label: `Commande: ${b.service?.name || 'Service'}`,
        date: b.createdAt,
        icon: Package,
      })
    })
    
    return activities
      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
      .slice(0, 8)
  }, [data])

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <BarChart3 className="w-6 h-6 text-indigo-600" />
            Analytics
          </h1>
          <p className="text-slate-500">Analyse des performances de la plateforme</p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline" size="sm" onClick={fetchData} disabled={isLoading}>
            <RefreshCcw className={`w-4 h-4 mr-2 ${isLoading ? 'animate-spin' : ''}`} />Actualiser
          </Button>
          <Button size="sm" className="bg-indigo-600"><Download className="w-4 h-4 mr-2" />Rapport</Button>
        </div>
      </div>

      {isLoading ? (
        <div className="flex items-center justify-center py-20">
          <Loader2 className="w-8 h-8 animate-spin text-indigo-600" />
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-slate-500 text-sm">Utilisateurs</p>
                    <p className="text-2xl font-bold mt-1">{stats.totalUsers.toLocaleString()}</p>
                  </div>
                  <div className="p-3 rounded-xl bg-blue-100"><Users className="w-6 h-6 text-blue-600" /></div>
                </div>
                <p className="text-xs text-slate-500 mt-2">{stats.providers} providers, {stats.clients} clients</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-slate-500 text-sm">Services</p>
                    <p className="text-2xl font-bold mt-1">{stats.totalServices.toLocaleString()}</p>
                  </div>
                  <div className="p-3 rounded-xl bg-purple-100"><ShoppingBag className="w-6 h-6 text-purple-600" /></div>
                </div>
                <p className="text-xs text-slate-500 mt-2">{categoryStats.length} categories</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-slate-500 text-sm">Commandes</p>
                    <p className="text-2xl font-bold mt-1">{stats.totalBlots.toLocaleString()}</p>
                  </div>
                  <div className="p-3 rounded-xl bg-amber-100"><Package className="w-6 h-6 text-amber-600" /></div>
                </div>
                <p className="text-xs text-slate-500 mt-2">{stats.completedBlots} terminees ({stats.conversionRate}%)</p>
              </CardContent>
            </Card>
            <Card className="bg-gradient-to-br from-emerald-500 to-emerald-600 text-white">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-emerald-100 text-sm">Revenus</p>
                    <p className="text-2xl font-bold mt-1">{(stats.totalRevenue / 1000).toFixed(0)}K FCFA</p>
                  </div>
                  <div className="p-3 rounded-xl bg-white/20"><DollarSign className="w-6 h-6 text-white" /></div>
                </div>
                <p className="text-xs text-emerald-100 mt-2">{data.payments.length} transactions</p>
              </CardContent>
            </Card>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
            <Card className="lg:col-span-2">
              <CardHeader><CardTitle className="flex items-center gap-2"><Activity className="w-5 h-5 text-blue-600" />Activite recente</CardTitle></CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {recentActivity.length === 0 ? (
                    <p className="text-center text-slate-500 py-8">Aucune activite recente</p>
                  ) : (
                    recentActivity.map((activity, index) => (
                      <div key={index} className="flex items-center gap-3 p-3 rounded-lg hover:bg-slate-50">
                        <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                          activity.type === 'user' ? 'bg-blue-100' :
                          activity.type === 'service' ? 'bg-purple-100' : 'bg-amber-100'
                        }`}>
                          <activity.icon className={`w-5 h-5 ${
                            activity.type === 'user' ? 'text-blue-600' :
                            activity.type === 'service' ? 'text-purple-600' : 'text-amber-600'
                          }`} />
                        </div>
                        <div className="flex-1">
                          <p className="text-sm font-medium">{activity.label}</p>
                          <p className="text-xs text-slate-400">
                            {activity.date ? new Date(activity.date).toLocaleString('fr-FR') : 'Date inconnue'}
                          </p>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader><CardTitle className="flex items-center gap-2"><ShoppingBag className="w-5 h-5 text-purple-600" />Categories de services</CardTitle></CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {categoryStats.length === 0 ? (
                    <p className="text-center text-slate-500 py-8">Aucune categorie</p>
                  ) : (
                    categoryStats.map((cat) => (
                      <div key={cat.name} className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-full bg-purple-100 flex items-center justify-center text-sm font-medium text-purple-600">
                            {cat.name.charAt(0)}
                          </div>
                          <div>
                            <p className="font-medium text-slate-900 text-sm">{cat.name}</p>
                            <p className="text-xs text-slate-500">{cat.count} services</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <div className="w-16 h-2 bg-slate-100 rounded-full overflow-hidden">
                            <div className="h-full bg-purple-500 rounded-full" style={{ width: `${cat.percentage}%` }} />
                          </div>
                          <span className="text-sm font-medium w-8 text-right">{cat.percentage}%</span>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader><CardTitle className="flex items-center gap-2"><Briefcase className="w-5 h-5 text-emerald-600" />Providers</CardTitle></CardHeader>
              <CardContent>
                <div className="text-center py-6">
                  <p className="text-4xl font-bold text-emerald-600">{stats.providers}</p>
                  <p className="text-slate-500 mt-2">Prestataires inscrits</p>
                  <div className="flex justify-center gap-4 mt-4">
                    <div className="text-center">
                      <p className="text-2xl font-bold">{stats.totalServices}</p>
                      <p className="text-xs text-slate-500">Services</p>
                    </div>
                    <div className="text-center">
                      <p className="text-2xl font-bold">{stats.completedBlots}</p>
                      <p className="text-xs text-slate-500">Commandes</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader><CardTitle className="flex items-center gap-2"><Target className="w-5 h-5 text-amber-600" />Performance</CardTitle></CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <div className="flex justify-between mb-2">
                      <span className="text-sm text-slate-600">Taux de conversion</span>
                      <span className="text-sm font-medium">{stats.conversionRate}%</span>
                    </div>
                    <div className="h-2 bg-slate-200 rounded-full overflow-hidden">
                      <div className="h-full bg-emerald-500 rounded-full" style={{ width: `${stats.conversionRate}%` }} />
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between mb-2">
                      <span className="text-sm text-slate-600">Providers actifs</span>
                      <span className="text-sm font-medium">{stats.providers > 0 ? Math.round((stats.providers / stats.totalUsers) * 100) : 0}%</span>
                    </div>
                    <div className="h-2 bg-slate-200 rounded-full overflow-hidden">
                      <div className="h-full bg-purple-500 rounded-full" style={{ width: `${stats.providers > 0 ? (stats.providers / stats.totalUsers) * 100 : 0}%` }} />
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between mb-2">
                      <span className="text-sm text-slate-600">Services par provider</span>
                      <span className="text-sm font-medium">{stats.providers > 0 ? (stats.totalServices / stats.providers).toFixed(1) : 0}</span>
                    </div>
                    <div className="h-2 bg-slate-200 rounded-full overflow-hidden">
                      <div className="h-full bg-blue-500 rounded-full" style={{ width: `${Math.min((stats.totalServices / Math.max(stats.providers, 1)) * 10, 100)}%` }} />
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </>
      )}
    </div>
  )
}
