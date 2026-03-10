import { API_BASE_URL } from '@/utils/constants'
import { getToken } from 'next-auth/jwt'
import { NextRequest, NextResponse } from 'next/server'

export async function GET(request: NextRequest) {
  const token = await getToken({ req: request })

  if (!token?.accessToken) {
    return NextResponse.json(
      { message: 'Unauthorized', data: [], plans: [] },
      { status: 401 }
    )
  }

  try {
    console.log('Fetching subscription plans from API...')
    
    const apiRes = await fetch(`${API_BASE_URL}/api/subscriptions/plans`, {
      headers: {
        Authorization: `Bearer ${String(token.accessToken)}`,
        'Content-Type': 'application/json',
      },
    })

    console.log('Plans API Response status:', apiRes.status)

    if (!apiRes.ok) {
      const errorText = await apiRes.text()
      console.error('API Error:', apiRes.status, errorText)
      return NextResponse.json({ data: [], plans: [], message: `API error: ${apiRes.status}` })
    }

    const responseData = await apiRes.json()
    console.log('Plans API Response keys:', Object.keys(responseData))
    
    const plans = responseData.data || responseData.plans || []
    
    return NextResponse.json({
      data: plans,
      plans,
      metadata: responseData.metadata
    })
  } catch (error) {
    console.error('Error fetching subscription plans:', error)
    return NextResponse.json({ data: [], plans: [], message: 'Failed to fetch plans' })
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
    
    const apiRes = await fetch(`${API_BASE_URL}/api/subscriptions/plans/new`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${String(token.accessToken)}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(body),
    })

    const data = await apiRes.json()

    if (!apiRes.ok) {
      throw new Error(data.message || 'Failed to create plan')
    }

    return NextResponse.json(data, { status: 201 })
  } catch (error) {
    console.error('Error creating plan:', error)
    return NextResponse.json(
      { message: 'Failed to create plan' },
      { status: 500 }
    )
  }
}
