import { Button } from '@/components/ui/button'
import { Checkbox } from '@/components/ui/checkbox'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { NewUser } from '@/types/user'
import React, { useState } from 'react'

interface NewUserModalProps {
  handleSubmit: (data: NewUser) => void
}

const NewUserModal: React.FC<NewUserModalProps> = ({ handleSubmit }) => {
  const [formData, setFormData] = useState<NewUser>({
    fullname: '',
    email: '',
    phoneNumber: '',
    date_of_birth: '',
    locale: 'fr',

    // roles
    admin: false,
    client: false,
    partner: false,
    provider: false,
    support: false,

    // Address
    address: '',
    quartier: '',
    ville: '',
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

  const handleCheckboxChange = (name: string, checked: boolean) => {
    setFormData({ ...formData, [name]: checked })
  }

  return (
    <>
      <div className='space-y-4'>
        <h2 className='text-2xl font-bold'>Création d&#39;un compte</h2>
        <p className='text-sm text-gray-500'>
          Toutes les informations entrées ci-dessous seront vérifié.
          Veuillez-vous rassurer de la véraciter de ceux.
        </p>

        <div className='grid gap-2'>
          <Label>Role(s)</Label>
          <div className='col-span-3 flex flex-wrap gap-2'>
            {['admin', 'client', 'provider', 'support', 'partner'].map(
              (role) => (
                <div key={role} className='flex'>
                  <Checkbox
                    id={`role-${role}`}
                    onCheckedChange={(checked) =>
                      handleCheckboxChange(role, checked as boolean)
                    }
                  />
                  <Label htmlFor={`role-${role}`} className='ml-2'>
                    {role.charAt(0).toUpperCase() + role.slice(1)}
                  </Label>
                </div>
              )
            )}
          </div>
        </div>

        <div>
          <Label htmlFor='nom'>Nom</Label>
          <Input
            id='fullname'
            name='fullname'
            value={formData.fullname || ''}
            onChange={handleInputChange}
          />
        </div>

        <div>
          <Label htmlFor='email'>Email</Label>
          <Input
            id='email'
            name='email'
            type='email'
            value={formData.email || ''}
            onChange={handleInputChange}
          />
        </div>

        <div className='flex space-x-4'>
          <div>
            <Label htmlFor='naissance'>Née le</Label>
            <Input
              id='date_of_birth'
              name='date_of_birth'
              type='date'
              value={formData.date_of_birth || ''}
              onChange={handleInputChange}
            />
          </div>
          <div>
            <Label htmlFor='gender'>Genre</Label>
            <Select
              onValueChange={(value) => handleSelectChange('gender', value)}
            >
              <SelectTrigger>
                <SelectValue placeholder='Sélectionnez' />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value='Male'>Masculin</SelectItem>
                <SelectItem value='Female'>Féminin</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className='flex space-x-4'>
          <div>
            <Label htmlFor='phoneNumber'>Téléphone</Label>
            <Input
              id='phoneNumber'
              name='phoneNumber'
              value={formData.phoneNumber || ''}
              onChange={handleInputChange}
            />
          </div>
          <div>
            {/* <Autocomplete
              handleSelect={(place) => {
                setFormData({ ...formData, address: place.va })
              }}
            /> */}
            <Label htmlFor='ville'>Ville</Label>
            <Input
              id='ville'
              name='ville'
              value={formData.ville || ''}
              onChange={handleInputChange}
            />
          </div>
          <div>
            <Label htmlFor='quartier'>Quartier</Label>
            <Input
              id='quartier'
              name='quartier'
              value={formData.quartier || ''}
              onChange={handleInputChange}
            />
          </div>
        </div>
      </div>
      <div className='mt-6 flex justify-end'>
        <Button onClick={() => handleSubmit(formData)}>Soumettre</Button>
      </div>
    </>
  )
}

export default NewUserModal
