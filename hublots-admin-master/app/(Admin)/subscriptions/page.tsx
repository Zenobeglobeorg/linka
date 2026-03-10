'use client'

import { useState, useEffect, useMemo } from 'react'
import { motion } from 'framer-motion'
import { CreditCard, Plus, Search, MoreHorizontal, Eye, Edit, Check, Star, Zap, Crown, Users, RefreshCcw, Loader2, LucideIcon } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog'
import { toast } from 'sonner'

interface Subscription {
  id: string
  _id?: string
  userId: string
  user?: { fullname: string; email: string }
  plan?: { name: string; price: number }
  planId?: string
  status: string
  startDate: string
  endDate: string
  createdAt?: string
}

interface Plan {
  id: string
  _id?: string
  name: string
  price: number
  duration?: number
  features?: string[]
  description?: string
}

interface DisplayPlan {
  id: string
  name: string
  price: number
  icon: LucideIcon
  features: string[]
}

const defaultPlans: DisplayPlan[] = [
  { id: 'free', name: 'Gratuit', price: 0, icon: Users, features: ['5 services max', 'Support email'] },
  { id: 'basic', name: 'Basic', price: 75000, icon: Zap, features: ['20 services max', 'Support prioritaire'] },
  { id: 'pro', name: 'Pro', price: 150000, icon: Star, features: ['Services illimites', 'Support 24/7'] },
  { id: 'enterprise', name: 'Enterprise', price: 500000, icon: Crown, features: ['Tout Pro +', 'Account manager'] },
]

