import { LucideProps } from 'lucide-react'
import { ForwardRefExoticComponent, RefAttributes } from 'react'

export type Menu = {
  id: number
  title: string
  path: string
  newTab?: boolean
  icon: LucideIcon
  submenu?: Menu[]
}

export type LucideIcon = ForwardRefExoticComponent<
  Omit<LucideProps, 'ref'> & RefAttributes<SVGSVGElement>
>
