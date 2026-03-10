'use client'

import { useState, useEffect } from 'react'
import { Briefcase, UserPlus, Search, Download, MoreHorizontal, Phone, MapPin, Eye, Edit, Ban, CheckCircle, Clock, Star, Shield } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from '@/components/ui/dropdown-menu'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog'
import { Label } from '@/components/ui/label'

interface Provider {
  id: string
  fullname: string
  email: string
  phoneNumber: string
  address: string
  roles: string[]
  isActive: boolean
  isOTPVerified: boolean
  kycStatus: string
  createdAt: string
}

export default function ProvidersPage() {
  const [providers, setProviders] = useState<Provider[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [searchQuery, setSearchQuery] = useState('')
  const [kycFilter, setKycFilter] = useState('all')
  const [selectedProvider, setSelectedProvider] = useState<Provider | null>(null)
  const [isDetailOpen, setIsDetailOpen] = useState(false)

  useEffect(() => {
    fetchProviders()
  }, [])

  const fetchProviders = async () => {
    setIsLoading(true)
    try {
      const res = await fetch('/api/users')
      const data = await res.json()
      const providerUsers = (data.users || []).filter((u: Provider) => u.roles?.includes('provider'))
      setProviders(providerUsers)
    } catch (error) {
      console.error('Error fetching providers:', error)
    } finally {
      setIsLoading(false)
    }
  }

  const filteredProviders = providers.filter(provider => {
    const matchesSearch = 
      provider.fullname?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      provider.email?.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesKyc = kycFilter === 'all' || provider.kycStatus === kycFilter
    return matchesSearch && matchesKyc
  })

  const stats = {
    total: providers.length,
    validated: providers.filter(p => p.kycStatus === 'validated').length,
    pending: providers.filter(p => p.kycStatus === 'submitted').length,
  }

  const getKycBadge = (status: string) => {
    switch (status) {
      case 'validated': return <Badge className="bg-emerald-100 text-emerald-700">Valide</Badge>
      case 'submitted': return <Badge className="bg-amber-100 text-amber-700">En attente</Badge>
      case 'rejected': return <Badge className="bg-red-100 text-red-700">Rejete</Badge>
      default: return <Badge variant="secondary">Non soumis</Badge>
    }
  }

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Briefcase className="w-6 h-6 text-purple-600" />
            Providers
          </h1>
          <p className="text-slate-500">Gerez vos prestataires de services</p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline" size="sm"><Download className="w-4 h-4 mr-2" />Exporter</Button>
          <Button size="sm" className="bg-purple-600"><UserPlus className="w-4 h-4 mr-2" />Nouveau</Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <Card>
          <CardContent className="p-4 flex items-center gap-4">
            <div className="p-3 rounded-xl bg-purple-100"><Briefcase className="w-6 h-6 text-purple-600" /></div>
            <div><p className="text-sm text-slate-500">Total</p><p className="text-2xl font-bold">{stats.total}</p></div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 flex items-center gap-4">
            <div className="p-3 rounded-xl bg-emerald-100"><CheckCircle className="w-6 h-6 text-emerald-600" /></div>
            <div><p className="text-sm text-slate-500">KYC Valides</p><p className="text-2xl font-bold">{stats.validated}</p></div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 flex items-center gap-4">
            <div className="p-3 rounded-xl bg-amber-100"><Clock className="w-6 h-6 text-amber-600" /></div>
            <div><p className="text-sm text-slate-500">En attente</p><p className="text-2xl font-bold">{stats.pending}</p></div>
          </CardContent>
        </Card>
      </div>

      <Card className="mb-6">
        <CardContent className="p-4 flex gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <Input placeholder="Rechercher..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} className="pl-10" />
          </div>
          <Select value={kycFilter} onValueChange={setKycFilter}>
            <SelectTrigger className="w-[150px]"><SelectValue placeholder="KYC" /></SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Tous</SelectItem>
              <SelectItem value="validated">Valides</SelectItem>
              <SelectItem value="submitted">En attente</SelectItem>
              <SelectItem value="rejected">Rejetes</SelectItem>
            </SelectContent>
          </Select>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {isLoading ? (
          [...Array(6)].map((_, i) => (
            <Card key={i} className="animate-pulse">
              <CardContent className="p-6"><div className="h-32 bg-slate-200 rounded" /></CardContent>
            </Card>
          ))
        ) : filteredProviders.length === 0 ? (
          <div className="col-span-full text-center py-12">
            <Briefcase className="w-12 h-12 text-slate-300 mx-auto mb-4" />
            <p className="text-slate-500">Aucun provider trouve</p>
          </div>
        ) : (
          filteredProviders.map((provider) => (
            <Card key={provider.id} className="hover:shadow-lg transition-shadow cursor-pointer group overflow-hidden">
              <div className="h-16 bg-gradient-to-r from-purple-500 to-pink-500 relative">
                <div className="absolute -bottom-6 left-4">
                  <div className="w-12 h-12 rounded-xl bg-white shadow-lg flex items-center justify-center border-2 border-white">
                    <span className="text-xl font-bold text-purple-600">{provider.fullname?.charAt(0) || '?'}</span>
                  </div>
                </div>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="icon" className="absolute top-2 right-2 text-white hover:bg-white/20">
                      <MoreHorizontal className="w-4 h-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuItem onClick={() => { setSelectedProvider(provider); setIsDetailOpen(true); }}>
                      <Eye className="w-4 h-4 mr-2" />Voir
                    </DropdownMenuItem>
                    <DropdownMenuItem><Shield className="w-4 h-4 mr-2" />Verifier KYC</DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem className="text-red-600"><Ban className="w-4 h-4 mr-2" />Suspendre</DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
              <CardContent className="pt-8 pb-4 px-4">
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <h3 className="font-semibold text-slate-900 dark:text-white">{provider.fullname}</h3>
                    <p className="text-sm text-slate-500">{provider.email}</p>
                  </div>
                  {getKycBadge(provider.kycStatus)}
                </div>
                <div className="grid grid-cols-3 gap-2 py-3 border-t border-b my-3">
                  <div className="text-center">
                    <p className="text-lg font-bold">0</p>
                    <p className="text-xs text-slate-500">Services</p>
                  </div>
                  <div className="text-center">
                    <p className="text-lg font-bold flex items-center justify-center gap-1">
                      <Star className="w-4 h-4 text-amber-500" />4.5
                    </p>
                    <p className="text-xs text-slate-500">Note</p>
                  </div>
                  <div className="text-center">
                    <p className="text-lg font-bold text-emerald-600">0K</p>
                    <p className="text-xs text-slate-500">FCFA</p>
                  </div>
                </div>
                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-sm text-slate-500">
                    <Phone className="w-4 h-4" />{provider.phoneNumber || 'Non renseigne'}
                  </div>
                  <div className="flex items-center gap-2 text-sm text-slate-500">
                    <MapPin className="w-4 h-4" />{provider.address || 'Non renseigne'}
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
            <DialogTitle className="flex items-center gap-3">
              <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-purple-500 to-pink-600 flex items-center justify-center text-white font-bold text-xl">
                {selectedProvider?.fullname?.charAt(0) || '?'}
              </div>
              <div>
                <h2 className="text-xl font-bold">{selectedProvider?.fullname}</h2>
                <p className="text-sm text-slate-500 font-normal">{selectedProvider?.email}</p>
                <div className="mt-1">{selectedProvider && getKycBadge(selectedProvider.kycStatus)}</div>
              </div>
            </DialogTitle>
          </DialogHeader>
          {selectedProvider && (
            <div className="grid grid-cols-2 gap-4 py-4">
              <div><Label className="text-slate-500">Telephone</Label><p className="font-medium">{selectedProvider.phoneNumber || 'Non renseigne'}</p></div>
              <div><Label className="text-slate-500">Adresse</Label><p className="font-medium">{selectedProvider.address || 'Non renseigne'}</p></div>
              <div><Label className="text-slate-500">Statut</Label><Badge variant={selectedProvider.isActive ? 'default' : 'secondary'}>{selectedProvider.isActive ? 'Actif' : 'Inactif'}</Badge></div>
              <div><Label className="text-slate-500">Inscription</Label><p className="font-medium">{new Date(selectedProvider.createdAt).toLocaleDateString('fr-FR')}</p></div>
            </div>
          )}
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsDetailOpen(false)}>Fermer</Button>
            <Button variant="outline"><Shield className="w-4 h-4 mr-2" />Verifier KYC</Button>
            <Button className="bg-purple-600"><Edit className="w-4 h-4 mr-2" />Modifier</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
