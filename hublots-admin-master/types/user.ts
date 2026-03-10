export type KycStatus = 'not_submitted' | 'submitted' | 'validated' | 'rejected'

export interface User {
  id: string
  fullname: string
  email: string
  phoneNumber: string
  locale: string
  address: string
  roles: string[]
  kycStatus: KycStatus
  isOnline: boolean
  isActive: boolean
  profileRef: string
  isOTPVerified: boolean
  updatedAt: string
  createdAt: string
  deletedAt?: string
}

// Extend the User interface for use with NextAuth
export interface NextAuthUser extends User {
  accessToken: string
  refreshToken: string
}

export interface NewUser {
  fullname: string
  email: string
  gender?: 'Male' | 'Female' // Assuming "masculin" and "feminin" are the only possible values
  phoneNumber: string
  date_of_birth: string // ISO date string format
  locale?: 'fr' | 'en-US'

  // roles
  admin: boolean
  client: boolean
  partner: boolean
  provider: boolean
  support: boolean

  // Address
  address: string
  quartier: string
  ville: string
}

export interface UserKyc {
  id: string
  imageRefs: string[]
  status: KycStatus
  user: string
  label: string
  createdAt: string
}
