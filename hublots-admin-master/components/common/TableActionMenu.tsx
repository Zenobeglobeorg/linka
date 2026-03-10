import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover'
import { EllipsisVertical } from 'lucide-react'

interface TableActionMenuProps {
  onEdit: () => void
  onDelete: () => void
  onView: () => void
}
function TableActionMenu({ onDelete, onEdit, onView }: TableActionMenuProps) {
  return (
    <Popover>
      <PopoverTrigger className='flex justify-self-end' asChild>
        <EllipsisVertical />
      </PopoverTrigger>
      <PopoverContent className='w-24'>
        <div className='grid gap-4'>
          <div onClick={onView} className='space-y-2 cursor-pointer'>
            View
          </div>
          <div onClick={onEdit} className='space-y-2 cursor-pointer'>
            Edit
          </div>
          <div
            onClick={onDelete}
            className='space-y-2 cursor-pointer text-red-500'
          >
            Delete
          </div>
        </div>
      </PopoverContent>
    </Popover>
  )
}

export default TableActionMenu
