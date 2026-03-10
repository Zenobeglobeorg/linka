import { API_BASE_URL } from '@/utils/constants'
import { getToken } from 'next-auth/jwt'
import { NextRequest, NextResponse } from 'next/server'

export async function GET(request: NextRequest) {
  const token = await getToken({ req: request })
  const { searchParams } = new URL(request.url)

  if (!token?.accessToken) {
    return NextResponse.json(
      { message: 'Unauthorized', users: [], data: [] },
      { status: 401 }
    )
  }

  try {
    console.log('Fetching users from API...')

    const apiRes = await fetch(`${API_BASE_URL}/api/users?${searchParams}`, {
      headers: {
        Authorization: `Bearer ${String(token.accessToken)}`,
        'Content-Type': 'application/json',
      },
    })

    console.log('Users API Response status:', apiRes.status)

    if (!apiRes.ok) {
      const errorText = await apiRes.text()
      console.error('API Error:', apiRes.status, errorText)
      return NextResponse.json({ users: [], data: [], message: `API error: ${apiRes.status}` })
    }

    const data = await apiRes.json()
    const users = data.data || data.users || []

    return NextResponse.json({
      users,
      data: users,
      metadata: data.metadata
    })
  } catch (error) {
    console.error('Error fetching users:', error)
    return NextResponse.json({ users: [], data: [], message: 'Failed to fetch users' })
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
    console.log('Creating user:', body.email)

    const apiRes = await fetch(`${API_BASE_URL}/api/users/new`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${String(token.accessToken)}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(body),
    })

    console.log('Create user API Response status:', apiRes.status)

    const data = await apiRes.json()

    if (!apiRes.ok) {
      console.error('API Error:', apiRes.status, data)
      return NextResponse.json(
        { message: data.message || 'Failed to create user' },
        { status: apiRes.status }
      )
    }

    return NextResponse.json(data, { status: 201 })
  } catch (error) {
    console.error('Error creating user:', error)
    return NextResponse.json(
      { message: 'Failed to create user' },
      { status: 500 }
    )
  }
}
