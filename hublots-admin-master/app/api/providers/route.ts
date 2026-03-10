import { API_BASE_URL } from '@/utils/constants'
import { getToken } from 'next-auth/jwt'
import { NextRequest, NextResponse } from 'next/server'

export async function GET(request: NextRequest) {
  const token = await getToken({ req: request })
  const { searchParams } = new URL(request.url)

  if (!token?.accessToken) {
    return NextResponse.json(
      { message: 'Unauthorized', providers: [], data: [] },
      { status: 401 }
    )
  }

  try {
    console.log('Fetching providers from API...')
    
    const apiRes = await fetch(`${API_BASE_URL}/api/services/providers?${searchParams}`, {
      headers: {
        Authorization: `Bearer ${token.accessToken}`,
        'Content-Type': 'application/json',
      },
    })

    console.log('Providers API Response status:', apiRes.status)

    if (!apiRes.ok) {
      console.log('Fallback to users API...')
      const usersRes = await fetch(`${API_BASE_URL}/api/users?${searchParams}`, {
        headers: {
          Authorization: `Bearer ${token.accessToken}`,
          'Content-Type': 'application/json',
        },
      })
      
      if (!usersRes.ok) {
        return NextResponse.json({ providers: [], data: [], message: 'API error' })
      }
      
      const usersData = await usersRes.json()
      const allUsers = usersData.data || usersData.users || []
      const providers = allUsers.filter((u: any) => u.roles?.includes('provider'))
      
      return NextResponse.json({
        providers,
        data: providers,
        total: providers.length,
        metadata: usersData.metadata
      })
    }

    const responseData = await apiRes.json()
    console.log('Providers API Response keys:', Object.keys(responseData))
    
    const providers = responseData.data || responseData.providers || []
    
    return NextResponse.json({
      providers,
      data: providers,
      total: providers.length,
      metadata: responseData.metadata
    })
  } catch (error) {
    console.error('Error fetching providers:', error)
    return NextResponse.json({ providers: [], data: [], message: 'Failed to fetch providers' })
  }
}
