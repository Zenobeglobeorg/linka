'use client'
import React from 'react'
import { useState, useEffect } from 'react'

function UsersCount() {
  const [numClients, setNumClients] = useState(0)

  useEffect(() => {
    async function fetchClientsCount() {
      const response = await fetch('/api/users')

      if (!response.ok) {
        throw new Error('Failed to fetch users')
      }

      const { data } = await response.json()
      const totalNewsletters = data.length
      setNumClients(totalNewsletters)
    }

    fetchClientsCount()
  }, [])

  return (
    <div className='flex flex-col text-center h-64 border b-2 border-gray-4300 shadow-lg mx-3 rounded'>
      <h2 className='text-xl font-Normal text-gray-800 mt-4'>
        Users en Waitlist
      </h2>
      <div className='flex flex-col text-center items-center justify-center mt-10'>
        <h1 className='md:text-7xl font-bold text-blue-950 items-center justify-center'>
          {numClients}
        </h1>
      </div>
    </div>
  )
}

export default UsersCount
