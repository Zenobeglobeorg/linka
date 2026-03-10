'use client'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { Button } from '@/components/ui/button'
import { KycStatus, User, UserKyc } from '@/types/user'
import { motion } from 'framer-motion'
import Image from 'next/image'
import { useParams } from 'next/navigation'
import { useCallback, useEffect, useState } from 'react'

function Profile() {
  const { id: userId } = useParams()

  const [profile, setProfile] = useState<User>()
  const [userKyc, setUserKyc] = useState<UserKyc>()
  const [error, setError] = useState<string | null>(null)

  const fetchUser = useCallback(async (userId: string) => {
    try {
      const resp = await fetch(`/api/users/${userId}`)

      if (!resp.ok) {
        throw new Error('Failed to fetch user data')
      }

      const { data } = await resp.json()
      setProfile(data)
    } catch (error) {
      setError('Failed to fetch user details.')
    }
  }, [])

  const fetchUserKyc = useCallback(async (userId: string) => {
    try {
      const resp = await fetch(`/api/kyc/${userId}`)

      if (!resp.ok) {
        throw new Error('Failed to fetch user kyc data')
      }

      const { data } = await resp.json()
      setUserKyc(data)
    } catch (error) {
      setError('Failed to fetch user kyc details.')
    }
  }, [])

  useEffect(() => {
    if (typeof userId === 'string') {
      fetchUser(userId)
      fetchUserKyc(userId)
    }
  }, [fetchUser, fetchUserKyc, userId])

  const handleStatusChange = async (id: string, currentStatus: KycStatus) => {
    if (
      window.confirm(
        `Are you sure you want to change ${profile?.fullname} KYC status to ${currentStatus}?`
      )
    )
      try {
        await fetch(`/api/kyc/${id}`, {
          method: 'PATCH',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            status: currentStatus,
            message: currentStatus,
          }),
        })

        if (profile) fetchUser(profile?.id)
        setError(null)
      } catch (error) {
        setError('Impossible de mettre à jour le statut')
      }
  }

  return (
    <main className='p-4 h-auto'>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className='grid gap-5 p-8'
      >
        <h1 className='text-3xl font-bold mb-6'>
          Profile ({profile?.fullname})
        </h1>
        {error && (
          <Alert variant='destructive' className='mb-6'>
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        )}
        <div className='flex justify-between'>
          <div className='grid gap-5'>
            {Object.entries(profile ?? {}).map(([key, value], index) => (
              <div key={index}>
                <span className='font-bold'>{key.toLocaleUpperCase()}: </span>
                {value?.toString()}{' '}
              </div>
            ))}
          </div>
          <div className='flex flex-row h-80 gap-5'>
            {(profile?.profileRef && userKyc
              ? [profile.profileRef, ...userKyc.imageRefs]
              : userKyc?.imageRefs ?? []
            ).map((ref, index) => (
              <Image
                key={index}
                width={700}
                height={500}
                src={
                  ref ||
                  'http://localhost:8081/files_1d82a8fd38fdc7f8ab2a67d7be8c9f2b.png'
                }
                alt='KYC Document'
                className='w-full h-full object-contain'
              />
            ))}
          </div>
        </div>
        {userKyc && (
          <div className='flex gap-5'>
            <Button
              onClick={() => handleStatusChange(userKyc.id, 'validated')}
              variant='default'
              className='w-32'
            >
              Validate
            </Button>
            <Button
              onClick={() => handleStatusChange(userKyc.id, 'rejected')}
              variant='destructive'
              className='w-32'
            >
              Reject
            </Button>
          </div>
        )}
      </motion.div>
    </main>
  )
}

export default Profile
