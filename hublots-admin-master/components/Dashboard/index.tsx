// components/Dashboard/Dashboard.tsx
'use client'
import React, { useCallback, useEffect, useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { DashboardData } from '@/types/Dashboard'
import { ApiResponse } from '@/types/ApiResponse'
import { User } from '@/types/user'
import { Service } from '@/types/Service'
import { Offer } from '@/types/Offer'
import { Alert, AlertDescription } from '../ui/alert'

const Dashboard: React.FC = () => {
  const [error, setError] = useState('')
  const [dashboardData, setDashboardData] = useState<DashboardData>({
    activeSubscriptions: [],
    currentAnnouncements: [],
    recentOffers: [],
    recentServices: [],
    recentUsers: [],
    stats: { totalOffers: 0, totalRevenue: 0, totalServices: 0, totalUsers: 0 },
  })

  const fetchDashboardData = useCallback(async () => {
    try {
      const userResp = await fetch('/api/users')

      if (!userResp.ok) {
        throw new Error('Failed to fetch users')
      }

      const { data } = (await userResp.json()) as ApiResponse<User>
      setDashboardData((dashboardData) => ({
        ...dashboardData,
        recentUsers: data,
        stats: { ...dashboardData.stats, totalUsers: data.length },
      }))

      const serviceResp = await fetch('/api/services')

      if (!serviceResp.ok) {
        throw new Error('Failed to fetch services')
      }

      const { data: services } =
        (await serviceResp.json()) as ApiResponse<Service>
      setDashboardData((dashboardData) => ({
        ...dashboardData,
        recentServices: services,
        stats: { ...dashboardData.stats, totalServices: services.length },
      }))

      const offerResp = await fetch(`/api/services/${services[0].id}/offers`)

      if (!offerResp.ok) {
        throw new Error('Failed to fetch services')
      }

      const { data: offers } = (await offerResp.json()) as ApiResponse<Offer>
      setDashboardData((dashboardData) => ({
        ...dashboardData,
        recentOffers: offers.map((offer) => ({
          ...offer,
          service:
            services.find((serv) => serv.id === offer.service)?.name ||
            offer.service,
        })),
        stats: { ...dashboardData.stats, totalOffers: offers.length },
      }))
    } catch (error) {
      setError('Error fetching dashboard data')
    }
  }, [])

  useEffect(() => {
    fetchDashboardData()
  }, [fetchDashboardData])

  if (!dashboardData) return <div>Loading...</div>

  return (
    <div className='p-6'>
      <h1 className='text-3xl font-bold mb-6'>Dashboard</h1>

      {error && (
        <Alert variant='destructive' className='mb-6'>
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}

      <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6'>
        <Card>
          <CardHeader>
            <CardTitle>Total Services</CardTitle>
          </CardHeader>
          <CardContent>
            <p className='text-2xl font-bold'>
              {dashboardData.stats.totalServices}
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Total Offers</CardTitle>
          </CardHeader>
          <CardContent>
            <p className='text-2xl font-bold'>
              {dashboardData.stats.totalOffers}
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Total Users</CardTitle>
          </CardHeader>
          <CardContent>
            <p className='text-2xl font-bold'>
              {dashboardData.stats.totalUsers}
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Total Revenue</CardTitle>
          </CardHeader>
          <CardContent>
            <p className='text-2xl font-bold'>
              {dashboardData.stats.totalRevenue} FCFA
            </p>
          </CardContent>
        </Card>
      </div>

      <div className='grid grid-cols-1 lg:grid-cols-2 gap-6'>
        <Card>
          <CardHeader>
            <CardTitle>Recent Services</CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Name</TableHead>
                  <TableHead>Category</TableHead>
                  <TableHead>Provider</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {dashboardData.recentServices.map((service) => (
                  <TableRow key={service.id}>
                    <TableCell>{service.name}</TableCell>
                    <TableCell>{service.category}</TableCell>
                    <TableCell>{service.provider}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Recent Offers</CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Name</TableHead>
                  <TableHead>Price</TableHead>
                  <TableHead>Service</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {dashboardData.recentOffers.map((offer) => (
                  <TableRow key={offer.id}>
                    <TableCell>{offer.name}</TableCell>
                    <TableCell>{offer.price} FCFA</TableCell>
                    <TableCell>{offer.service}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        {/* Add similar cards for Recent Users, Current Announcements, and Active Subscriptions */}
      </div>
    </div>
  )
}

export default Dashboard
