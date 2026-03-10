// app/api/userstats/route.ts
import { User } from '@/types/user'
import { API_BASE_URL } from '@/utils/constants'
import { addDays, startOfWeek, subWeeks } from 'date-fns'
import { getToken } from 'next-auth/jwt'
import { NextRequest, NextResponse } from 'next/server'

export async function GET(request: NextRequest) {
  const token = await getToken({ req: request })

  if (!token?.accessToken) {
    return NextResponse.json(
      { message: 'Unauthorized, Oups !!!' },
      { status: 401 }
    )
  }

  try {
    const resp = await fetch(`${API_BASE_URL}/api/services/providers`, {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${token.accessToken}`,
      },
    })
    
    if (!resp.ok) {
      throw new Error('Failed to fetch users')
    }

    const { data: providers } = await resp.json()

    const counts = []

    for (let i = 0; i < 5; i++) {
      const startDate = startOfWeek(subWeeks(new Date(), i))
      const endDate = addDays(startDate, 7) // End of the week

      const count = (providers as User[]).filter((prov) => {
        const createdAt = new Date(prov.createdAt)
        return (
          createdAt.getTime() >= startDate.getTime() &&
          endDate.getTime() < createdAt.getTime()
        )
      })
      counts.push({ week: startDate, count })
    }

    return NextResponse.json({ counts })
  } catch (error) {
    console.error('Error fetching user stats:', error)
    return NextResponse.json(
      { error: 'Error fetching user stats' },
      { status: 500 }
    )
  }
}
