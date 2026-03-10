import { NextRequest, NextResponse } from 'next/server'
import { getToken } from 'next-auth/jwt'
import { API_BASE_URL } from '@/utils/constants'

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
    console.log('Creating new user:', body.email)

    // Validation des champs requis
    if (!body.fullname || !body.email) {
      return NextResponse.json(
        { message: 'Fullname and email are required' },
        { status: 400 }
      )
    }

    // Construire le FormData pour l'API backend
    const formData = new FormData()
    
    // Ajouter les champs
    if (body.fullname) formData.append('fullname', body.fullname)
    if (body.email) formData.append('email', body.email)
    if (body.phoneNumber) formData.append('phoneNumber', body.phoneNumber)
    if (body.address) formData.append('address', body.address)
    if (body.locale) formData.append('locale', body.locale)
    if (body.password) formData.append('password', body.password)
    
    // Ajouter les roles (peut etre un tableau)
    if (body.roles && Array.isArray(body.roles)) {
      body.roles.forEach((role: string) => {
        formData.append('roles', role)
      })
    } else if (body.roles) {
      formData.append('roles', body.roles)
    }

    const apiRes = await fetch(`${API_BASE_URL}/api/users/new`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token.accessToken}`,
      },
      body: formData,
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
      { message: error instanceof Error ? error.message : 'Failed to create user' },
      { status: 500 }
    )
  }
}
