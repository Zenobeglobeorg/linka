import React, { useState } from 'react'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Button } from '@/components/ui/button'
import { NewService, ServiceCategory } from '@/types/Service'
import Image from 'next/image'
import toast from 'react-hot-toast'
import { useUsers } from '@/hooks/users'
import { Badge } from '../ui/badge'
import { SERVICE_CATEGORY_LABELS } from '@/utils/constants'
import { Trash2Icon } from 'lucide-react'

interface NewServiceFormDataModalProps {
  handleSubmit: (data: NewService) => void
}

const NewServiceModal: React.FC<NewServiceFormDataModalProps> = ({
  handleSubmit,
}) => {
  const [error, setError] = useState('')
  const [isLoadingProviders, setIsLoadingProviders] = useState(false)
  const [providers] = useUsers({
    selectedRole: 'provider',
    setError,
    setLoading: setIsLoadingProviders,
  })

  const [formData, setFormData] = useState<NewService>({
    category: '',
    description: '',
    files: [],
    place: {
      latitude: 0,
      longitude: 0,
      value: '',
    },
    name: '',
    provider: '',
  })

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target
    setFormData({ ...formData, [name]: value })
  }

  const handleSelectChange = (name: string, value: string) => {
    setFormData({ ...formData, [name]: value })
  }

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    // Logique pour gérer l'upload d'image
    const filelist = e.target.files
    if (!filelist) return
    const filesArray: File[] = []
    for (let i = 0; i < filelist?.length; i++) {
      filesArray.push(filelist[i])
    }
    setFormData({
      ...formData,
      files: [...(formData.files ?? []), ...filesArray],
    })
  }

  return (
    <div className='space-y-4'>
      <h2 className='text-2xl font-bold'>Profil d&#39;un compte prestataire</h2>
      <p className='text-sm text-gray-500'>
        Toutes les informations entrées ci-dessous seront vérifié. Veuillez-vous
        rassurer de la véraciter de ceux.
      </p>

      <div>
        <Label htmlFor='provider'>Role:</Label>
        <Select
          onValueChange={(value) => handleSelectChange('provider', value)}
        >
          <SelectTrigger>
            <SelectValue placeholder='Sélectionnez' />
          </SelectTrigger>
          <SelectContent>
            {providers.map((provider, index) => (
              <SelectItem key={index} value={provider.id}>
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

      <div>
        <Label htmlFor='category'>Choisir une catégorie</Label>
        <Select
          onValueChange={(value) => handleSelectChange('category', value)}
        >
          <SelectTrigger>
            <SelectValue placeholder='Choisir une catégorie' />
          </SelectTrigger>
          <SelectContent>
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
          value={formData.name || ''}
          onChange={handleInputChange}
        />
      </div>

      <div>
        <Label htmlFor='name'>Zone de prestation</Label>
        <Input
          id='name'
          name='name'
          value={formData.place.value || ''}
          onChange={(e) =>
            setFormData((formData) => ({
              ...formData,
              place: { ...formData.place, value: e.target.value },
            }))
          }
        />
      </div>

      <div>
        <Label htmlFor='description'>Description</Label>
        <Textarea
          id='description'
          name='description'
          value={formData.description || ''}
          onChange={handleInputChange}
          rows={4}
        />
      </div>

      <div>
        <div>
          <Label>Ajouter des images du service</Label>
        </div>
        <div className='flex space-x-2 h-fit'>
          <Button
            variant='outline'
            className='w-12 h-12'
            onClick={() => document.getElementById(`imageUpload-1`)?.click()}
          >
            +
            <input
              aria-label='image'
              id={`imageUpload-1`}
              type='file'
              className='hidden'
              onChange={handleImageUpload}
              accept='image/*'
            />
          </Button>
          {(formData.files ?? []).map((file, index) => (
            <div key={index} className='relative group h-12'>
              <Trash2Icon
                onClick={() =>
                  setFormData({
                    ...formData,
                    files: formData.files.filter((_) => _ != file),
                  })
                }
                className='absolute right-0 bg-red-800 text-white rounded py-1 z-10 '
              />
              <Image
                src={URL.createObjectURL(file)}
                alt='Preview'
                className='preview-image'
                height={100}
                width={100}
              />
            </div>
          ))}
        </div>
      </div>

      <div className='flex justify-end'>
        <Button onClick={() => handleSubmit(formData)}>Soumettre</Button>
      </div>
    </div>
  )
}

export default NewServiceModal
