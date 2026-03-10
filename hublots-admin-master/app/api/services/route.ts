// app/api/services/route.ts
import { NextRequest, NextResponse } from 'next/server'
import { getToken } from 'next-auth/jwt'
import { API_BASE_URL } from '@/utils/constants'

export async function GET(request: NextRequest) {
  const token = await getToken({ req: request })
  const { searchParams } = new URL(request.url)

  if (!token?.accessToken) {
    return NextResponse.json(
      { message: 'Unauthorized', services: [], data: [] },
      { status: 401 }
    )
  }

  try {
    console.log('Fetching services from API...')
    
    const response = await fetch(
      `${API_BASE_URL}/api/services?${searchParams}`,
      {
        headers: {
          Authorization: `Bearer ${token.accessToken}`,
          'Content-Type': 'application/json',
        },
      }
    )

    console.log('Services API Response status:', response.status)

    if (!response.ok) {
      const errorText = await response.text()
      console.error('API Error:', response.status, errorText)
      return NextResponse.json({ services: [], data: [], message: `API error: ${response.status}` })
    }

    const responseData = await response.json()
    const services = responseData.data || responseData.services || []
    
    return NextResponse.json({
      services,
      data: services,
      metadata: responseData.metadata
    })
  } catch (error) {
    console.error('Error fetching services:', error)
    return NextResponse.json({
      services: [],
      data: [],
      message: 'Failed to fetch services',
    })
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
    console.log('Creating service:', body.name)

    // Validation
    if (!body.name || !body.category) {
      return NextResponse.json(
        { message: 'Name and category are required' },
        { status: 400 }
      )
    }

    const apiRes = await fetch(`${API_BASE_URL}/api/services/new`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token.accessToken}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(body),
    })

    console.log('Create service API Response status:', apiRes.status)

    const data = await apiRes.json()

    if (!apiRes.ok) {
      console.error('API Error:', apiRes.status, data)
      return NextResponse.json(
        { message: data.message || 'Failed to create service' },
        { status: apiRes.status }
      )
    }

    return NextResponse.json(data, { status: 201 })
  } catch (error) {
    console.error('Error creating service:', error)
    return NextResponse.json(
      { message: 'Failed to create service' },
      { status: 500 }
    )
  }
}
