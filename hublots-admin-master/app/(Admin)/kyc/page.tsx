'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import Image from 'next/image'
import { 
  Shield, Search, Filter, Download, Eye, CheckCircle, XCircle, 
  Clock, FileText, User, Calendar, RefreshCcw, AlertTriangle
} from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Switch } from '@/components/ui/switch'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { toast } from 'sonner'
import { format } from 'date-fns'
import { fr } from 'date-fns/locale'

interface KycData {
  id: string
  label: string
  status: 'submitted' | 'validated' | 'rejected'
  imageRefs: string[]
  createdAt: string
  user?: { fullname: string; email: string }
}

export default function KycPage() {
  const [kycList, setKycList] = useState<KycData[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const [selectedKyc, setSelectedKyc] = useState<KycData | null>(null)
  const [isDocModalOpen, setIsDocModalOpen] = useState(false)

  useEffect(() => {
    fetchKycData()
  }, [])

  const fetchKycData = async () => {
    setIsLoading(true)
    try {
      const res = await fetch('/api/kyc')
      const data = await res.json()
      setKycList(data.data || data.kycs || [])
    } catch (error) {
      toast.error('Erreur lors du chargement des KYC')
    } finally {
      setIsLoading(false)
    }
  }

  const handleStatusChange = async (kycId: string, validated: boolean) => {
    try {
      await fetch(`/api/kyc/${kycId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: validated ? 'validated' : 'rejected' }),
      })
      toast.success(validated ? 'KYC valide avec succes' : 'KYC rejete')
      fetchKycData()
    } catch (error) {
      toast.error('Erreur lors de la mise a jour')
    }
  }

  const filteredKyc = kycList.filter(kyc => {
    const matchesSearch = kyc.label?.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = statusFilter === 'all' || kyc.status === statusFilter
    return matchesSearch && matchesStatus
  })

  const stats = {
    total: kycList.length,
    pending: kycList.filter(k => k.status === 'submitted').length,
    validated: kycList.filter(k => k.status === 'validated').length,
    rejected: kycList.filter(k => k.status === 'rejected').length,
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'validated': return <Badge className="bg-emerald-100 text-emerald-700"><CheckCircle className="w-3 h-3 mr-1" />Valide</Badge>
      case 'rejected': return <Badge className="bg-red-100 text-red-700"><XCircle className="w-3 h-3 mr-1" />Rejete</Badge>
      default: return <Badge className="bg-amber-100 text-amber-700"><Clock className="w-3 h-3 mr-1" />En attente</Badge>
    }
  }

  return (
    <motion.div 
      initial={{ opacity: 0 }} 
      animate={{ opacity: 1 }}
      className="min-h-screen bg-slate-50 dark:bg-slate-950 p-6"
    >
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Shield className="w-6 h-6 text-indigo-600" />
            Verification KYC
          </h1>
          <p className="text-slate-500">Validez les documents d identite des providers</p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline" size="sm" onClick={fetchKycData}>
            <RefreshCcw className="w-4 h-4 mr-2" />Actualiser
          </Button>
          <Button variant="outline" size="sm">
            <Download className="w-4 h-4 mr-2" />Exporter
          </Button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <Card>
          <CardContent className="p-4 flex items-center gap-4">
            <div className="p-3 rounded-xl bg-indigo-100"><FileText className="w-6 h-6 text-indigo-600" /></div>
            <div><p className="text-sm text-slate-500">Total demandes</p><p className="text-2xl font-bold">{stats.total}</p></div>
          </CardContent>
        </Card>
        <Card className="border-l-4 border-l-amber-500">
          <CardContent className="p-4 flex items-center gap-4">
            <div className="p-3 rounded-xl bg-amber-100"><Clock className="w-6 h-6 text-amber-600" /></div>
            <div><p className="text-sm text-slate-500">En attente</p><p className="text-2xl font-bold text-amber-600">{stats.pending}</p></div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 flex items-center gap-4">
            <div className="p-3 rounded-xl bg-emerald-100"><CheckCircle className="w-6 h-6 text-emerald-600" /></div>
            <div><p className="text-sm text-slate-500">Valides</p><p className="text-2xl font-bold text-emerald-600">{stats.validated}</p></div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 flex items-center gap-4">
            <div className="p-3 rounded-xl bg-red-100"><XCircle className="w-6 h-6 text-red-600" /></div>
            <div><p className="text-sm text-slate-500">Rejetes</p><p className="text-2xl font-bold text-red-600">{stats.rejected}</p></div>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <Card className="mb-6">
        <CardContent className="p-4 flex gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <Input placeholder="Rechercher..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} className="pl-10" />
          </div>
          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="w-[180px]"><Filter className="w-4 h-4 mr-2" /><SelectValue placeholder="Statut" /></SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Tous les statuts</SelectItem>
              <SelectItem value="submitted">En attente</SelectItem>
              <SelectItem value="validated">Valides</SelectItem>
              <SelectItem value="rejected">Rejetes</SelectItem>
            </SelectContent>
          </Select>
        </CardContent>
      </Card>

      {/* KYC Table */}
      <Card>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow className="bg-slate-50">
                <TableHead>Utilisateur</TableHead>
                <TableHead>Date de soumission</TableHead>
                <TableHead>Statut</TableHead>
                <TableHead>Documents</TableHead>
                <TableHead className="text-center">Validation</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {isLoading ? (
                [...Array(5)].map((_, i) => (
                  <TableRow key={i}>
                    <TableCell colSpan={5}><div className="h-12 bg-slate-100 rounded animate-pulse" /></TableCell>
                  </TableRow>
                ))
              ) : filteredKyc.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={5} className="text-center py-12">
                    <Shield className="w-12 h-12 text-slate-300 mx-auto mb-4" />
                    <p className="text-slate-500">Aucune demande KYC trouvee</p>
                  </TableCell>
                </TableRow>
              ) : (
                filteredKyc.map((kyc) => (
                  <TableRow key={kyc.id} className="hover:bg-slate-50">
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-indigo-100 flex items-center justify-center">
                          <User className="w-5 h-5 text-indigo-600" />
                        </div>
                        <div>
                          <p className="font-medium">{kyc.label || kyc.user?.fullname || 'Utilisateur'}</p>
                          <p className="text-sm text-slate-500">{kyc.user?.email || ''}</p>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2 text-slate-500">
                        <Calendar className="w-4 h-4" />
                        {format(new Date(kyc.createdAt), 'dd MMMM yyyy', { locale: fr })}
                      </div>
                    </TableCell>
                    <TableCell>{getStatusBadge(kyc.status)}</TableCell>
                    <TableCell>
                      <Button 
                        variant="outline" 
                        size="sm"
                        onClick={() => { setSelectedKyc(kyc); setIsDocModalOpen(true); }}
                      >
                        <Eye className="w-4 h-4 mr-2" />
                        Voir ({kyc.imageRefs?.length || 0})
                      </Button>
                    </TableCell>
                    <TableCell className="text-center">
                      <div className="flex items-center justify-center gap-2">
                        <Button 
                          size="sm" 
                          variant="outline"
                          className="text-red-600 hover:bg-red-50"
                          onClick={() => handleStatusChange(kyc.id, false)}
                          disabled={kyc.status === 'rejected'}
                        >
                          <XCircle className="w-4 h-4" />
                        </Button>
                        <Button 
                          size="sm" 
                          className="bg-emerald-600 hover:bg-emerald-700"
                          onClick={() => handleStatusChange(kyc.id, true)}
                          disabled={kyc.status === 'validated'}
                        >
                          <CheckCircle className="w-4 h-4" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Document Viewer Dialog */}
      <Dialog open={isDocModalOpen} onOpenChange={setIsDocModalOpen}>
        <DialogContent className="max-w-4xl">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <FileText className="w-5 h-5" />
              Documents KYC - {selectedKyc?.label}
            </DialogTitle>
          </DialogHeader>
          <div className="grid grid-cols-2 gap-4 py-4">
            {selectedKyc?.imageRefs?.length ? (
              selectedKyc.imageRefs.map((ref, index) => (
                <div key={index} className="relative aspect-video rounded-lg overflow-hidden bg-slate-100 border">
                  <Image
                    src={ref}
                    alt={`Document ${index + 1}`}
                    fill
                    className="object-contain"
                  />
                </div>
              ))
            ) : (
              <div className="col-span-2 text-center py-12">
                <AlertTriangle className="w-12 h-12 text-amber-500 mx-auto mb-4" />
                <p className="text-slate-500">Aucun document disponible</p>
              </div>
            )}
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsDocModalOpen(false)}>Fermer</Button>
            {selectedKyc?.status === 'submitted' && (
              <>
                <Button variant="outline" className="text-red-600" onClick={() => { handleStatusChange(selectedKyc.id, false); setIsDocModalOpen(false); }}>
                  <XCircle className="w-4 h-4 mr-2" />Rejeter
                </Button>
                <Button className="bg-emerald-600" onClick={() => { handleStatusChange(selectedKyc.id, true); setIsDocModalOpen(false); }}>
                  <CheckCircle className="w-4 h-4 mr-2" />Valider
                </Button>
              </>
            )}
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </motion.div>
  )
}
