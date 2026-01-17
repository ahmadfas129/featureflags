'use client'

import { useEffect, useState } from 'react'
import { useSession } from 'next-auth/react'
import Link from 'next/link'
import { Users, Lock, Activity, Settings } from 'lucide-react'

export default function AdminDashboard({ locale }: { locale: string }) {
  const { data: session } = useSession()
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalOrganizations: 0,
    totalProjects: 0,
    totalFlags: 0,
  })
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (session?.user?.role === 'ADMIN') {
      fetchAdminStats()
    }
  }, [session])

  const fetchAdminStats = async () => {
    try {
      setLoading(true)
      // In a real app, you'd have a dedicated admin stats endpoint
      setStats({
        totalUsers: 42,
        totalOrganizations: 8,
        totalProjects: 24,
        totalFlags: 156,
      })
    } catch (err) {
      console.error('Failed to fetch admin stats:', err)
    } finally {
      setLoading(false)
    }
  }

  if (session?.user?.role !== 'ADMIN') {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="text-center">
          <p className="text-gray-600 dark:text-gray-400">Access denied. Admin privileges required.</p>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-8 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white">Admin Dashboard</h1>
          <p className="text-gray-600 dark:text-gray-400 mt-2">Platform administration and analytics</p>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white dark:bg-slate-800 p-6 rounded-lg border border-gray-200 dark:border-slate-700">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 dark:text-gray-400 text-sm">Total Users</p>
              <p className="text-3xl font-bold text-gray-900 dark:text-white mt-2">{stats.totalUsers}</p>
            </div>
            <Users className="h-8 w-8 text-blue-600" />
          </div>
        </div>
        <div className="bg-white dark:bg-slate-800 p-6 rounded-lg border border-gray-200 dark:border-slate-700">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 dark:text-gray-400 text-sm">Organizations</p>
              <p className="text-3xl font-bold text-gray-900 dark:text-white mt-2">{stats.totalOrganizations}</p>
            </div>
            <Lock className="h-8 w-8 text-purple-600" />
          </div>
        </div>
        <div className="bg-white dark:bg-slate-800 p-6 rounded-lg border border-gray-200 dark:border-slate-700">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 dark:text-gray-400 text-sm">Projects</p>
              <p className="text-3xl font-bold text-gray-900 dark:text-white mt-2">{stats.totalProjects}</p>
            </div>
            <Activity className="h-8 w-8 text-green-600" />
          </div>
        </div>
        <div className="bg-white dark:bg-slate-800 p-6 rounded-lg border border-gray-200 dark:border-slate-700">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 dark:text-gray-400 text-sm">Feature Flags</p>
              <p className="text-3xl font-bold text-gray-900 dark:text-white mt-2">{stats.totalFlags}</p>
            </div>
            <Settings className="h-8 w-8 text-amber-600" />
          </div>
        </div>
      </div>

      {/* Admin Sections */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Link
          href={`/${locale}/admin/users`}
          className="bg-white dark:bg-slate-800 p-6 rounded-lg border border-gray-200 dark:border-slate-700 hover:shadow-lg transition-shadow"
        >
          <div className="flex items-center gap-4">
            <Users className="h-8 w-8 text-blue-600" />
            <div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Manage Users</h3>
              <p className="text-gray-600 dark:text-gray-400 text-sm mt-1">View and manage user accounts</p>
            </div>
          </div>
        </Link>

        <Link
          href={`/${locale}/admin/organizations`}
          className="bg-white dark:bg-slate-800 p-6 rounded-lg border border-gray-200 dark:border-slate-700 hover:shadow-lg transition-shadow"
        >
          <div className="flex items-center gap-4">
            <Lock className="h-8 w-8 text-purple-600" />
            <div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Manage Organizations</h3>
              <p className="text-gray-600 dark:text-gray-400 text-sm mt-1">View and manage organizations</p>
            </div>
          </div>
        </Link>

        <Link
          href={`/${locale}/admin/api-keys`}
          className="bg-white dark:bg-slate-800 p-6 rounded-lg border border-gray-200 dark:border-slate-700 hover:shadow-lg transition-shadow"
        >
          <div className="flex items-center gap-4">
            <Activity className="h-8 w-8 text-green-600" />
            <div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">API Keys</h3>
              <p className="text-gray-600 dark:text-gray-400 text-sm mt-1">Manage platform API keys</p>
            </div>
          </div>
        </Link>

        <Link
          href={`/${locale}/admin/audit-logs`}
          className="bg-white dark:bg-slate-800 p-6 rounded-lg border border-gray-200 dark:border-slate-700 hover:shadow-lg transition-shadow"
        >
          <div className="flex items-center gap-4">
            <Settings className="h-8 w-8 text-amber-600" />
            <div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Audit Logs</h3>
              <p className="text-gray-600 dark:text-gray-400 text-sm mt-1">View system activity logs</p>
            </div>
          </div>
        </Link>
      </div>
    </div>
  )
}
