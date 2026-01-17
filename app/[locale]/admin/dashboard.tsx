import { Metadata } from 'next'
import AdminDashboard from '@/app/components/dashboard/AdminDashboard'

export const metadata: Metadata = {
  title: 'Admin Dashboard - FeatureFlags Pro',
  description: 'Platform administration',
}

export default async function AdminPage({
  params
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params

  return (
    <div className="py-8 px-4 sm:px-6 lg:px-8">
      <AdminDashboard locale={locale} />
    </div>
  )
}
