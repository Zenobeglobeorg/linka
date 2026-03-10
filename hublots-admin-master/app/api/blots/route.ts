import { API_BASE_URL } from '@/utils/constants'
import { getToken } from 'next-auth/jwt'
import { NextRequest, NextResponse } from 'next/server'

export async function GET(request: NextRequest) {
  const token = await getToken({ req: request })
  const { searchParams } = new URL(request.url)

  if (!token?.accessToken) {
    return NextResponse.json(
      { message: 'Unauthorized', data: [], blots: [] },
      { status: 401 }
    )
  }

  try {
    console.log('Fetching blots from API...')
    
    const apiRes = await fetch(`${API_BASE_URL}/api/blots?${searchParams}`, {
      headers: {
        Authorization: `Bearer ${String(token.accessToken)}`,
        'Content-Type': 'application/json',
      },
    })

    console.log('Blots API Response status:', apiRes.status)

    if (!apiRes.ok) {
      const errorText = await apiRes.text()
      console.error('API Error:', apiRes.status, errorText)
      return NextResponse.json({ data: [], blots: [], message: `API error: ${apiRes.status}` })
    }

    const responseData = await apiRes.json()
    console.log('Blots API Response keys:', Object.keys(responseData))
    
    const blots = responseData.data || responseData.blots || []
    
    return NextResponse.json({
      data: blots,
      blots,
      metadata: responseData.metadata
    })
  } catch (error) {
    console.error('Error fetching blots:', error)
    return NextResponse.json({ data: [], blots: [], message: 'Failed to fetch blots' })
  }
}
