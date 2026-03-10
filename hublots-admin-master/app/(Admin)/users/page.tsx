'use client'

import { useState, useEffect, useMemo } from 'react'
import { useRouter } from 'next/navigation'
import { motion } from 'framer-motion'
import { Users, UserPlus, Search, Filter, Download, MoreHorizontal, Eye, Edit, Trash2, Mail, Phone, Shield, CheckCircle, XCircle, RefreshCcw, ChevronLeft, ChevronRight, Loader2, X, Save } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Label } from '@/components/ui/label'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from '@/components/ui/dropdown-menu'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter, DialogDescription } from '@/components/ui/dialog'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Checkbox } from '@/components/ui/checkbox'
import { toast } from 'sonner'

interface User {
  id?: string
  _id?: string
  fullname: string
  email: string
  phoneNumber?: string
  address?: string
  roles?: string[]
  isActive?: boolean
  isOTPVerified?: boolean
  createdAt: string
}

const emptyUser: Partial<User> = {
  fullname: '',
  email: '',
  phoneNumber: '',
  address: '',
  roles: ['client'],
}

export default function UsersPage() {
  const router = useRouter()
  const [users, setUsers] = useState<User[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [isSaving, setIsSaving] = useState(false)
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedRole, setSelectedRole] = useState('all')
  const [currentPage, setCurrentPage] = useState(1)
  const [selectedUser, setSelectedUser] = useState<User | null>(null)
  const [isDetailOpen, setIsDetailOpen] = useState(false)
  const [isFormOpen, setIsFormOpen] = useState(false)
  const [formData, setFormData] = useState<Partial<User>>(emptyUser)
  const [isEditing, setIsEditing] = useState(false)
  const itemsPerPage = 10

  useEffect(() => {
    fetchUsers()
  }, [])

  const fetchUsers = async () => {
    setIsLoading(true)
    try {
      const res = await fetch('/api/users')
      const data = await res.json()
      const usersList = data.users || data.data || []
      setUsers(usersList)
    } catch (error) {
      console.error('Error:', error)
      toast.error('Erreur lors du chargement des utilisateurs')
    } finally {
      setIsLoading(false)
    }
  }

  const getUserId = (user: User) => user.id || user._id || ''

  const filteredUsers = useMemo(() => {
    return users.filter(user => {
      const matchesSearch = user.fullname?.toLowerCase().includes(searchTerm.toLowerCase()) || user.email?.toLowerCase().includes(searchTerm.toLowerCase())
      const matchesRole = selectedRole === 'all' || user.roles?.includes(selectedRole)
      return matchesSearch && matchesRole
    })
  }, [users, searchTerm, selectedRole])

  const paginatedUsers = useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage
    return filteredUsers.slice(start, start + itemsPerPage)
  }, [filteredUsers, currentPage])

  const totalPages = Math.ceil(filteredUsers.length / itemsPerPage)

  const stats = useMemo(() => ({
    total: users.length,
    clients: users.filter(u => !u.roles?.includes('provider') && !u.roles?.includes('admin')).length,
    providers: users.filter(u => u.roles?.includes('provider')).length,
    admins: users.filter(u => u.roles?.includes('admin')).length,
  }), [users])

  const getRoleBadge = (roles?: string[]) => {
    if (!roles || roles.length === 0) return <Badge className="bg-slate-100 text-slate-700">Client</Badge>
    if (roles.includes('admin')) return <Badge className="bg-red-100 text-red-700">Admin</Badge>
    if (roles.includes('provider')) return <Badge className="bg-purple-100 text-purple-700">Provider</Badge>
    if (roles.includes('support')) return <Badge className="bg-blue-100 text-blue-700">Support</Badge>
    return <Badge className="bg-slate-100 text-slate-700">Client</Badge>
  }

  const handleOpenCreate = () => {
    setFormData(emptyUser)
    setIsEditing(false)
    setIsFormOpen(true)
  }

  const handleOpenEdit = (user: User) => {
    setFormData({
      fullname: user.fullname,
      email: user.email,
      phoneNumber: user.phoneNumber || '',
      address: user.address || '',
      roles: user.roles || ['client'],
    })
    setSelectedUser(user)
    setIsEditing(true)
    setIsFormOpen(true)
  }

  const handleSave = async () => {
    if (!formData.fullname || !formData.email) {
      toast.error('Nom et email sont requis')
      return
    }

    setIsSaving(true)
    try {
      const url = isEditing ? `/api/users/${getUserId(selectedUser!)}` : '/api/users/new'
      const method = isEditing ? 'PUT' : 'POST'
      
      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      })

      const data = await res.json()

      if (!res.ok) {
        throw new Error(data.message || 'Erreur lors de la sauvegarde')
      }

      toast.success(isEditing ? 'Utilisateur modifie' : 'Utilisateur cree')
      setIsFormOpen(false)
      fetchUsers()
    } catch (error: any) {
      console.error('Error:', error)
      toast.error(error.message || 'Erreur lors de la sauvegarde')
    } finally {
      setIsSaving(false)
    }
  }

  const handleDelete = async (userId: string) => {
    if (!confirm('Supprimer cet utilisateur ?')) return
    try {
      const res = await fetch(`/api/users/${userId}`, { method: 'DELETE' })
      if (!res.ok) {
        const data = await res.json()
        throw new Error(data.message || 'Erreur')
      }
      toast.success('Utilisateur supprime')
      fetchUsers()
    } catch (error: any) {
      console.error('Error:', error)
      toast.error(error.message || 'Erreur lors de la suppression')
    }
  }

  const handleRoleChange = (role: string, checked: boolean) => {
    const currentRoles = formData.roles || []
    if (checked) {
      setFormData({ ...formData, roles: [...currentRoles, role] })
    } else {
      setFormData({ ...formData, roles: currentRoles.filter(r => r !== role) })
    }
  }

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="min-h-screen bg-slate-50 p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold flex items-center gap-2"><Users className="w-6 h-6 text-blue-600" />Gestion des Utilisateurs</h1>
          <p className="text-slate-500">Gerez tous les utilisateurs de la plateforme</p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline" size="sm" onClick={fetchUsers} disabled={isLoading}>
            <RefreshCcw className={`w-4 h-4 mr-2 ${isLoading ? 'animate-spin' : ''}`} />Actualiser
          </Button>
          <Button variant="outline" size="sm"><Download className="w-4 h-4 mr-2" />Exporter</Button>
          <Button size="sm" className="bg-blue-600" onClick={handleOpenCreate}><UserPlus className="w-4 h-4 mr-2" />Nouveau</Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <Card><CardContent className="p-4 flex items-center gap-4"><div className="p-3 rounded-xl bg-blue-100"><Users className="w-6 h-6 text-blue-600" /></div><div><p className="text-sm text-slate-500">Total</p><p className="text-2xl font-bold">{isLoading ? '...' : stats.total}</p></div></CardContent></Card>
        <Card><CardContent className="p-4 flex items-center gap-4"><div className="p-3 rounded-xl bg-slate-100"><Users className="w-6 h-6 text-slate-600" /></div><div><p className="text-sm text-slate-500">Clients</p><p className="text-2xl font-bold">{isLoading ? '...' : stats.clients}</p></div></CardContent></Card>
        <Card><CardContent className="p-4 flex items-center gap-4"><div className="p-3 rounded-xl bg-purple-100"><Shield className="w-6 h-6 text-purple-600" /></div><div><p className="text-sm text-slate-500">Providers</p><p className="text-2xl font-bold">{isLoading ? '...' : stats.providers}</p></div></CardContent></Card>
        <Card><CardContent className="p-4 flex items-center gap-4"><div className="p-3 rounded-xl bg-red-100"><Shield className="w-6 h-6 text-red-600" /></div><div><p className="text-sm text-slate-500">Admins</p><p className="text-2xl font-bold">{isLoading ? '...' : stats.admins}</p></div></CardContent></Card>
      </div>

      <Card className="mb-6">
        <CardContent className="p-4 flex flex-wrap gap-4">
          <div className="relative flex-1 min-w-[200px]">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <Input placeholder="Rechercher par nom ou email..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} className="pl-10" />
          </div>
          <Select value={selectedRole} onValueChange={setSelectedRole}>
            <SelectTrigger className="w-[150px]"><Filter className="w-4 h-4 mr-2" /><SelectValue placeholder="Role" /></SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Tous les roles</SelectItem>
              <SelectItem value="client">Clients</SelectItem>
              <SelectItem value="provider">Providers</SelectItem>
              <SelectItem value="admin">Admins</SelectItem>
            </SelectContent>
          </Select>
        </CardContent>
      </Card>

      <Card>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow className="bg-slate-50">
                <TableHead>Utilisateur</TableHead>
                <TableHead>Contact</TableHead>
                <TableHead>Role</TableHead>
                <TableHead>Statut</TableHead>
                <TableHead>Inscription</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {isLoading ? (
                <TableRow><TableCell colSpan={6} className="text-center py-12"><Loader2 className="w-8 h-8 animate-spin mx-auto text-blue-600" /><p className="text-slate-500 mt-2">Chargement...</p></TableCell></TableRow>
              ) : paginatedUsers.length === 0 ? (
                <TableRow><TableCell colSpan={6} className="text-center py-12"><Users className="w-12 h-12 text-slate-300 mx-auto mb-4" /><p className="text-slate-500">Aucun utilisateur trouve</p></TableCell></TableRow>
              ) : (
                paginatedUsers.map((user) => (
                  <TableRow key={getUserId(user)} className="hover:bg-slate-50">
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <Avatar className="w-10 h-10"><AvatarFallback className="bg-gradient-to-br from-blue-500 to-purple-600 text-white">{user.fullname?.charAt(0) || '?'}</AvatarFallback></Avatar>
                        <div><p className="font-medium">{user.fullname || 'Sans nom'}</p><p className="text-sm text-slate-500">{user.address || 'N/A'}</p></div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="space-y-1">
                        <p className="text-sm flex items-center gap-1"><Mail className="w-3 h-3" />{user.email}</p>
                        <p className="text-sm flex items-center gap-1 text-slate-500"><Phone className="w-3 h-3" />{user.phoneNumber || 'N/A'}</p>
                      </div>
                    </TableCell>
                    <TableCell>{getRoleBadge(user.roles)}</TableCell>
                    <TableCell>
                      {user.isActive !== false ? <Badge className="bg-emerald-100 text-emerald-700"><CheckCircle className="w-3 h-3 mr-1" />Actif</Badge> : <Badge className="bg-slate-100 text-slate-700"><XCircle className="w-3 h-3 mr-1" />Inactif</Badge>}
                    </TableCell>
                    <TableCell className="text-sm text-slate-500">{user.createdAt ? new Date(user.createdAt).toLocaleDateString('fr-FR') : 'N/A'}</TableCell>
                    <TableCell className="text-right">
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild><Button variant="ghost" size="icon"><MoreHorizontal className="w-4 h-4" /></Button></DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem onClick={() => { setSelectedUser(user); setIsDetailOpen(true); }}><Eye className="w-4 h-4 mr-2" />Voir</DropdownMenuItem>
                          <DropdownMenuItem onClick={() => handleOpenEdit(user)}><Edit className="w-4 h-4 mr-2" />Modifier</DropdownMenuItem>
                          <DropdownMenuSeparator />
                          <DropdownMenuItem className="text-red-600" onClick={() => handleDelete(getUserId(user))}><Trash2 className="w-4 h-4 mr-2" />Supprimer</DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {totalPages > 1 && (
        <div className="flex items-center justify-between mt-4">
          <p className="text-sm text-slate-500">{filteredUsers.length} utilisateur(s)</p>
          <div className="flex gap-2">
            <Button variant="outline" size="sm" disabled={currentPage === 1} onClick={() => setCurrentPage(p => p - 1)}><ChevronLeft className="w-4 h-4" /></Button>
            <span className="flex items-center px-3 text-sm">{currentPage} / {totalPages}</span>
            <Button variant="outline" size="sm" disabled={currentPage === totalPages} onClick={() => setCurrentPage(p => p + 1)}><ChevronRight className="w-4 h-4" /></Button>
          </div>
        </div>
      )}

      {/* Dialog Details */}
      <Dialog open={isDetailOpen} onOpenChange={setIsDetailOpen}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-3">
              <Avatar className="w-14 h-14"><AvatarFallback className="bg-gradient-to-br from-blue-500 to-purple-600 text-white text-xl">{selectedUser?.fullname?.charAt(0) || '?'}</AvatarFallback></Avatar>
              <div><h2 className="text-xl font-bold">{selectedUser?.fullname || 'Sans nom'}</h2><p className="text-sm text-slate-500 font-normal">{selectedUser?.email}</p></div>
            </DialogTitle>
          </DialogHeader>
          {selectedUser && (
            <div className="grid grid-cols-2 gap-4 py-4">
              <div><Label className="text-slate-500">Telephone</Label><p className="font-medium">{selectedUser.phoneNumber || 'N/A'}</p></div>
              <div><Label className="text-slate-500">Adresse</Label><p className="font-medium">{selectedUser.address || 'N/A'}</p></div>
              <div><Label className="text-slate-500">Roles</Label><div className="flex gap-1 mt-1">{selectedUser.roles?.map(r => <Badge key={r} variant="outline">{r}</Badge>) || <Badge variant="outline">client</Badge>}</div></div>
              <div><Label className="text-slate-500">Statut</Label><div className="mt-1">{selectedUser.isActive !== false ? <Badge className="bg-emerald-100 text-emerald-700">Actif</Badge> : <Badge variant="secondary">Inactif</Badge>}</div></div>
            </div>
          )}
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsDetailOpen(false)}>Fermer</Button>
            <Button className="bg-blue-600" onClick={() => { setIsDetailOpen(false); handleOpenEdit(selectedUser!); }}><Edit className="w-4 h-4 mr-2" />Modifier</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Dialog Create/Edit */}
      <Dialog open={isFormOpen} onOpenChange={setIsFormOpen}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle>{isEditing ? 'Modifier utilisateur' : 'Nouvel utilisateur'}</DialogTitle>
            <DialogDescription>{isEditing ? 'Modifiez les informations de l\'utilisateur' : 'Remplissez les informations du nouvel utilisateur'}</DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="fullname">Nom complet *</Label>
                <Input id="fullname" value={formData.fullname || ''} onChange={(e) => setFormData({ ...formData, fullname: e.target.value })} placeholder="Jean Dupont" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Email *</Label>
                <Input id="email" type="email" value={formData.email || ''} onChange={(e) => setFormData({ ...formData, email: e.target.value })} placeholder="jean@example.com" />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="phoneNumber">Telephone</Label>
                <Input id="phoneNumber" value={formData.phoneNumber || ''} onChange={(e) => setFormData({ ...formData, phoneNumber: e.target.value })} placeholder="+237 6XX XXX XXX" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="address">Adresse</Label>
                <Input id="address" value={formData.address || ''} onChange={(e) => setFormData({ ...formData, address: e.target.value })} placeholder="Douala, Cameroun" />
              </div>
            </div>
            <div className="space-y-2">
              <Label>Roles</Label>
              <div className="flex flex-wrap gap-4 mt-2">
                {['client', 'provider', 'admin', 'support'].map((role) => (
                  <div key={role} className="flex items-center space-x-2">
                    <Checkbox id={`role-${role}`} checked={formData.roles?.includes(role)} onCheckedChange={(checked) => handleRoleChange(role, checked as boolean)} />
                    <Label htmlFor={`role-${role}`} className="text-sm font-normal capitalize">{role}</Label>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsFormOpen(false)} disabled={isSaving}><X className="w-4 h-4 mr-2" />Annuler</Button>
            <Button className="bg-blue-600" onClick={handleSave} disabled={isSaving}>
              {isSaving ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : <Save className="w-4 h-4 mr-2" />}
              {isEditing ? 'Modifier' : 'Creer'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </motion.div>
  )
}
