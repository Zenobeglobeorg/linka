import { API_BASE_URL } from '@/utils/constants'
import { getToken } from 'next-auth/jwt'
import { NextRequest, NextResponse } from 'next/server'

export async function GET(request: NextRequest) {
  const token = await getToken({ req: request })

  if (!token?.accessToken) {
    return NextResponse.json(
      { message: 'Unauthorized', data: [], subscriptions: [] },
      { status: 401 }
    )
  }

  try {
    console.log('Fetching subscriptions from API...')
    
    const apiRes = await fetch(`${API_BASE_URL}/api/subscriptions`, {
      headers: {
        Authorization: `Bearer ${String(token.accessToken)}`,
        'Content-Type': 'application/json',
      },
    })

    console.log('Subscriptions API Response status:', apiRes.status)

    if (!apiRes.ok) {
      const errorText = await apiRes.text()
      console.error('API Error:', apiRes.status, errorText)
      return NextResponse.json({ data: [], subscriptions: [], message: `API error: ${apiRes.status}` })
    }

    const responseData = await apiRes.json()
    console.log('Subscriptions API Response keys:', Object.keys(responseData))
    
    const subscriptions = responseData.data || responseData.subscriptions || []
    
    return NextResponse.json({
      data: subscriptions,
      subscriptions,
      metadata: responseData.metadata
    })
  } catch (error) {
    console.error('Error fetching subscriptions:', error)
    return NextResponse.json({ data: [], subscriptions: [], message: 'Failed to fetch subscriptions' })
  }
}

export async function POST(request: NextRequest) {
  const token = await getToken({ req: request })

  if (!token?.accessToken) {
    return NextResponse.json(
      { message: 'Unauthorized' },
      { status: 401 }
    )
  }

  try {
    const body = await request.json()
    
    const apiRes = await fetch(`${API_BASE_URL}/api/subscriptions`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${String(token.accessToken)}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(body),
    })

    const data = await apiRes.json()

    if (!apiRes.ok) {
      throw new Error(data.message || 'Failed to create subscription')
    }

    return NextResponse.json(data, { status: 201 })
  } catch (error) {
    console.error('Error creating subscription:', error)
    return NextResponse.json(
      { message: 'Failed to create subscription' },
      { status: 500 }
    )
  }
}
