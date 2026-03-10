import { Place } from './place'

export interface Service {
  id: string
  name: string
  description: string
  category: ServiceCategory
  provider: string
  isSponsored: boolean
  createdAt: string
  updatedAt: string
  mainImageRef: string
  imageRefs: string[]
  place: Place
  offerCount?: number
}

export enum ServiceCategory {
  SCHOOL_SUPPORT = 'school_support',
  RENOVATION = 'renovation',
  DELIVERY = 'develivery',
  RELOCATION = 'relocation',
  CLEANING = 'cleaning',
  HEALTH = 'health',
  SALON_SPA = 'salon_spa',
  TECHNICIANS = 'technician',
  RESTAURANTION = 'restauration',
  IT = 'information_technologies',
}

export interface NewService {
  place: Place
  name: string
  category: string
  description: string
  files: File[]
  provider: string
}

export interface NewOffer {
  offerCharacteristics: string
  offerDescription: string
  offerName: string
  price: string // If the price should be numeric, consider using `number` instead
  executionTime: string
}
