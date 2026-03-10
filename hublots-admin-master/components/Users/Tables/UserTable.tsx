import TableActionMenu from '@/components/common/TableActionMenu'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { User } from '@/types/user'
import { useRouter } from 'next/router'
import React, { useState } from 'react'

interface UserTableProps {
  users: User[]
  onEdit: (user: User) => void
  onDelete: (id: string) => void
  onView: (user: User) => void
}

const UserTable: React.FC<UserTableProps> = ({
  users,
  onEdit,
  onDelete,
  onView,
}) => {
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead className='w-[50px]'></TableHead>
          <TableHead>Name / Email</TableHead>
          <TableHead>Phone</TableHead>
          <TableHead>Address</TableHead>
          <TableHead>Roles</TableHead>
          <TableHead>KYC Status</TableHead>
          <TableHead>Status</TableHead>
          <TableHead className='text-right'>Actions</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {users.map((user) => (
          <TableRow key={user.id}>
            <TableCell>
              <Avatar>
                <AvatarImage src={user.profileRef} alt={user.fullname} />
                <AvatarFallback>{user.fullname.charAt(0)}</AvatarFallback>
              </Avatar>
            </TableCell>
            <TableCell>
              <div>
                {user.fullname}{' '}
                {user.roles.includes('provider') && (
                  <Badge variant='filled'>Free tier</Badge>
                )}
              </div>
              <div className='text-sm text-gray-500'>{user.email}</div>
            </TableCell>
            <TableCell>{user.phoneNumber}</TableCell>
            <TableCell>{user.address}</TableCell>
            <TableCell>
              {user.roles.map((role, index) => (
                <Badge key={index} variant='outline' className='mr-1'>
                  {role}
                </Badge>
              ))}
            </TableCell>
            <TableCell>
              <Badge
                variant={
                  user.kycStatus === 'validated'
                    ? 'success'
                    : user.kycStatus === 'rejected'
                    ? 'destructive'
                    : 'secondary'
                }
              >
                {user.kycStatus}
              </Badge>
            </TableCell>
            <TableCell>
              <Badge variant={user.isActive ? 'success' : 'destructive'}>
                {user.isActive ? 'Active' : 'Inactive'}
              </Badge>
            </TableCell>
            <TableCell className='text-left'>
              <TableActionMenu
                onEdit={() => onEdit(user)}
                onDelete={() => onDelete(user.id)}
                onView={() => onView(user)}
              />
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  )
}

export default UserTable
