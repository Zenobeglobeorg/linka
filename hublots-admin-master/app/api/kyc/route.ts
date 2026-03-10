// app/api/kyc/route.ts
import { NextRequest, NextResponse } from 'next/server'
import { getToken } from 'next-auth/jwt'
import { API_BASE_URL } from '@/utils/constants'

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url)
  const token = await getToken({ req: request })

  if (!token || !token.accessToken) {
    return NextResponse.json(
      { error: 'No access token found', data: [], kycs: [] },
      { status: 403 }
    )
  }

  try {
    console.log('Fetching KYC from API...')

    const response = await fetch(`${API_BASE_URL}/api/kyc?${searchParams}`, {
      headers: {
        Authorization: `Bearer ${String(token.accessToken)}`,
        'Content-Type': 'application/json',
      },
    })

    console.log('KYC API Response status:', response.status)

    if (!response.ok) {
      const errorText = await response.text()
      console.error('API Error:', response.status, errorText)
      return NextResponse.json({ data: [], kycs: [], message: `API error: ${response.status}` })
    }

    const responseData = await response.json()
    console.log('KYC API Response keys:', Object.keys(responseData))

    const kycs = responseData.data || responseData.kycs || []

    return NextResponse.json({
      data: kycs,
      kycs,
      metadata: responseData.metadata,
    })
  } catch (error) {
    console.error('Error fetching KYC:', error)
    return NextResponse.json({ data: [], kycs: [], message: 'Failed to fetch KYC data' })
  }
}
