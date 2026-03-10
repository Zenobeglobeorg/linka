'use client'

import NewServiceModal from '@/components/Services/NewServiceModal'
import ServiceTable from '@/components/Services/Tables/ServiceTable'
import EditServiceModal from '@/components/common/EditServiceModal'
import ModalWrapper from '@/components/common/ModalWrapper'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { useUsers } from '@/hooks/users'
import { ApiResponse } from '@/types/ApiResponse'
import { NewService, Service, ServiceCategory } from '@/types/Service'
import { SERVICE_CATEGORY_LABELS } from '@/utils/constants'
import { motion } from 'framer-motion'
import { useSession } from 'next-auth/react'
import { useCallback, useEffect, useMemo, useState } from 'react'
import toast from 'react-hot-toast'

export default function ServiceList() {
  const { status } = useSession()
  const [services, setServices] = useState<Service[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [editingService, setEditingService] = useState<Service | null>(null)
  const [searchTerm, setSearchTerm] = useState('')
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false)
  const [selectedCategory, setSelectedCategory] = useState<
    ServiceCategory | 'all'
  >('all')
  const [selectedProvider, setSelectedProvider] = useState('all')
  const [providers] = useUsers({
    selectedRole: 'provider',
    setError,
    setLoading,
  })

  const fetchServices = useCallback(async () => {
    if (status === 'authenticated') {
      try {
        const response = await fetch('/api/services')
        if (!response.ok) {
          throw new Error('Failed to fetch services')
        }

        let { data: services } = (await response.json()) as ApiResponse<Service>
        if (selectedCategory !== 'all') {
          services = services.filter((_) => _.category === selectedCategory)
        }

        if (selectedProvider !== 'all') {
          services = services.filter((_) => _.provider === selectedProvider)
        }

        setServices(services)
      } catch (err) {
        setError('Failed to load services. Please try again later.')
      } finally {
        setLoading(false)
      }
    }
  }, [status, selectedProvider, selectedCategory])

  useEffect(() => {
    if (status === 'authenticated') {
      fetchServices()
    }
  }, [status, fetchServices])

  const handleEdit = async (provider: Service) => {
    try {
      const response = await fetch(`/api/services/${provider.id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(provider),
      })

      if (!response.ok) {
        throw new Error('Failed to update service')
      }

      await fetchServices()
      setEditingService(null)
    } catch (error) {
      setError('Failed to update service. Please try again.')
    }
  }

  const handleDelete = async (id: string) => {
    if (window.confirm('Are you sure you want to delete this service?')) {
      try {
        const response = await fetch(`/api/services/${id}`, {
          method: 'DELETE',
        })

        if (!response.ok) {
          throw new Error('Failed to delete service')
        }

        await fetchServices()
      } catch (error) {
        toast.error('Failed to delete service. Please try again.')
      }
    }
  }
  const handleCreate = async (newService: NewService) => {
    try {
      const formData = new FormData()
      for (const [key, value] of Object.entries(newService)) {
        if (key === 'files') {
          for (const file of value) {
            formData.append(key, file)
          }
        } else if (key === 'place') {
          formData.append(key, JSON.stringify(value))
        } else formData.append(key, value as string)
      }

      await fetch('/api/services/new', {
        method: 'POST',
        body: formData,
      })
      setIsCreateModalOpen(false)
    } catch (error: any) {
      toast.error(error.message)
    }
  }

  const filteredServices = useMemo(() => {
    return services.filter(
      (service) =>
        service.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        service.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        service.category.includes(searchTerm)
    )
  }, [services, searchTerm])

  if (status === 'loading' || loading) return <div>Loading...</div>
  if (status === 'unauthenticated')
    return <div>Access denied. Please log in.</div>
  if (error) return <div>{error}</div>

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className='p-8'
    >
      <h1 className='text-3xl font-bold mb-6'>Gestion des Services</h1>

      {error && (
        <Alert variant='destructive' className='mb-6'>
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}

      <div className='flex justify-between mb-4'>
        <div>
          <Button onClick={() => setIsCreateModalOpen(true)}>
            Create Service
          </Button>
        </div>
      </div>

      <div className='mb-4 flex justify-between'>
        <Input
          type='text'
          placeholder='Search users...'
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className='max-w-sm'
        />
        <div className='flex items-center gap-4'>
          <Label htmlFor='role'>Category:</Label>
          <Select
            onValueChange={(value: ServiceCategory) =>
              setSelectedCategory(value)
            }
          >
            <SelectTrigger>
              <SelectValue placeholder='Sélectionnez' />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value='all'>All</SelectItem>
              {Object.values(ServiceCategory).map((category, key) => (
                <SelectItem key={key} value={category}>
                  {SERVICE_CATEGORY_LABELS[category]}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div className='flex items-center gap-4'>
          <Label htmlFor='role'>Provider:</Label>
          <Select onValueChange={(value) => setSelectedProvider(value)}>
            <SelectTrigger>
              <SelectValue placeholder='Sélectionnez' />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value='all'>All</SelectItem>
              {providers.map((provider, index) => (
                <SelectItem key={index} value={provider.fullname}>
                  <div>
                    {provider.fullname}{' '}
                    {provider.roles.includes('provider') && (
                      <Badge variant='filled'>Free tier</Badge>
                    )}
                  </div>
                  <div className='text-sm text-gray-500'>{provider.email}</div>
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      <ServiceTable
        services={filteredServices}
        onEdit={setEditingService}
        onDelete={handleDelete}
      />

      <EditServiceModal
        service={editingService}
        onEdit={handleEdit}
        onClose={() => setEditingService(null)}
      />

      <ModalWrapper
        isOpen={isCreateModalOpen}
        onClose={() => {
          setIsCreateModalOpen(false)
          fetchServices()
        }}
        component={<NewServiceModal handleSubmit={handleCreate} />}
      />
    </motion.div>
  )
}
