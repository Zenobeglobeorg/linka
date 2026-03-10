import { API_BASE_URL } from '@/utils/constants'
import { getToken } from 'next-auth/jwt'
import { NextRequest, NextResponse } from 'next/server'

export async function GET(request: NextRequest) {
  const token = await getToken({ req: request })
  const { searchParams } = new URL(request.url)

  if (!token?.accessToken) {
    return NextResponse.json(
      { message: 'Unauthorized', data: [], payments: [] },
      { status: 401 }
    )
  }

  try {
    console.log('Fetching payments from API...')

    const apiRes = await fetch(`${API_BASE_URL}/api/payments?${searchParams}`, {
      headers: {
        Authorization: `Bearer ${String(token.accessToken)}`,
        'Content-Type': 'application/json',
      },
    })

    console.log('Payments API Response status:', apiRes.status)

    if (!apiRes.ok) {
      const errorText = await apiRes.text()
      console.error('API Error:', apiRes.status, errorText)
      return NextResponse.json({ data: [], payments: [], message: `API error: ${apiRes.status}` })
    }

    const responseData = await apiRes.json()
    console.log('Payments API Response keys:', Object.keys(responseData))

    const payments = responseData.data || responseData.payments || []

    return NextResponse.json({
      data: payments,
      payments,
      metadata: responseData.metadata,
    })
  } catch (error) {
    console.error('Error fetching payments:', error)
    return NextResponse.json({ data: [], payments: [], message: 'Failed to fetch payments' })
  }
}
