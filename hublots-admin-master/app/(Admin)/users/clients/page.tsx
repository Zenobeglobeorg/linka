'use client'

import { useState, useEffect } from 'react'
import { Users, UserPlus, Search, Filter, Download, MoreHorizontal, Mail, Phone, MapPin, Eye, Edit, Ban, CheckCircle } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from '@/components/ui/dropdown-menu'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog'
import { Label } from '@/components/ui/label'

interface User {
  id: string
  fullname: string
  email: string
  phoneNumber: string
  address: string
  roles: string[]
  isActive: boolean
  isOTPVerified: boolean
  createdAt: string
}

export default function ClientsPage() {
  const [clients, setClients] = useState<User[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [searchQuery, setSearchQuery] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const [selectedClient, setSelectedClient] = useState<User | null>(null)
  const [isDetailOpen, setIsDetailOpen] = useState(false)

  useEffect(() => {
    fetchClients()
  }, [])

  const fetchClients = async () => {
    setIsLoading(true)
    try {
      const res = await fetch('/api/users')
      const data = await res.json()
      const clientUsers = (data.users || []).filter((u: User) => 
        u.roles?.includes('client') && !u.roles?.includes('provider')
      )
      setClients(clientUsers)
    } catch (error) {
      console.error('Error fetching clients:', error)
    } finally {
      setIsLoading(false)
    }
  }

  const filteredClients = clients.filter(client => {
    const matchesSearch = 
      client.fullname?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      client.email?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      client.phoneNumber?.includes(searchQuery)
    const matchesStatus = 
      statusFilter === 'all' ||
      (statusFilter === 'active' && client.isActive) ||
      (statusFilter === 'inactive' && !client.isActive)
    return matchesSearch && matchesStatus
  })

  const stats = {
    total: clients.length,
    active: clients.filter(c => c.isActive).length,
    verified: clients.filter(c => c.isOTPVerified).length,
  }

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Users className="w-6 h-6 text-blue-600" />
            Clients
          </h1>
          <p className="text-slate-500">Gerez vos clients</p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline" size="sm"><Download className="w-4 h-4 mr-2" />Exporter</Button>
          <Button size="sm" className="bg-blue-600"><UserPlus className="w-4 h-4 mr-2" />Nouveau</Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <Card>
          <CardContent className="p-4 flex items-center gap-4">
            <div className="p-3 rounded-xl bg-blue-100"><Users className="w-6 h-6 text-blue-600" /></div>
            <div><p className="text-sm text-slate-500">Total</p><p className="text-2xl font-bold">{stats.total}</p></div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 flex items-center gap-4">
            <div className="p-3 rounded-xl bg-emerald-100"><CheckCircle className="w-6 h-6 text-emerald-600" /></div>
            <div><p className="text-sm text-slate-500">Actifs</p><p className="text-2xl font-bold">{stats.active}</p></div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 flex items-center gap-4">
            <div className="p-3 rounded-xl bg-purple-100"><CheckCircle className="w-6 h-6 text-purple-600" /></div>
            <div><p className="text-sm text-slate-500">Verifies</p><p className="text-2xl font-bold">{stats.verified}</p></div>
          </CardContent>
        </Card>
      </div>

      <Card className="mb-6">
        <CardContent className="p-4 flex gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <Input placeholder="Rechercher..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} className="pl-10" />
          </div>
          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="w-[150px]"><SelectValue placeholder="Statut" /></SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Tous</SelectItem>
              <SelectItem value="active">Actifs</SelectItem>
              <SelectItem value="inactive">Inactifs</SelectItem>
            </SelectContent>
          </Select>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {isLoading ? (
          [...Array(6)].map((_, i) => (
            <Card key={i} className="animate-pulse">
              <CardContent className="p-6"><div className="h-20 bg-slate-200 rounded" /></CardContent>
            </Card>
          ))
        ) : filteredClients.length === 0 ? (
          <div className="col-span-full text-center py-12">
            <Users className="w-12 h-12 text-slate-300 mx-auto mb-4" />
            <p className="text-slate-500">Aucun client trouve</p>
          </div>
        ) : (
          filteredClients.map((client) => (
            <Card key={client.id} className="hover:shadow-lg transition-shadow cursor-pointer group">
              <CardContent className="p-6">
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white font-semibold text-lg">
                      {client.fullname?.charAt(0) || '?'}
                    </div>
                    <div>
                      <h3 className="font-semibold text-slate-900 dark:text-white">{client.fullname}</h3>
                      <p className="text-sm text-slate-500">{client.email}</p>
                    </div>
                  </div>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="icon" className="opacity-0 group-hover:opacity-100">
                        <MoreHorizontal className="w-4 h-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem onClick={() => { setSelectedClient(client); setIsDetailOpen(true); }}>
                        <Eye className="w-4 h-4 mr-2" />Voir
                      </DropdownMenuItem>
                      <DropdownMenuItem><Edit className="w-4 h-4 mr-2" />Modifier</DropdownMenuItem>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem className="text-red-600"><Ban className="w-4 h-4 mr-2" />Desactiver</DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>
                <div className="mt-4 space-y-2">
                  <div className="flex items-center gap-2 text-sm text-slate-500">
                    <Phone className="w-4 h-4" />{client.phoneNumber || 'Non renseigne'}
                  </div>
                  <div className="flex items-center gap-2 text-sm text-slate-500">
                    <MapPin className="w-4 h-4" />{client.address || 'Non renseigne'}
                  </div>
                </div>
                <div className="mt-4 flex items-center justify-between">
                  <Badge variant={client.isActive ? 'default' : 'secondary'}>
                    {client.isActive ? 'Actif' : 'Inactif'}
                  </Badge>
                  <span className="text-xs text-slate-400">{new Date(client.createdAt).toLocaleDateString('fr-FR')}</span>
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
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white font-semibold">
                {selectedClient?.fullname?.charAt(0) || '?'}
              </div>
              <div>
                <h2 className="text-xl font-bold">{selectedClient?.fullname}</h2>
                <p className="text-sm text-slate-500 font-normal">{selectedClient?.email}</p>
              </div>
            </DialogTitle>
          </DialogHeader>
          {selectedClient && (
            <div className="grid grid-cols-2 gap-4 py-4">
              <div><Label className="text-slate-500">Telephone</Label><p className="font-medium">{selectedClient.phoneNumber || 'Non renseigne'}</p></div>
              <div><Label className="text-slate-500">Adresse</Label><p className="font-medium">{selectedClient.address || 'Non renseigne'}</p></div>
              <div><Label className="text-slate-500">Statut</Label><Badge variant={selectedClient.isActive ? 'default' : 'secondary'}>{selectedClient.isActive ? 'Actif' : 'Inactif'}</Badge></div>
              <div><Label className="text-slate-500">Verifie</Label><Badge variant={selectedClient.isOTPVerified ? 'default' : 'secondary'}>{selectedClient.isOTPVerified ? 'Oui' : 'Non'}</Badge></div>
              <div className="col-span-2"><Label className="text-slate-500">Inscription</Label><p className="font-medium">{new Date(selectedClient.createdAt).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' })}</p></div>
            </div>
          )}
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsDetailOpen(false)}>Fermer</Button>
            <Button className="bg-blue-600"><Edit className="w-4 h-4 mr-2" />Modifier</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
