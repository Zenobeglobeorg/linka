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
    console.log('Fetching service:', params.id)
    
    const apiRes = await fetch(`${API_BASE_URL}/api/services/${params.id}`, {
      headers: {
        Authorization: `Bearer ${String(token.accessToken)}`,
        'Content-Type': 'application/json',
      },
    })

    console.log('Get service API Response status:', apiRes.status)

    if (!apiRes.ok) {
      const errorText = await apiRes.text()
      console.error('API Error:', apiRes.status, errorText)
      return NextResponse.json(
        { message: `Failed to fetch service: ${apiRes.status}` },
        { status: apiRes.status }
      )
    }

    const data = await apiRes.json()
    const service = data.data || data
    
    return NextResponse.json({ service, data: service })
  } catch (error) {
    console.error('Error fetching service:', error)
    return NextResponse.json(
      { message: 'Failed to fetch service' },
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
    console.log('Updating service:', params.id)

    const apiRes = await fetch(`${API_BASE_URL}/api/services/${params.id}`, {
      method: 'PUT',
      headers: {
        Authorization: `Bearer ${token.accessToken}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(body),
    })

    console.log('Update service API Response status:', apiRes.status)

    const data = await apiRes.json()

    if (!apiRes.ok) {
      console.error('API Error:', apiRes.status, data)
      return NextResponse.json(
        { message: data.message || 'Failed to update service' },
        { status: apiRes.status }
      )
    }

    return NextResponse.json(data)
  } catch (error) {
    console.error('Error updating service:', error)
    return NextResponse.json(
      { message: 'Failed to update service' },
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
    console.log('Patching service:', params.id)

    const apiRes = await fetch(`${API_BASE_URL}/api/services/${params.id}`, {
      method: 'PATCH',
      headers: {
        Authorization: `Bearer ${token.accessToken}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(body),
    })

    console.log('Patch service API Response status:', apiRes.status)

    const data = await apiRes.json()

    if (!apiRes.ok) {
      console.error('API Error:', apiRes.status, data)
      return NextResponse.json(
        { message: data.message || 'Failed to update service' },
        { status: apiRes.status }
      )
    }

    return NextResponse.json(data)
  } catch (error) {
    console.error('Error patching service:', error)
    return NextResponse.json(
      { message: 'Failed to update service' },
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
    console.log('Deleting service:', params.id)

    const apiRes = await fetch(`${API_BASE_URL}/api/services/${params.id}`, {
      method: 'DELETE',
      headers: {
        Authorization: `Bearer ${token.accessToken}`,
        'Content-Type': 'application/json',
      },
    })

    console.log('Delete service API Response status:', apiRes.status)

    if (!apiRes.ok) {
      const data = await apiRes.json()
      console.error('API Error:', apiRes.status, data)
      return NextResponse.json(
        { message: data.message || 'Failed to delete service' },
        { status: apiRes.status }
      )
    }

    return NextResponse.json({ message: 'Service deleted successfully' })
  } catch (error) {
    console.error('Error deleting service:', error)
    return NextResponse.json(
      { message: 'Failed to delete service' },
      { status: 500 }
    )
  }
}
