'use client'

import { useState, useEffect, useMemo } from 'react'
import { motion } from 'framer-motion'
import { 
  ShoppingBag, Plus, Search, Filter, Download, MoreHorizontal, 
  Eye, Edit, Trash2, Star, MapPin, Clock, Tag, RefreshCcw,
  ChevronLeft, ChevronRight, Grid, List, Image as ImageIcon, X, Save, Loader2
} from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from '@/components/ui/dropdown-menu'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter, DialogDescription } from '@/components/ui/dialog'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { toast } from 'sonner'
import { SERVICE_CATEGORY_LABELS } from '@/utils/constants'
import { ServiceCategory } from '@/types/Service'
import Image from 'next/image'

interface Service {
  id?: string
  _id?: string
  name: string
  description: string
  category: ServiceCategory
  price: number
  duration: number
  rating?: number
  imageRefs?: string[]
  provider?: { id: string; fullname: string; email: string }
  location?: { address: string }
  isActive?: boolean
  createdAt?: string
}

const emptyService: Partial<Service> = {
  name: '',
  description: '',
  category: ServiceCategory.CLEANING,
  price: 0,
  duration: 60,
}

export default function ServicesPage() {
  const [services, setServices] = useState<Service[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [isSaving, setIsSaving] = useState(false)
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [viewMode, setViewMode] = useState<'grid' | 'table'>('grid')
  const [currentPage, setCurrentPage] = useState(1)
  const [selectedService, setSelectedService] = useState<Service | null>(null)
  const [isDetailOpen, setIsDetailOpen] = useState(false)
  const [isFormOpen, setIsFormOpen] = useState(false)
  const [formData, setFormData] = useState<Partial<Service>>(emptyService)
  const [isEditing, setIsEditing] = useState(false)
  const itemsPerPage = 12

  useEffect(() => {
    fetchServices()
  }, [])

  const fetchServices = async () => {
    setIsLoading(true)
    try {
      const res = await fetch('/api/services')
      const data = await res.json()
      setServices(data.data || data.services || [])
    } catch (error) {
      toast.error('Erreur lors du chargement des services')
    } finally {
      setIsLoading(false)
    }
  }

  const getServiceId = (service: Service) => service.id || service._id || ''

  const filteredServices = useMemo(() => {
    return services.filter(service => {
      const matchesSearch = 
        service.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        service.description?.toLowerCase().includes(searchTerm.toLowerCase())
      const matchesCategory = selectedCategory === 'all' || service.category === selectedCategory
      return matchesSearch && matchesCategory
    })
  }, [services, searchTerm, selectedCategory])

  const paginatedServices = useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage
    return filteredServices.slice(start, start + itemsPerPage)
  }, [filteredServices, currentPage])

  const totalPages = Math.ceil(filteredServices.length / itemsPerPage)

  const uniqueCategories = useMemo(() => {
    const cats = services.map(s => s.category)
    return Array.from(new Set(cats))
  }, [services])

  const stats = {
    total: services.length,
    active: services.filter(s => s.isActive !== false).length,
    categories: uniqueCategories.length,
    avgRating: services.length > 0 ? (services.reduce((acc, s) => acc + (s.rating || 0), 0) / services.length).toFixed(1) : '0',
  }

  const getCategoryColor = (category: ServiceCategory) => {
    const colors: Record<string, string> = {
      [ServiceCategory.CLEANING]: 'bg-blue-100 text-blue-700',
      [ServiceCategory.RENOVATION]: 'bg-orange-100 text-orange-700',
      [ServiceCategory.DELIVERY]: 'bg-green-100 text-green-700',
      [ServiceCategory.HEALTH]: 'bg-red-100 text-red-700',
      [ServiceCategory.TECHNICIANS]: 'bg-purple-100 text-purple-700',
      [ServiceCategory.SALON_SPA]: 'bg-pink-100 text-pink-700',
      [ServiceCategory.RESTAURANTION]: 'bg-amber-100 text-amber-700',
      [ServiceCategory.IT]: 'bg-indigo-100 text-indigo-700',
    }
    return colors[category] || 'bg-slate-100 text-slate-700'
  }

  const handleOpenCreate = () => {
    setFormData(emptyService)
    setIsEditing(false)
    setIsFormOpen(true)
  }

  const handleOpenEdit = (service: Service) => {
    setFormData({
      name: service.name,
      description: service.description,
      category: service.category,
      price: service.price,
      duration: service.duration,
    })
    setSelectedService(service)
    setIsEditing(true)
    setIsFormOpen(true)
  }

  const handleSave = async () => {
    if (!formData.name || !formData.category) {
      toast.error('Nom et categorie sont requis')
      return
    }

    setIsSaving(true)
    try {
      const url = isEditing ? `/api/services/${getServiceId(selectedService!)}` : '/api/services'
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

      toast.success(isEditing ? 'Service modifie' : 'Service cree')
      setIsFormOpen(false)
      fetchServices()
    } catch (error: any) {
      console.error('Error:', error)
      toast.error(error.message || 'Erreur lors de la sauvegarde')
    } finally {
      setIsSaving(false)
    }
  }

  const handleDelete = async (serviceId: string) => {
    if (!confirm('Supprimer ce service ?')) return
    try {
      const res = await fetch(`/api/services/${serviceId}`, { method: 'DELETE' })
      if (!res.ok) {
        const data = await res.json()
        throw new Error(data.message || 'Erreur')
      }
      toast.success('Service supprime')
      fetchServices()
    } catch (error: any) {
      console.error('Error:', error)
      toast.error(error.message || 'Erreur lors de la suppression')
    }
  }

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="min-h-screen bg-slate-50 dark:bg-slate-950 p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <ShoppingBag className="w-6 h-6 text-orange-600" />Gestion des Services
          </h1>
          <p className="text-slate-500">Gerez tous les services de la plateforme</p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline" size="sm" onClick={fetchServices} disabled={isLoading}>
            <RefreshCcw className={`w-4 h-4 mr-2 ${isLoading ? 'animate-spin' : ''}`} />Actualiser
          </Button>
          <Button variant="outline" size="sm"><Download className="w-4 h-4 mr-2" />Exporter</Button>
          <Button size="sm" className="bg-orange-600" onClick={handleOpenCreate}><Plus className="w-4 h-4 mr-2" />Nouveau Service</Button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <Card><CardContent className="p-4 flex items-center gap-4"><div className="p-3 rounded-xl bg-orange-100"><ShoppingBag className="w-6 h-6 text-orange-600" /></div><div><p className="text-sm text-slate-500">Total Services</p><p className="text-2xl font-bold">{isLoading ? '...' : stats.total}</p></div></CardContent></Card>
        <Card><CardContent className="p-4 flex items-center gap-4"><div className="p-3 rounded-xl bg-emerald-100"><ShoppingBag className="w-6 h-6 text-emerald-600" /></div><div><p className="text-sm text-slate-500">Actifs</p><p className="text-2xl font-bold">{isLoading ? '...' : stats.active}</p></div></CardContent></Card>
        <Card><CardContent className="p-4 flex items-center gap-4"><div className="p-3 rounded-xl bg-purple-100"><Tag className="w-6 h-6 text-purple-600" /></div><div><p className="text-sm text-slate-500">Categories</p><p className="text-2xl font-bold">{isLoading ? '...' : stats.categories}</p></div></CardContent></Card>
        <Card><CardContent className="p-4 flex items-center gap-4"><div className="p-3 rounded-xl bg-amber-100"><Star className="w-6 h-6 text-amber-600" /></div><div><p className="text-sm text-slate-500">Note moyenne</p><p className="text-2xl font-bold">{isLoading ? '...' : stats.avgRating}</p></div></CardContent></Card>
      </div>

      {/* Filters */}
      <Card className="mb-6">
        <CardContent className="p-4 flex flex-wrap gap-4 items-center justify-between">
          <div className="flex flex-wrap gap-4 flex-1">
            <div className="relative flex-1 min-w-[200px] max-w-md">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <Input placeholder="Rechercher un service..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} className="pl-10" />
            </div>
            <Select value={selectedCategory} onValueChange={setSelectedCategory}>
              <SelectTrigger className="w-[200px]"><Filter className="w-4 h-4 mr-2" /><SelectValue placeholder="Categorie" /></SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Toutes les categories</SelectItem>
                {Object.values(ServiceCategory).map((cat) => (
                  <SelectItem key={cat} value={cat}>{SERVICE_CATEGORY_LABELS[cat]}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="flex gap-2">
            <Button variant={viewMode === 'grid' ? 'default' : 'outline'} size="icon" onClick={() => setViewMode('grid')}><Grid className="w-4 h-4" /></Button>
            <Button variant={viewMode === 'table' ? 'default' : 'outline'} size="icon" onClick={() => setViewMode('table')}><List className="w-4 h-4" /></Button>
          </div>
        </CardContent>
      </Card>

      {/* Services Grid/Table */}
      {viewMode === 'grid' ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {isLoading ? (
            [...Array(8)].map((_, i) => (<Card key={i} className="animate-pulse"><div className="h-40 bg-slate-200 rounded-t-lg" /><CardContent className="p-4"><div className="h-20 bg-slate-100 rounded" /></CardContent></Card>))
          ) : paginatedServices.length === 0 ? (
            <div className="col-span-full text-center py-12"><ShoppingBag className="w-12 h-12 text-slate-300 mx-auto mb-4" /><p className="text-slate-500">Aucun service trouve</p></div>
          ) : (
            paginatedServices.map((service) => (
              <Card key={getServiceId(service)} className="group hover:shadow-lg transition-all overflow-hidden">
                <div className="relative h-40 bg-gradient-to-br from-orange-100 to-amber-50">
                  {service.imageRefs?.[0] ? (<Image src={service.imageRefs[0]} alt={service.name} fill className="object-cover" />) : (<div className="w-full h-full flex items-center justify-center"><ImageIcon className="w-12 h-12 text-slate-300" /></div>)}
                  <Badge className={`absolute top-2 left-2 ${getCategoryColor(service.category)}`}>{SERVICE_CATEGORY_LABELS[service.category] || service.category}</Badge>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild><Button variant="ghost" size="icon" className="absolute top-2 right-2 bg-white/80 opacity-0 group-hover:opacity-100"><MoreHorizontal className="w-4 h-4" /></Button></DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem onClick={() => { setSelectedService(service); setIsDetailOpen(true); }}><Eye className="w-4 h-4 mr-2" />Voir</DropdownMenuItem>
                      <DropdownMenuItem onClick={() => handleOpenEdit(service)}><Edit className="w-4 h-4 mr-2" />Modifier</DropdownMenuItem>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem className="text-red-600" onClick={() => handleDelete(getServiceId(service))}><Trash2 className="w-4 h-4 mr-2" />Supprimer</DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>
                <CardContent className="p-4">
                  <h3 className="font-semibold text-lg mb-1 truncate">{service.name}</h3>
                  <p className="text-sm text-slate-500 line-clamp-2 mb-3">{service.description}</p>
                  <div className="flex items-center justify-between text-sm">
                    <span className="font-bold text-orange-600">{service.price?.toLocaleString() || 0} FCFA</span>
                    <div className="flex items-center gap-1 text-amber-500"><Star className="w-4 h-4 fill-current" /><span>{service.rating?.toFixed(1) || '0.0'}</span></div>
                  </div>
                  <div className="flex items-center gap-2 mt-2 text-xs text-slate-400">
                    <Clock className="w-3 h-3" />{service.duration || 60} min
                    {service.location?.address && (<><MapPin className="w-3 h-3 ml-2" /><span className="truncate">{service.location.address}</span></>)}
                  </div>
                </CardContent>
              </Card>
            ))
          )}
        </div>
      ) : (
        <Card>
          <CardContent className="p-0">
            <Table>
              <TableHeader>
                <TableRow className="bg-slate-50">
                  <TableHead>Service</TableHead>
                  <TableHead>Categorie</TableHead>
                  <TableHead>Prix</TableHead>
                  <TableHead>Note</TableHead>
                  <TableHead>Provider</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {isLoading ? (
                  <TableRow><TableCell colSpan={6} className="text-center py-12"><Loader2 className="w-8 h-8 animate-spin mx-auto text-orange-600" /></TableCell></TableRow>
                ) : paginatedServices.length === 0 ? (
                  <TableRow><TableCell colSpan={6} className="text-center py-12"><ShoppingBag className="w-12 h-12 text-slate-300 mx-auto mb-4" /><p className="text-slate-500">Aucun service trouve</p></TableCell></TableRow>
                ) : (
                  paginatedServices.map((service) => (
                    <TableRow key={getServiceId(service)}>
                      <TableCell>
                        <div className="flex items-center gap-3">
                          <div className="w-12 h-12 rounded-lg bg-slate-100 flex items-center justify-center overflow-hidden relative">
                            {service.imageRefs?.[0] ? (<Image src={service.imageRefs[0]} alt="" fill className="object-cover" />) : (<ImageIcon className="w-6 h-6 text-slate-400" />)}
                          </div>
                          <div><p className="font-medium">{service.name}</p><p className="text-sm text-slate-500 truncate max-w-[200px]">{service.description}</p></div>
                        </div>
                      </TableCell>
                      <TableCell><Badge className={getCategoryColor(service.category)}>{SERVICE_CATEGORY_LABELS[service.category]}</Badge></TableCell>
                      <TableCell className="font-semibold">{service.price?.toLocaleString()} FCFA</TableCell>
                      <TableCell><div className="flex items-center gap-1"><Star className="w-4 h-4 text-amber-500 fill-current" />{service.rating?.toFixed(1) || '0.0'}</div></TableCell>
                      <TableCell>{service.provider?.fullname || 'N/A'}</TableCell>
                      <TableCell className="text-right">
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild><Button variant="ghost" size="icon"><MoreHorizontal className="w-4 h-4" /></Button></DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuItem onClick={() => { setSelectedService(service); setIsDetailOpen(true); }}><Eye className="w-4 h-4 mr-2" />Voir</DropdownMenuItem>
                            <DropdownMenuItem onClick={() => handleOpenEdit(service)}><Edit className="w-4 h-4 mr-2" />Modifier</DropdownMenuItem>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem className="text-red-600" onClick={() => handleDelete(getServiceId(service))}><Trash2 className="w-4 h-4 mr-2" />Supprimer</DropdownMenuItem>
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
      )}

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex items-center justify-between mt-4">
          <p className="text-sm text-slate-500">{filteredServices.length} service(s)</p>
          <div className="flex gap-2">
            <Button variant="outline" size="sm" disabled={currentPage === 1} onClick={() => setCurrentPage(p => p - 1)}><ChevronLeft className="w-4 h-4" /></Button>
            <span className="flex items-center px-3 text-sm">{currentPage} / {totalPages}</span>
            <Button variant="outline" size="sm" disabled={currentPage === totalPages} onClick={() => setCurrentPage(p => p + 1)}><ChevronRight className="w-4 h-4" /></Button>
          </div>
        </div>
      )}

      {/* Service Detail Dialog */}
      <Dialog open={isDetailOpen} onOpenChange={setIsDetailOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader><DialogTitle>{selectedService?.name}</DialogTitle></DialogHeader>
          {selectedService && (
            <div className="space-y-4">
              <div className="h-48 bg-slate-100 rounded-lg overflow-hidden relative">
                {selectedService.imageRefs?.[0] ? (<Image src={selectedService.imageRefs[0]} alt="" fill className="object-cover" />) : (<div className="w-full h-full flex items-center justify-center"><ImageIcon className="w-16 h-16 text-slate-300" /></div>)}
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div><p className="text-sm text-slate-500">Categorie</p><Badge className={getCategoryColor(selectedService.category)}>{SERVICE_CATEGORY_LABELS[selectedService.category]}</Badge></div>
                <div><p className="text-sm text-slate-500">Prix</p><p className="text-xl font-bold text-orange-600">{selectedService.price?.toLocaleString()} FCFA</p></div>
                <div><p className="text-sm text-slate-500">Duree</p><p className="font-medium">{selectedService.duration} minutes</p></div>
                <div><p className="text-sm text-slate-500">Note</p><div className="flex items-center gap-1"><Star className="w-5 h-5 text-amber-500 fill-current" /><span className="font-medium">{selectedService.rating?.toFixed(1) || '0.0'}</span></div></div>
              </div>
              <div><p className="text-sm text-slate-500 mb-1">Description</p><p>{selectedService.description}</p></div>
              {selectedService.provider && <div><p className="text-sm text-slate-500 mb-1">Provider</p><p className="font-medium">{selectedService.provider.fullname} - {selectedService.provider.email}</p></div>}
            </div>
          )}
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsDetailOpen(false)}>Fermer</Button>
            <Button className="bg-orange-600" onClick={() => { setIsDetailOpen(false); handleOpenEdit(selectedService!); }}><Edit className="w-4 h-4 mr-2" />Modifier</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Create/Edit Dialog */}
      <Dialog open={isFormOpen} onOpenChange={setIsFormOpen}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle>{isEditing ? 'Modifier le service' : 'Nouveau service'}</DialogTitle>
            <DialogDescription>{isEditing ? 'Modifiez les informations du service' : 'Remplissez les informations du nouveau service'}</DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="name">Nom du service *</Label>
              <Input id="name" value={formData.name || ''} onChange={(e) => setFormData({ ...formData, name: e.target.value })} placeholder="Ex: Nettoyage maison" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="description">Description</Label>
              <Textarea id="description" value={formData.description || ''} onChange={(e) => setFormData({ ...formData, description: e.target.value })} placeholder="Description du service..." rows={3} />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="category">Categorie *</Label>
                <Select value={formData.category} onValueChange={(value) => setFormData({ ...formData, category: value as ServiceCategory })}>
                  <SelectTrigger><SelectValue placeholder="Categorie" /></SelectTrigger>
                  <SelectContent>
                    {Object.values(ServiceCategory).map((cat) => (
                      <SelectItem key={cat} value={cat}>{SERVICE_CATEGORY_LABELS[cat]}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="price">Prix (FCFA)</Label>
                <Input id="price" type="number" value={formData.price || 0} onChange={(e) => setFormData({ ...formData, price: Number(e.target.value) })} />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="duration">Duree (minutes)</Label>
              <Input id="duration" type="number" value={formData.duration || 60} onChange={(e) => setFormData({ ...formData, duration: Number(e.target.value) })} />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsFormOpen(false)} disabled={isSaving}><X className="w-4 h-4 mr-2" />Annuler</Button>
            <Button className="bg-orange-600" onClick={handleSave} disabled={isSaving}>
              {isSaving ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : <Save className="w-4 h-4 mr-2" />}
              {isEditing ? 'Modifier' : 'Creer'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </motion.div>
  )
}
