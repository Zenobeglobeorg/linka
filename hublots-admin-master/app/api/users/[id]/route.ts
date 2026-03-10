// app/api/users/[id]/route.ts

import { NextRequest, NextResponse } from 'next/server'
import { getToken } from 'next-auth/jwt'
import { API_BASE_URL } from '@/utils/constants'

type RouteParams = {
  params: {
    id: string
  }
}

export async function GET(
  request: NextRequest,
  { params }: RouteParams
) {
  const token = await getToken({ req: request })

  if (!token?.accessToken) {
    return NextResponse.json(
      { message: 'Unauthorized' },
      { status: 401 }
    )
  }

  try {
    console.log('Fetching user:', params.id)
    
    const apiRes = await fetch(`${API_BASE_URL}/api/users/${params.id}`, {
      headers: {
        Authorization: `Bearer ${String(token.accessToken)}`,
        'Content-Type': 'application/json',
      },
    })

    console.log('Get user API Response status:', apiRes.status)

    if (!apiRes.ok) {
      const errorText = await apiRes.text()
      console.error('API Error:', apiRes.status, errorText)
      return NextResponse.json(
        { message: `Failed to fetch user: ${apiRes.status}` },
        { status: apiRes.status }
      )
    }

    const data = await apiRes.json()
    const user = data.data || data
    
    return NextResponse.json({ user, data: user })
  } catch (error) {
    console.error('Error fetching user:', error)
    return NextResponse.json(
      { message: 'Failed to fetch user' },
      { status: 500 }
    )
  }
}

export async function PUT(
  request: NextRequest,
  { params }: RouteParams
) {
  const token = await getToken({ req: request })

  if (!token?.accessToken) {
    return NextResponse.json(
      { message: 'Unauthorized' },
      { status: 401 }
    )
  }

  try {
    const body = await request.json()
    console.log('Updating user:', params.id)

    const apiRes = await fetch(`${API_BASE_URL}/api/users/${params.id}`, {
      method: 'PUT',
      headers:
       {
        Authorization: `Bearer ${token.accessToken}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(body),
    })

    console.log('Update user API Response status:', apiRes.status)

    const data = await apiRes.json()

    if (!apiRes.ok) {
      console.error('API Error:', apiRes.status, data)
      return NextResponse.json(
        { message: data.message || 'Failed to update user' },
        { status: apiRes.status }
      )
    }

    return NextResponse.json(data)
  } catch (error) {
    console.error('Error updating user:', error)
    return NextResponse.json(
      { message: 'Failed to update user' },
      { status: 500 }
    )
  }
}

export async function PATCH(
  request: NextRequest,
  { params }: RouteParams
) {
  const token = await getToken({ req: request })

  if (!token?.accessToken) {
    return NextResponse.json(
      { message: 'Unauthorized' },
      { status: 401 }
    )
  }

  try {
    const body = await request.json()
    console.log('Patching user:', params.id)

    const apiRes = await fetch(`${API_BASE_URL}/api/users/${params.id}`, {
      method: 'PATCH',
      headers: {
        Authorization: `Bearer ${token.accessToken}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(body),
    })

    console.log('Patch user API Response status:', apiRes.status)

    const data = await apiRes.json()

    if (!apiRes.ok) {
      console.error('API Error:', apiRes.status, data)
      return NextResponse.json(
        { message: data.message || 'Failed to update user' },
        { status: apiRes.status }
      )
    }

    return NextResponse.json(data)
  } catch (error) {
    console.error('Error patching user:', error)
    return NextResponse.json(
      { message: 'Failed to update user' },
      { status: 500 }
    )
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: RouteParams
) {
  const token = await getToken({ req: request })

  if (!token?.accessToken) {
    return NextResponse.json(
      { message: 'Unauthorized' },
      { status: 401 }
    )
  }

  try {
    console.log('Deleting user:', params.id)

    const apiRes = await fetch(`${API_BASE_URL}/api/users/${params.id}`, {
      method: 'DELETE',
      headers: {
        Authorization: `Bearer ${token.accessToken}`,
        'Content-Type': 'application/json',
      },
    })

    console.log('Delete user API Response status:', apiRes.status)

    if (!apiRes.ok) {
      const data = await apiRes.json()
      console.error('API Error:', apiRes.status, data)
      return NextResponse.json(
        { message: data.message || 'Failed to delete user' },
        { status: apiRes.status }
      )
    }

    return NextResponse.json({ message: 'User deleted successfully' })
  } catch (error) {
    console.error('Error deleting user:', error)
    return NextResponse.json(
      { message: 'Failed to delete user' },
      { status: 500 }
    )
  }
}