export default function SubscriptionsPage() {
  const [subscriptions, setSubscriptions] = useState<Subscription[]>([])
  const [plans, setPlans] = useState<Plan[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const [selectedSub, setSelectedSub] = useState<Subscription | null>(null)
  const [isDetailOpen, setIsDetailOpen] = useState(false)

  useEffect(() => {
    fetchData()
  }, [])

  const fetchData = async () => {
    setIsLoading(true)
    try {
      const [subsRes, plansRes] = await Promise.all([
        fetch('/api/subscriptions'),
        fetch('/api/subscriptions/plans'),
      ])
      
      const subsData = await subsRes.json()
      const plansData = await plansRes.json()
      
      setSubscriptions(subsData.data || subsData.subscriptions || [])
      setPlans(plansData.data || plansData.plans || [])
    } catch (error) {
      console.error('Error:', error)
      toast.error('Erreur lors du chargement des abonnements')
    } finally {
      setIsLoading(false)
    }
  }

  const filteredSubscriptions = useMemo(() => {
    return subscriptions.filter(sub => {
      const userName = sub.user?.fullname || ''
      const matchesSearch = userName.toLowerCase().includes(searchTerm.toLowerCase())
      const matchesStatus = statusFilter === 'all' || sub.status === statusFilter
      return matchesSearch && matchesStatus
    })
  }, [subscriptions, searchTerm, statusFilter])

  const stats = useMemo(() => ({
    total: subscriptions.length,
    active: subscriptions.filter(s => s.status === 'active').length,
    revenue: subscriptions
      .filter(s => s.status === 'active')
      .reduce((acc, s) => acc + (s.plan?.price || 0), 0),
  }), [subscriptions])

  const getPlanIcon = (planName: string): LucideIcon => {
    const name = planName?.toLowerCase() || ''
    if (name.includes('enterprise') || name.includes('premium')) return Crown
    if (name.includes('pro')) return Star
    if (name.includes('basic')) return Zap
    return Users
  }

  const getPlanBadge = (planName: string) => {
    const name = planName?.toLowerCase() || ''
    const styles: Record<string, string> = { 
      free: 'bg-slate-100 text-slate-700', 
      basic: 'bg-blue-100 text-blue-700', 
      pro: 'bg-purple-100 text-purple-700', 
      enterprise: 'bg-amber-100 text-amber-700',
      premium: 'bg-amber-100 text-amber-700',
    }
    const matchedStyle = Object.entries(styles).find(([key]) => name.includes(key))
    return <Badge className={matchedStyle?.[1] || 'bg-slate-100'}>{planName || 'N/A'}</Badge>
  }

  const getStatusBadge = (status: string) => {
    if (status === 'active') return <Badge className="bg-emerald-100 text-emerald-700">Actif</Badge>
    if (status === 'cancelled') return <Badge className="bg-red-100 text-red-700">Annule</Badge>
    if (status === 'expired') return <Badge className="bg-slate-100 text-slate-700">Expire</Badge>
    return <Badge className="bg-slate-100 text-slate-700">{status}</Badge>
  }

  // Utiliser les plans de l'API ou les plans par defaut
  const displayPlans: DisplayPlan[] = plans.length > 0 
    ? plans.map(p => ({
        id: p.id || p._id || '',
        name: p.name,
        price: p.price,
        icon: getPlanIcon(p.name),
        features: p.features || [],
      })) 
    : defaultPlans

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="min-h-screen bg-slate-50 p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold flex items-center gap-2"><CreditCard className="w-6 h-6 text-purple-600" />Abonnements</h1>
          <p className="text-slate-500">Gerez les abonnements des providers</p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline" size="sm" onClick={fetchData} disabled={isLoading}>
            <RefreshCcw className={`w-4 h-4 mr-2 ${isLoading ? 'animate-spin' : ''}`} />Actualiser
          </Button>
          <Button size="sm" className="bg-purple-600"><Plus className="w-4 h-4 mr-2" />Nouveau plan</Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <Card><CardContent className="p-4 flex items-center gap-4"><div className="p-3 rounded-xl bg-purple-100"><CreditCard className="w-6 h-6 text-purple-600" /></div><div><p className="text-sm text-slate-500">Total</p><p className="text-2xl font-bold">{isLoading ? '...' : stats.total}</p></div></CardContent></Card>
        <Card><CardContent className="p-4 flex items-center gap-4"><div className="p-3 rounded-xl bg-emerald-100"><Check className="w-6 h-6 text-emerald-600" /></div><div><p className="text-sm text-slate-500">Actifs</p><p className="text-2xl font-bold">{isLoading ? '...' : stats.active}</p></div></CardContent></Card>
        <Card className="bg-gradient-to-br from-purple-500 to-purple-600 text-white"><CardContent className="p-4"><p className="text-purple-100 text-sm">Revenus</p><p className="text-3xl font-bold">{isLoading ? '...' : `${(stats.revenue / 1000).toFixed(0)}K FCFA`}</p></CardContent></Card>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        {displayPlans.map((plan) => {
          const IconComponent = plan.icon
          return (
            <Card key={plan.id} className="hover:shadow-lg transition-shadow">
              <CardHeader className="pb-2">
                <IconComponent className="w-8 h-8 text-purple-600 mb-2" />
                <CardTitle className="text-lg">{plan.name}</CardTitle>
                <CardDescription>
                  <span className="text-2xl font-bold text-slate-900">
                    {plan.price > 0 ? `${(plan.price / 1000)}K` : 'Gratuit'}
                  </span>
                  {plan.price > 0 && ' FCFA/an'}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {plan.features.map((f, i) => (
                    <li key={i} className="flex items-center gap-2 text-sm">
                      <Check className="w-4 h-4 text-emerald-500" />{f}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          )
        })}
      </div>

      <Card className="mb-6"><CardContent className="p-4 flex gap-4">
        <div className="relative flex-1"><Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" /><Input placeholder="Rechercher..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} className="pl-10" /></div>
        <Select value={statusFilter} onValueChange={setStatusFilter}><SelectTrigger className="w-[150px]"><SelectValue placeholder="Statut" /></SelectTrigger><SelectContent><SelectItem value="all">Tous</SelectItem><SelectItem value="active">Actifs</SelectItem><SelectItem value="expired">Expires</SelectItem><SelectItem value="cancelled">Annules</SelectItem></SelectContent></Select>
      </CardContent></Card>

      <Card><CardContent className="p-0">
        <Table>
          <TableHeader><TableRow className="bg-slate-50"><TableHead>Utilisateur</TableHead><TableHead>Plan</TableHead><TableHead>Statut</TableHead><TableHead>Prix</TableHead><TableHead className="text-right">Actions</TableHead></TableRow></TableHeader>
          <TableBody>
            {isLoading ? (
              <TableRow><TableCell colSpan={5} className="text-center py-12"><Loader2 className="w-8 h-8 animate-spin mx-auto text-purple-600" /></TableCell></TableRow>
            ) : filteredSubscriptions.length === 0 ? (
              <TableRow><TableCell colSpan={5} className="text-center py-12"><CreditCard className="w-12 h-12 text-slate-300 mx-auto mb-4" /><p className="text-slate-500">Aucun abonnement trouve</p></TableCell></TableRow>
            ) : (
              filteredSubscriptions.map((sub) => (
                <TableRow key={sub.id || sub._id}>
                  <TableCell><p className="font-medium">{sub.user?.fullname || 'N/A'}</p><p className="text-sm text-slate-500">{sub.user?.email || 'N/A'}</p></TableCell>
                  <TableCell>{getPlanBadge(sub.plan?.name || 'N/A')}</TableCell>
                  <TableCell>{getStatusBadge(sub.status)}</TableCell>
                  <TableCell className="font-semibold">{(sub.plan?.price || 0).toLocaleString()} FCFA</TableCell>
                  <TableCell className="text-right">
                    <DropdownMenu><DropdownMenuTrigger asChild><Button variant="ghost" size="icon"><MoreHorizontal className="w-4 h-4" /></Button></DropdownMenuTrigger>
                    <DropdownMenuContent align="end"><DropdownMenuItem onClick={() => { setSelectedSub(sub); setIsDetailOpen(true); }}><Eye className="w-4 h-4 mr-2" />Details</DropdownMenuItem><DropdownMenuItem><Edit className="w-4 h-4 mr-2" />Modifier</DropdownMenuItem></DropdownMenuContent></DropdownMenu>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </CardContent></Card>

      <Dialog open={isDetailOpen} onOpenChange={setIsDetailOpen}>
        <DialogContent>
          <DialogHeader><DialogTitle>Details abonnement</DialogTitle></DialogHeader>
          {selectedSub && <div className="grid grid-cols-2 gap-4 py-4">
            <div><p className="text-sm text-slate-500">Utilisateur</p><p className="font-medium">{selectedSub.user?.fullname || 'N/A'}</p></div>
            <div><p className="text-sm text-slate-500">Plan</p>{getPlanBadge(selectedSub.plan?.name || 'N/A')}</div>
            <div><p className="text-sm text-slate-500">Statut</p>{getStatusBadge(selectedSub.status)}</div>
            <div><p className="text-sm text-slate-500">Prix</p><p className="text-xl font-bold text-purple-600">{(selectedSub.plan?.price || 0).toLocaleString()} FCFA</p></div>
            <div><p className="text-sm text-slate-500">Debut</p><p className="font-medium">{selectedSub.startDate ? new Date(selectedSub.startDate).toLocaleDateString('fr-FR') : 'N/A'}</p></div>
            <div><p className="text-sm text-slate-500">Fin</p><p className="font-medium">{selectedSub.endDate ? new Date(selectedSub.endDate).toLocaleDateString('fr-FR') : 'N/A'}</p></div>
          </div>}
          <DialogFooter><Button variant="outline" onClick={() => setIsDetailOpen(false)}>Fermer</Button></DialogFooter>
        </DialogContent>
      </Dialog>
    </motion.div>
  )
}