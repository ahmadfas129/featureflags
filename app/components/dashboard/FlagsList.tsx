'use client'

import { useEffect, useState } from 'react'
import { useSession } from 'next-auth/react'
import { AlertCircle, ToggleLeft, ToggleRight, Edit2, Trash2, Plus } from 'lucide-react'

interface Flag {
  id: string
  key: string
  name: string
  type: string
  enabled: boolean
  description?: string
  variants: Array<any>
}

export default function FlagsList({ projectId, locale }: { projectId: string; locale: string }) {
  const { data: session } = useSession()
  const [flags, setFlags] = useState<Flag[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    if (session?.user && projectId) {
      fetchFlags()
    }
  }, [session, projectId])

  const fetchFlags = async () => {
    try {
      setLoading(true)
      const res = await fetch(`/api/features?projectId=${projectId}`)
      if (!res.ok) throw new Error('Failed to fetch flags')
      const data = await res.json()
      setFlags(data)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred')
    } finally {
      setLoading(false)
    }
  }

  const toggleFlag = async (id: string, enabled: boolean) => {
    try {
      const res = await fetch(`/api/features/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ enabled: !enabled }),
      })
      if (res.ok) {
        setFlags(flags.map(f => f.id === id ? { ...f, enabled: !enabled } : f))
      }
    } catch (err) {
      console.error('Failed to toggle flag:', err)
    }
  }

  const deleteFlag = async (id: string) => {
    if (!confirm('Are you sure you want to delete this flag?')) return
    try {
      const res = await fetch(`/api/features/${id}`, { method: 'DELETE' })
      if (res.ok) {
        setFlags(flags.filter(f => f.id !== id))
      }
    } catch (err) {
      console.error('Failed to delete flag:', err)
    }
  }

  if (loading) {
    return <div className="text-center py-12 text-gray-600 dark:text-gray-400">Loading flags...</div>
  }

  if (error) {
    return (
      <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg p-4 flex items-center gap-3">
        <AlertCircle className="h-5 w-5 text-red-600" />
        <p className="text-red-700 dark:text-red-400">{error}</p>
      </div>
    )
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Feature Flags</h3>
        <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
          <Plus className="h-4 w-4" />
          New Flag
        </button>
      </div>

      {flags.length === 0 ? (
        <div className="bg-white dark:bg-slate-800 rounded-lg border border-gray-200 dark:border-slate-700 p-8 text-center">
          <p className="text-gray-600 dark:text-gray-400">No feature flags yet</p>
        </div>
      ) : (
        <div className="bg-white dark:bg-slate-800 rounded-lg border border-gray-200 dark:border-slate-700 overflow-hidden">
          <table className="w-full">
            <thead className="bg-gray-50 dark:bg-slate-700 border-b border-gray-200 dark:border-slate-600">
              <tr>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900 dark:text-white">Name</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900 dark:text-white">Key</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900 dark:text-white">Type</th>
                <th className="px-6 py-3 text-center text-sm font-semibold text-gray-900 dark:text-white">Enabled</th>
                <th className="px-6 py-3 text-right text-sm font-semibold text-gray-900 dark:text-white">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 dark:divide-slate-700">
              {flags.map((flag) => (
                <tr key={flag.id} className="hover:bg-gray-50 dark:hover:bg-slate-700 transition-colors">
                  <td className="px-6 py-4">
                    <div>
                      <p className="font-medium text-gray-900 dark:text-white">{flag.name}</p>
                      {flag.description && (
                        <p className="text-sm text-gray-600 dark:text-gray-400">{flag.description}</p>
                      )}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <code className="px-2 py-1 bg-gray-100 dark:bg-slate-700 rounded text-sm text-gray-900 dark:text-white">
                      {flag.key}
                    </code>
                  </td>
                  <td className="px-6 py-4 text-gray-600 dark:text-gray-400">{flag.type}</td>
                  <td className="px-6 py-4 text-center">
                    <button
                      onClick={() => toggleFlag(flag.id, flag.enabled)}
                      className={flag.enabled ? 'text-green-600' : 'text-gray-400'}
                    >
                      {flag.enabled ? (
                        <ToggleRight className="h-6 w-6" />
                      ) : (
                        <ToggleLeft className="h-6 w-6" />
                      )}
                    </button>
                  </td>
                  <td className="px-6 py-4 text-right flex items-center justify-end gap-2">
                    <button className="p-2 hover:bg-gray-100 dark:hover:bg-slate-700 rounded transition-colors">
                      <Edit2 className="h-4 w-4 text-gray-600 dark:text-gray-400" />
                    </button>
                    <button onClick={() => deleteFlag(flag.id)} className="p-2 hover:bg-red-100 dark:hover:bg-red-900/20 rounded transition-colors">
                      <Trash2 className="h-4 w-4 text-red-600" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}
