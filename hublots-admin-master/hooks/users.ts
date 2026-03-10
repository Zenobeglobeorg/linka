import { User } from '@/types/user'
import { useSession } from 'next-auth/react'
import { useCallback, useEffect, useState } from 'react'

interface UserHookProps {
  selectedRole: string
  setError: (error: string) => void
  setLoading: (state: boolean) => void
}

export function useUsers({
  selectedRole,
  setError,
  setLoading,
}: UserHookProps): [User[], () => Promise<void>] {
  const [users, setUsers] = useState<User[]>([])
  const { data: session, status } = useSession()

  const fetchUsers = useCallback(async () => {
    if (status === 'authenticated') {
      try {
        const response = await fetch('/api/users')
        if (!response.ok) {
          throw new Error('Failed to fetch users')
        }
        const data = await response.json()
        let users: User[] = data.data
        if (selectedRole !== 'all') {
          users = users.filter((user) => user.roles.includes(selectedRole))
        }
        setUsers(users)
      } catch (err) {
        setError('Failed to load users. Please try again later.')
      } finally {
        setLoading(false)
      }
    }
  }, [status, selectedRole, setError, setLoading])

  useEffect(() => {
    if (status === 'authenticated') {
      fetchUsers()
    }
  }, [status, fetchUsers])

  return [users, fetchUsers]
}
