'use client'

import NewUserModal from '@/components/Users/NewUserModal'
import UserTable from '@/components/Users/Tables/UserTable'
import EditUserModal from '@/components/common/EditUserModal'
import ModalWrapper from '@/components/common/ModalWrapper'
import Pagination from '@/components/common/Pagination'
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
import { NewUser, User } from '@/types/user'
import { motion } from 'framer-motion'
import { useSession } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import { useMemo, useState } from 'react'
import toast from 'react-hot-toast'

export default function UserList() {
  const { push } = useRouter()
  const { status } = useSession()
  const [selectedRole, setSelectedRole] = useState<string>('all')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [editingUser, setEditingUser] = useState<User | null>(null)
  const [searchTerm, setSearchTerm] = useState('')
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false)
  const [currentPage, setCurrentPage] = useState(1)
  const itemsPerPage = 10

  const [users, refetchUsers] = useUsers({ selectedRole, setError, setLoading })
  const handleEdit = async (user: User) => {
    try {
      const response = await fetch(`/api/users/${user.id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(user),
      })

      if (!response.ok) {
        throw new Error('Failed to update user')
      }

      await refetchUsers()
      setEditingUser(null)
    } catch (error) {
      setError('Failed to update user. Please try again.')
    }
  }

  const handleDelete = async (id: string) => {
    if (window.confirm('Are you sure you want to delete this user?')) {
      try {
        const response = await fetch(`/api/users/${id}`, {
          method: 'DELETE',
        })

        if (!response.ok) {
          throw new Error('Failed to delete user')
        }

        await refetchUsers()
      } catch (error) {
        setError('Failed to delete user. Please try again.')
      }
    }
  }

  const handleCreate = async (formData: NewUser) => {
    const roles = [
      { client: formData.client },
      { patner: formData.partner },
      { prestataire: formData.provider },
      { admin: formData.admin },
      { support: formData.support },
    ].reduce<string[]>(
      (roles, _) => [
        ...roles,
        ...(_.admin
          ? ['admin']
          : _.support
          ? ['support']
          : _.prestataire
          ? ['provider']
          : _.patner
          ? ['partner']
          : _.client
          ? ['client']
          : []),
      ],
      []
    )

    const newUser = {
      fullname: formData.fullname,
      email: formData.email,
      phoneNumber: `+237${formData.phoneNumber}`,
      locale: formData.locale,
      gender: formData.gender,
      date_of_birth: new Date(formData.date_of_birth).toISOString(),
      // address: formData.address,
      address: `${formData.ville}, ${formData.quartier}`,
      roles: roles,
    }
    try {
      const resp = await fetch('/api/users/new', {
        method: 'POST',
        body: JSON.stringify(newUser),
      })
      await resp.json()
      setIsCreateModalOpen(false)
    } catch (error: any) {
      toast.error(error.message)
    }
  }

  const filteredUsers = useMemo(() => {
    return users.filter(
      (user) =>
        user.fullname.toLowerCase().includes(searchTerm.toLowerCase()) ||
        user.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
        user.phoneNumber.includes(searchTerm)
    )
  }, [users, searchTerm])

  const paginatedUsers = useMemo(() => {
    const startIndex = (currentPage - 1) * itemsPerPage
    return filteredUsers.slice(startIndex, startIndex + itemsPerPage)
  }, [filteredUsers, currentPage])

  const totalPages = Math.ceil(filteredUsers.length / itemsPerPage)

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

      <div className='flex justify-between mb-4'>
        <h1 className='text-2xl font-bold'>Users</h1>
        <div>
          <Button onClick={() => setIsCreateModalOpen(true)}>
            Create User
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
          <Label htmlFor='role'>Role(s):</Label>
          <Select onValueChange={(value) => setSelectedRole(value)}>
            <SelectTrigger>
              <SelectValue placeholder='Sélectionnez' />
            </SelectTrigger>
            <SelectContent>
              {['all', 'client', 'admin', 'support', 'partner', 'provider'].map(
                (role, i) => (
                  <SelectItem key={i} value={role}>
                    {role.charAt(0).toUpperCase() + role.slice(1)}
                  </SelectItem>
                )
              )}
            </SelectContent>
          </Select>
        </div>
      </div>

      <UserTable
        users={paginatedUsers}
        onEdit={setEditingUser}
        onDelete={handleDelete}
        onView={(user) => push(`/users/${user.id}/profile`)}
      />

      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={setCurrentPage}
      />

      <EditUserModal
        user={editingUser}
        onEdit={handleEdit}
        onClose={() => setEditingUser(null)}
      />

      <ModalWrapper
        isOpen={isCreateModalOpen}
        onClose={() => {
          setIsCreateModalOpen(false)
          refetchUsers()
        }}
        component={<NewUserModal handleSubmit={handleCreate} />}
      />
    </motion.div>
  )
}
