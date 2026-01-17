import { Metadata } from 'next'
import DashboardHome from '@/app/components/dashboard/DashboardHome'

export const metadata: Metadata = {
  title: 'Dashboard - FeatureFlags Pro',
  description: 'Manage your feature flags and projects',
}

export default async function DashboardPage({
  params
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params

  return (
    <div className="py-8 px-4 sm:px-6 lg:px-8">
      <DashboardHome locale={locale} />
    </div>
  )
}
