// app/api/services/[id]/offers/route.ts
import { NextRequest, NextResponse } from 'next/server'
import { Offer } from '@/types/Offer'
import { ApiResponse } from '@/types/ApiResponse'
import { getToken } from 'next-auth/jwt'
import { API_BASE_URL } from '@/utils/constants'

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  const serviceId = params.id
  const token = await getToken({ req: request })

  if (!serviceId) {
    return NextResponse.json(
      { error: 'Service ID is required' },
      { status: 400 }
    )
  }

  if (!token || !token.accessToken) {
    return NextResponse.json({ message: 'Unauthorized' }, { status: 401 })
  }

  try {
    const response = await fetch(
      `${API_BASE_URL}/api/services/${serviceId}/offers`,
      {
        headers: {
          Authorization: `Bearer ${token.accessToken}`,
        },
      }
    )

    if (!response.ok) {
      throw new Error('Failed to fetch offers for the service')
    }

    const data: ApiResponse<Offer> = await response.json()
    return NextResponse.json(data)
  } catch (error) {
    console.error('Error fetching offers for the service:', error)
    return NextResponse.json(
      { error: 'Internal Server Error' },
      { status: 500 }
    )
  }
}
