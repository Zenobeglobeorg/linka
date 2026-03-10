import { API_BASE_URL } from '@/utils/constants'
import { getToken } from 'next-auth/jwt'
import { NextRequest, NextResponse } from 'next/server'

export async function POST(request: NextRequest) {
  // Check authentication
  const token = await getToken({ req: request })
  if (!token || !token.accessToken) {
    return NextResponse.json({ message: 'Unauthorized' }, { status: 401 })
  }

  try {
    const serviceFormData = await request.formData()
    
    // Send request to your API
    let apiRes = await fetch(`${API_BASE_URL}/api/services/new`, {
      method: 'POST',
      body: serviceFormData,
      headers: {
        Authorization: `Bearer ${token.accessToken}`,
      },
    })

    if (!apiRes.ok) {
      const errorData = await apiRes.json()
      throw new Error(errorData.message || 'Failed to service user')
    }

    const newService = await apiRes.json()

    return NextResponse.json({ service: newService }, { status: 201 })
  } catch (error) {
    console.error('Error creating new user:', error)
    return NextResponse.json(
      {
        message:
          error instanceof Error
            ? error.message
            : 'An error occurred while creating the user',
      },
      { status: 500 }
    )
  }
}
