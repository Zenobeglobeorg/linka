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
import { Service } from '@/types/Service'
import { SERVICE_CATEGORY_LABELS } from '@/utils/constants'
import { formatDate } from 'date-fns'
import React from 'react'

interface ServiceTableProps {
  services: Service[]
  onEdit: (service: Service) => void
  onDelete: (id: string) => void
}

const ServiceTable: React.FC<ServiceTableProps> = ({
  services,
  onEdit,
  onDelete,
}) => {
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead className='w-[50px]'></TableHead>
          <TableHead>Name</TableHead>
          <TableHead>description</TableHead>
          <TableHead>Category</TableHead>
          <TableHead>Address</TableHead>
          <TableHead>Provider</TableHead>
          <TableHead>Created on</TableHead>
          <TableHead className='text-right'>Actions</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {services.map((provider) => (
          <TableRow key={provider.id}>
            <TableCell>
              <Avatar>
                <AvatarImage src={provider.mainImageRef} alt={provider.name} />
                <AvatarFallback>{provider.name.charAt(0)}</AvatarFallback>
              </Avatar>
            </TableCell>
            <TableCell>
              <div>
                {provider.name}
                {!provider.isSponsored && (
                  <Badge variant='success'>Sponsored</Badge>
                )}
              </div>
            </TableCell>
            <TableCell>{provider.description}</TableCell>
            <TableCell>{SERVICE_CATEGORY_LABELS[provider.category]}</TableCell>
            <TableCell>{provider.place?.value}</TableCell>
            <TableCell>{provider.provider}</TableCell>
            <TableCell>
              {formatDate(new Date(provider.createdAt), 'MMMM dd, yyyy')}
            </TableCell>

            <TableCell className='text-right'>
              <TableActionMenu
                onEdit={() => onEdit(provider)}
                onDelete={() => onDelete(provider.id)}
                onView={() => alert('Not implemented yet!')}
              />
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  )
}

export default ServiceTable
