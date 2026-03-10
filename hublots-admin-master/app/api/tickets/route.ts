import { API_BASE_URL } from '@/utils/constants'
import { getToken } from 'next-auth/jwt'
import { NextRequest, NextResponse } from 'next/server'

export async function GET(request: NextRequest) {
  const token = await getToken({ req: request })
  const { searchParams } = new URL(request.url)

  if (!token?.accessToken) {
    return NextResponse.json(
      { message: 'Unauthorized' },
      { status: 401 }
    )
  }

  try {
    const apiRes = await fetch(`${API_BASE_URL}/api/tickets?${searchParams}`, {
      headers: {
        Authorization: `Bearer ${String(token.accessToken)}`,
        'Content-Type': 'application/json',
      },
    })

    if (!apiRes.ok) {
      return NextResponse.json({ tickets: [], total: 0 })
    }

    const data = await apiRes.json()
    return NextResponse.json(data)
  } catch (error) {
    console.error('Error fetching tickets:', error)
    return NextResponse.json({ tickets: [], total: 0 })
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
    
    const apiRes = await fetch(`${API_BASE_URL}/api/tickets`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${String(token.accessToken)}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(body),
    })

    const data = await apiRes.json()

    if (!apiRes.ok) {
      throw new Error(data.message || 'Failed to create ticket')
    }

    return NextResponse.json(data, { status: 201 })
  } catch (error) {
    console.error('Error creating ticket:', error)
    return NextResponse.json(
      { message: 'Failed to create ticket' },
      { status: 500 }
    )
  }
}
