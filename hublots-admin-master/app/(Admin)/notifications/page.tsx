'use client'

import { useState, useEffect, useMemo } from 'react'
import { Bell, Check, Trash2, Settings, Filter, CheckCheck, Info, UserPlus, DollarSign, ShoppingBag, RefreshCcw, Loader2, AlertTriangle } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { toast } from 'sonner'

interface Notification {
  id: string
  type: 'info' | 'success' | 'warning' | 'error'
  title: string
  message: string
  timestamp: string
  read: boolean
  category: 'user' | 'payment' | 'service' | 'system'
}

// Notifications generees a partir des donnees existantes (KYC, Users, etc.)
export default function NotificationsPage() {
  const [notifications, setNotifications] = useState<Notification[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [filter, setFilter] = useState('all')

  useEffect(() => {
    fetchNotifications()
  }, [])

  const fetchNotifications = async () => {
    setIsLoading(true)
    try {
      // Generer des notifications a partir des KYC en attente et des nouveaux utilisateurs
      const [kycRes, usersRes] = await Promise.all([
        fetch('/api/kyc?status=submitted'),
        fetch('/api/users'),
      ])
      
      const kycData = await kycRes.json()
      const usersData = await usersRes.json()
      
      const kycs = kycData.data || []
      const users = usersData.users || []
      
      const generatedNotifications: Notification[] = []
      
      // Notifications KYC en attente
      kycs.forEach((kyc: any, index: number) => {
        generatedNotifications.push({
          id: `kyc-${kyc.id || index}`,
          type: 'warning',
          title: 'KYC en attente',
          message: `Document KYC "${kyc.label || 'Document'}" en attente de validation`,
          timestamp: kyc.createdAt || new Date().toISOString(),
          read: false,
          category: 'system',
        })
      })
      
      // Notifications nouveaux utilisateurs (derniers 5)
      const recentUsers = users
        .sort((a: any, b: any) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
        .slice(0, 5)
      
      recentUsers.forEach((user: any) => {
        const isRecent = (new Date().getTime() - new Date(user.createdAt).getTime()) < 7 * 24 * 60 * 60 * 1000 // 7 jours
        if (isRecent) {
          generatedNotifications.push({
            id: `user-${user.id || user._id}`,
            type: 'success',
            title: 'Nouvel utilisateur',
            message: `${user.fullname || user.email} a cree un compte`,
            timestamp: user.createdAt,
            read: true,
            category: 'user',
          })
        }
      })
      
      setNotifications(generatedNotifications)
    } catch (error) {
      console.error('Error:', error)
      toast.error('Erreur lors du chargement des notifications')
    } finally {
      setIsLoading(false)
    }
  }

  const filteredNotifications = useMemo(() => {
    return notifications.filter(n => {
      if (filter === 'all') return true
      if (filter === 'unread') return !n.read
      return n.category === filter
    })
  }, [notifications, filter])

  const unreadCount = useMemo(() => notifications.filter(n => !n.read).length, [notifications])

  const markAsRead = (id: string) => {
    setNotifications(notifications.map(n => n.id === id ? { ...n, read: true } : n))
  }

  const markAllAsRead = () => {
    setNotifications(notifications.map(n => ({ ...n, read: true })))
    toast.success('Toutes les notifications marquees comme lues')
  }

  const deleteNotification = (id: string) => {
    setNotifications(notifications.filter(n => n.id !== id))
    toast.success('Notification supprimee')
  }

  const getIcon = (category: string) => {
    switch (category) {
      case 'user': return <UserPlus className="w-5 h-5" />
      case 'payment': return <DollarSign className="w-5 h-5" />
      case 'service': return <ShoppingBag className="w-5 h-5" />
      default: return <Info className="w-5 h-5" />
    }
  }

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'success': return 'bg-emerald-100 text-emerald-600'
      case 'warning': return 'bg-amber-100 text-amber-600'
      case 'error': return 'bg-red-100 text-red-600'
      default: return 'bg-blue-100 text-blue-600'
    }
  }

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Bell className="w-6 h-6 text-amber-600" />
            Notifications
            {unreadCount > 0 && <Badge className="bg-red-500 text-white">{unreadCount}</Badge>}
          </h1>
          <p className="text-slate-500">Notifications generees depuis les activites recentes</p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline" size="sm" onClick={fetchNotifications} disabled={isLoading}>
            <RefreshCcw className={`w-4 h-4 mr-2 ${isLoading ? 'animate-spin' : ''}`} />Actualiser
          </Button>
          <Button variant="outline" size="sm" onClick={markAllAsRead} disabled={unreadCount === 0}>
            <CheckCheck className="w-4 h-4 mr-2" />Tout marquer lu
          </Button>
        </div>
      </div>

      {/* Info banner */}
      <Card className="mb-6 border-amber-200 bg-amber-50">
        <CardContent className="p-4 flex items-center gap-3">
          <AlertTriangle className="w-5 h-5 text-amber-600" />
          <p className="text-sm text-amber-800">
            Les notifications sont generees a partir des KYC en attente et des nouveaux utilisateurs. 
            Le systeme de notifications en temps reel n est pas encore disponible sur l API.
          </p>
        </CardContent>
      </Card>

      <Card className="mb-6">
        <CardContent className="p-4 flex gap-4">
          <Select value={filter} onValueChange={setFilter}>
            <SelectTrigger className="w-[180px]"><Filter className="w-4 h-4 mr-2" /><SelectValue placeholder="Filtrer" /></SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Toutes</SelectItem>
              <SelectItem value="unread">Non lues</SelectItem>
              <SelectItem value="user">Utilisateurs</SelectItem>
              <SelectItem value="system">Systeme</SelectItem>
            </SelectContent>
          </Select>
        </CardContent>
      </Card>

      <div className="space-y-3">
        {isLoading ? (
          <Card>
            <CardContent className="p-12 text-center">
              <Loader2 className="w-8 h-8 animate-spin mx-auto text-amber-600" />
              <p className="text-slate-500 mt-4">Chargement...</p>
            </CardContent>
          </Card>
        ) : filteredNotifications.length === 0 ? (
          <Card>
            <CardContent className="p-12 text-center">
              <Bell className="w-12 h-12 text-slate-300 mx-auto mb-4" />
              <p className="text-slate-500">Aucune notification</p>
            </CardContent>
          </Card>
        ) : (
          filteredNotifications.map((notification) => (
            <Card key={notification.id} className={`hover:shadow-md transition-shadow ${!notification.read ? 'border-l-4 border-l-blue-500' : ''}`}>
              <CardContent className="p-4">
                <div className="flex items-start gap-4">
                  <div className={`p-3 rounded-xl ${getTypeColor(notification.type)}`}>
                    {getIcon(notification.category)}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-start justify-between">
                      <div>
                        <h3 className="font-medium text-slate-900 dark:text-white">{notification.title}</h3>
                        <p className="text-sm text-slate-500 mt-1">{notification.message}</p>
                        <p className="text-xs text-slate-400 mt-2">
                          {new Date(notification.timestamp).toLocaleString('fr-FR')}
                        </p>
                      </div>
                      <div className="flex gap-2">
                        {!notification.read && (
                          <Button variant="ghost" size="icon" onClick={() => markAsRead(notification.id)} title="Marquer comme lu">
                            <Check className="w-4 h-4" />
                          </Button>
                        )}
                        <Button variant="ghost" size="icon" onClick={() => deleteNotification(notification.id)} className="text-red-500 hover:text-red-600" title="Supprimer">
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))
        )}
      </div>
    </div>
  )
}
