'use client'

import { useState, useEffect, useMemo } from 'react'
import { Headphones, MessageSquare, Clock, CheckCircle2, AlertCircle, User, Search, RefreshCcw, Loader2, AlertTriangle, Eye, Package } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { toast } from 'sonner'
import { useRouter } from 'next/navigation'

interface Blot {
  id: string
  _id?: string
  status: string
  service?: { name: string; category: string }
  user?: { fullname: string; email: string }
  provider?: { fullname: string; email: string }
  createdAt: string
  totalPrice?: number
  notes?: string
}

export default function SupportTicketsPage() {
  const router = useRouter()
  const [blots, setBlots] = useState<Blot[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [searchQuery, setSearchQuery] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const [selectedBlot, setSelectedBlot] = useState<Blot | null>(null)
  const [isDetailOpen, setIsDetailOpen] = useState(false)

  useEffect(() => {
    fetchBlots()
  }, [])

  const fetchBlots = async () => {
    setIsLoading(true)
    try {
      const res = await fetch('/api/blots')
      const data = await res.json()
      setBlots(data.data || data.blots || [])
    } catch (error) {
      console.error('Error:', error)
      toast.error('Erreur lors du chargement des commandes')
    } finally {
      setIsLoading(false)
    }
  }

  const filteredBlots = useMemo(() => {
    return blots.filter(blot => {
      const serviceName = blot.service?.name || ''
      const userName = blot.user?.fullname || blot.user?.email || ''
      const matchesSearch = serviceName.toLowerCase().includes(searchQuery.toLowerCase()) || 
                           userName.toLowerCase().includes(searchQuery.toLowerCase()) ||
                           (blot.id || blot._id || '').toLowerCase().includes(searchQuery.toLowerCase())
      const matchesStatus = statusFilter === 'all' || blot.status === statusFilter
      return matchesSearch && matchesStatus
    })
  }, [blots, searchQuery, statusFilter])

  const stats = useMemo(() => ({
    total: blots.length,
    pending: blots.filter(b => b.status === 'pending' || b.status === 'awaiting_payment').length,
    inProgress: blots.filter(b => b.status === 'in_progress' || b.status === 'accepted').length,
    completed: blots.filter(b => b.status === 'completed' || b.status === 'finalized').length,
  }), [blots])

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'pending':
      case 'awaiting_payment': 
        return <Badge className="bg-amber-100 text-amber-700">En attente</Badge>
      case 'accepted':
      case 'in_progress': 
        return <Badge className="bg-blue-100 text-blue-700">En cours</Badge>
      case 'completed':
      case 'finalized': 
        return <Badge className="bg-emerald-100 text-emerald-700">Termine</Badge>
      case 'cancelled':
      case 'rejected': 
        return <Badge className="bg-red-100 text-red-700">Annule</Badge>
      default: 
        return <Badge variant="secondary">{status}</Badge>
    }
  }

  const getUserName = (user: Blot['user']) => {
    return user?.fullname || user?.email || 'Client'
  }

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Package className="w-6 h-6 text-emerald-600" />
            Commandes (Blots)
          </h1>
          <p className="text-slate-500">Gerez les commandes et reservations</p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline" size="sm" onClick={fetchBlots} disabled={isLoading}>
            <RefreshCcw className={`w-4 h-4 mr-2 ${isLoading ? 'animate-spin' : ''}`} />Actualiser
          </Button>
        </div>
      </div>

      {/* Info banner */}
      <Card className="mb-6 border-blue-200 bg-blue-50">
        <CardContent className="p-4 flex items-center gap-3">
          <AlertTriangle className="w-5 h-5 text-blue-600" />
          <p className="text-sm text-blue-800">
            Cette page affiche les commandes (Blots) de la plateforme. 
            Le systeme de tickets de support n est pas encore disponible sur l API.
          </p>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <Card><CardContent className="p-4 flex items-center gap-4"><div className="p-3 rounded-xl bg-slate-100"><Package className="w-6 h-6 text-slate-600" /></div><div><p className="text-sm text-slate-500">Total</p><p className="text-2xl font-bold">{isLoading ? '...' : stats.total}</p></div></CardContent></Card>
        <Card><CardContent className="p-4 flex items-center gap-4"><div className="p-3 rounded-xl bg-amber-100"><AlertCircle className="w-6 h-6 text-amber-600" /></div><div><p className="text-sm text-slate-500">En attente</p><p className="text-2xl font-bold">{isLoading ? '...' : stats.pending}</p></div></CardContent></Card>
        <Card><CardContent className="p-4 flex items-center gap-4"><div className="p-3 rounded-xl bg-blue-100"><Clock className="w-6 h-6 text-blue-600" /></div><div><p className="text-sm text-slate-500">En cours</p><p className="text-2xl font-bold">{isLoading ? '...' : stats.inProgress}</p></div></CardContent></Card>
        <Card><CardContent className="p-4 flex items-center gap-4"><div className="p-3 rounded-xl bg-emerald-100"><CheckCircle2 className="w-6 h-6 text-emerald-600" /></div><div><p className="text-sm text-slate-500">Termines</p><p className="text-2xl font-bold">{isLoading ? '...' : stats.completed}</p></div></CardContent></Card>
      </div>

      <Card className="mb-6">
        <CardContent className="p-4 flex gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <Input placeholder="Rechercher par service, client..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} className="pl-10" />
          </div>
          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="w-[150px]"><SelectValue placeholder="Statut" /></SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Tous</SelectItem>
              <SelectItem value="pending">En attente</SelectItem>
              <SelectItem value="accepted">Accepte</SelectItem>
              <SelectItem value="in_progress">En cours</SelectItem>
              <SelectItem value="completed">Termine</SelectItem>
              <SelectItem value="cancelled">Annule</SelectItem>
            </SelectContent>
          </Select>
        </CardContent>
      </Card>

      <div className="space-y-3">
        {isLoading ? (
          <Card>
            <CardContent className="p-12 text-center">
              <Loader2 className="w-8 h-8 animate-spin mx-auto text-emerald-600" />
              <p className="text-slate-500 mt-4">Chargement...</p>
            </CardContent>
          </Card>
        ) : filteredBlots.length === 0 ? (
          <Card>
            <CardContent className="p-12 text-center">
              <Package className="w-12 h-12 text-slate-300 mx-auto mb-4" />
              <p className="text-slate-500">Aucune commande trouvee</p>
            </CardContent>
          </Card>
        ) : (
          filteredBlots.map((blot) => (
            <Card key={blot.id || blot._id} className="hover:shadow-md transition-shadow cursor-pointer" onClick={() => { setSelectedBlot(blot); setIsDetailOpen(true); }}>
              <CardContent className="p-4">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-start gap-4 flex-1">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center text-white font-medium ${
                      blot.status === 'pending' || blot.status === 'awaiting_payment' ? 'bg-amber-500' : 
                      blot.status === 'in_progress' || blot.status === 'accepted' ? 'bg-blue-500' : 
                      blot.status === 'completed' || blot.status === 'finalized' ? 'bg-emerald-500' : 'bg-slate-500'
                    }`}>
                      {getUserName(blot.user).charAt(0).toUpperCase()}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-xs text-slate-400 font-mono">{(blot.id || blot._id || '').slice(-8)}</span>
                      </div>
                      <h3 className="font-medium text-slate-900 dark:text-white">{blot.service?.name || 'Service'}</h3>
                      <p className="text-sm text-slate-500">{blot.service?.category}</p>
                      <div className="flex items-center gap-4 mt-2 text-xs text-slate-400">
                        <span className="flex items-center gap-1"><User className="w-3 h-3" />{getUserName(blot.user)}</span>
                        <span className="flex items-center gap-1"><Clock className="w-3 h-3" />{new Date(blot.createdAt).toLocaleDateString('fr-FR')}</span>
                        {blot.totalPrice && <span className="font-semibold text-emerald-600">{blot.totalPrice.toLocaleString()} FCFA</span>}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    {getStatusBadge(blot.status)}
                    <Button variant="ghost" size="icon"><Eye className="w-4 h-4" /></Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))
        )}
      </div>

      <Dialog open={isDetailOpen} onOpenChange={setIsDetailOpen}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle>Details de la commande</DialogTitle>
          </DialogHeader>
          {selectedBlot && (
            <div className="space-y-4 py-4">
              <div className="flex items-center gap-2">
                <span className="text-sm text-slate-400 font-mono">ID: {(selectedBlot.id || selectedBlot._id || '').slice(-12)}</span>
                {getStatusBadge(selectedBlot.status)}
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-slate-500">Service</p>
                  <p className="font-medium">{selectedBlot.service?.name || 'N/A'}</p>
                </div>
                <div>
                  <p className="text-sm text-slate-500">Categorie</p>
                  <p className="font-medium">{selectedBlot.service?.category || 'N/A'}</p>
                </div>
                <div>
                  <p className="text-sm text-slate-500">Client</p>
                  <p className="font-medium">{getUserName(selectedBlot.user)}</p>
                  <p className="text-xs text-slate-400">{selectedBlot.user?.email}</p>
                </div>
                <div>
                  <p className="text-sm text-slate-500">Provider</p>
                  <p className="font-medium">{selectedBlot.provider?.fullname || 'N/A'}</p>
                  <p className="text-xs text-slate-400">{selectedBlot.provider?.email}</p>
                </div>
                <div>
                  <p className="text-sm text-slate-500">Date</p>
                  <p className="font-medium">{new Date(selectedBlot.createdAt).toLocaleString('fr-FR')}</p>
                </div>
                <div>
                  <p className="text-sm text-slate-500">Montant</p>
                  <p className="text-xl font-bold text-emerald-600">{(selectedBlot.totalPrice || 0).toLocaleString()} FCFA</p>
                </div>
              </div>
              
              {selectedBlot.notes && (
                <div>
                  <p className="text-sm text-slate-500">Notes</p>
                  <p className="text-sm bg-slate-100 p-3 rounded-lg">{selectedBlot.notes}</p>
                </div>
              )}
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
}
