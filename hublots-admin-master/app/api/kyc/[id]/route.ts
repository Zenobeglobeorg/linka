import { API_BASE_URL } from '@/utils/constants'
import { getToken } from 'next-auth/jwt'
import { NextRequest, NextResponse } from 'next/server'

type HandleParamsOptions = {
  params: {
    id: string
  }
}

export async function GET(
  request: NextRequest,
  { params }: HandleParamsOptions
) {
  const token = await getToken({ req: request })

  if (!token?.accessToken) {
    return NextResponse.json(
      { message: 'Unauthorized, Oups !!!' },
      { status: 401 }
    )
  }

  try {
    const apiRes = await fetch(`${API_BASE_URL}/api/kyc/${params.id}`, {
      headers: {
        Authorization: `Bearer ${String(token.accessToken)}`,
        'Content-Type': 'application/json',
      },
    })

    const data = await apiRes.json()

    if (!apiRes.ok) {
      throw new Error(
        data.message || 'An error occurred while fetching user kyc data'
      )
    }

    return NextResponse.json(data)
  } catch (error) {
    return NextResponse.json(
      { message: 'Failed to fetch user kyc data', error: error },
      { status: 500 }
    )
  }
}

export async function PATCH(
  request: NextRequest,
  { params }: HandleParamsOptions
) {
  const token = await getToken({ req: request })

  if (!token?.accessToken) {
    return NextResponse.json(
      { message: 'Unauthorized, Oups !!!' },
      { status: 401 }
    )
  }
  const payload = await request.json()
  try {
    const apiRes = await fetch(`${API_BASE_URL}/api/kyc/${params.id}/status`, {
      method: 'PATCH',
      body: JSON.stringify(payload),
      headers: {
        Authorization: `Bearer ${String(token.accessToken)}`,
        'Content-Type': 'application/json',
      },
    })

    if (!apiRes.ok) {
      throw new Error('An error occurred while fetching user kyc data')
    }

    return NextResponse.json({})
  } catch (error) {
    return NextResponse.json(
      { message: 'Failed to updated user kyc data', error },
      { status: 500 }
    )
  }
}
