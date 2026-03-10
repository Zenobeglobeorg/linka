import { API_BASE_URL } from '@/utils/constants'
import { getToken } from 'next-auth/jwt'
import { NextRequest, NextResponse } from 'next/server'

export async function GET(request: NextRequest) {
  const token = await getToken({ req: request })
  const { searchParams } = new URL(request.url)
  const query = searchParams.get('q')

  if (!query) {
    return NextResponse.json({ places: [] })
  }

  if (!token || !token.accessToken) {
    return NextResponse.json({ message: 'Unauthorized' }, { status: 401 })
  }

  try {
    const response = await fetch(
      `${API_BASE_URL}/api/places/search?keywords=${encodeURIComponent(query)}`,
      {
        headers: {
          Authorization: `Bearer ${token.accessToken}`,
        },
      }
    )
    const { data: places } = await response.json()
    return NextResponse.json({ places })
  } catch (error) {
    console.error('Erreur lors de la récupération des adresses:', error)
    return NextResponse.json(
      { error: 'Erreur lors de la récupération des adresses' },
      { status: 500 }
    )
  }
}
