import { Metadata } from 'next'
import FlagsList from '@/app/components/dashboard/FlagsList'

export const metadata: Metadata = {
  title: 'Project - FeatureFlags Pro',
  description: 'Manage feature flags for your project',
}

export default async function ProjectPage({
  params
}: {
  params: Promise<{ locale: string; id: string }>
}) {
  const { locale, id } = await params

  return (
    <div className="py-8 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-gray-900 dark:text-white">Project Features</h1>
        <p className="text-gray-600 dark:text-gray-400 mt-2">Manage feature flags for this project</p>
      </div>

      <FlagsList projectId={id} locale={locale} />
    </div>
  )
}
