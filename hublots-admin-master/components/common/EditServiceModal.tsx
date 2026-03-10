import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Service, ServiceCategory } from '@/types/Service'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { motion } from 'framer-motion'
import React, { useEffect, useState } from 'react'
import { Textarea } from '../ui/textarea'
import Image from 'next/image'
import { SERVICE_CATEGORY_LABELS } from '@/utils/constants'

interface EditProviderModalProps {
  service: Service | null
  onEdit: (provider: Service) => void
  onClose: () => void
}
const EditServiceModal: React.FC<EditProviderModalProps> = ({
  service,
  onEdit,
  onClose,
}) => {
  const [editingProvider, setEditingProvider] = useState<Service | null>(
    service
  )

  const handleSave = () => {
    if (editingProvider) {
      onEdit(editingProvider)
    }
    onClose()
  }

  useEffect(() => {
    if (service) {
      setEditingProvider(service)
    }
  }, [service])

  if (!editingProvider) return null

  return (
    <Dialog open={!!service} onOpenChange={onClose}>
      <DialogContent className='sm:max-w-[425px]'>
        <DialogHeader>
          <DialogTitle>Edit Service</DialogTitle>
          <DialogDescription>
            Make changes to the service here. Click save when you&#39;re done.
          </DialogDescription>
        </DialogHeader>
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className='grid gap-4 py-4'
        >
          <div className='space-y-4'>
            <h2 className='text-2xl font-bold'>
              Profil d&#39;un compte prestataire
            </h2>
            <p className='text-sm text-gray-500'>
              Toutes les informations entrées ci-dessous seront vérifié.
              Veuillez-vous rassurer de la véraciter de ceux.
            </p>

            <div className='flex items-center gap-4'>
              <Label htmlFor='role'>Category:</Label>
              <Select
                onValueChange={(value: ServiceCategory) =>
                  setEditingProvider((provider) =>
                    provider
                      ? { ...provider, category: value as ServiceCategory }
                      : null
                  )
                }
              >
                <SelectTrigger>
                  <SelectValue placeholder='Choisir une catégorie' />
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

            <div>
              <Label htmlFor='name'>Nom du service</Label>
              <Input
                id='name'
                name='name'
                value={editingProvider.name || ''}
                onChange={(e) =>
                  setEditingProvider((provider) =>
                    provider ? { ...provider, name: e.target.value } : null
                  )
                }
              />
            </div>

            <div>
              <Label htmlFor='description'>Description</Label>
              <Textarea
                id='description'
                name='description'
                value={editingProvider.description || ''}
                onChange={(e) =>
                  setEditingProvider((provider) =>
                    provider
                      ? { ...provider, description: e.target.value }
                      : null
                  )
                }
                rows={4}
              />
            </div>

            <div>
              <div>
                <Label>Ajouter des images du service</Label>
              </div>
              <div className='flex space-x-2 h-12'>
                <Button
                  variant='outline'
                  className='w-12 h-12'
                  onClick={() =>
                    document.getElementById(`imageUpload-1`)?.click()
                  }
                >
                  +
                  <input
                    aria-label='image'
                    id={`imageUpload-1`}
                    type='files'
                    className='hidden'
                    onChange={(e) =>
                      setEditingProvider((provider) =>
                        provider ? { ...provider, files: e.target.value } : null
                      )
                    }
                    accept='image/*'
                  />
                </Button>
                <Image
                  src={editingProvider.mainImageRef}
                  alt='Preview'
                  className='preview-image'
                  width={100}
                  height={100}
                />
              </div>
            </div>
          </div>
        </motion.div>
        <DialogFooter>
          <Button type='submit' onClick={handleSave}>
            Save changes
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}

export default EditServiceModal
