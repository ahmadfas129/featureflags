
import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Blog - FeatureFlags Pro',
  description: 'Latest articles and updates',
}

export default async function BlogPage({
  params
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params

  return (
    <div className="max-w-4xl mx-auto px-4 py-16">
      <h1 className="text-4xl font-bold mb-12 text-center dark:text-white">Latest News & Updates</h1>

      <div className="space-y-12">
        {/* Blog Post 1 */}
        <article className="border-b border-gray-200 dark:border-slate-700 pb-12">
          <div className="text-sm text-gray-500 mb-2">January 15, 2026</div>
          <h2 className="text-2xl font-bold mb-4 hover:text-blue-600 cursor-pointer dark:text-white">Getting Started with Feature Flags</h2>
          <p className="text-gray-600 dark:text-gray-300 mb-4">
            Learn how to implement feature flags in your application to safely deploy new features and test with specific user segments...
          </p>
          <button className="text-blue-600 font-medium hover:underline">Read more →</button>
        </article>

        {/* Blog Post 2 */}
        <article className="border-b border-gray-200 dark:border-slate-700 pb-12">
          <div className="text-sm text-gray-500 mb-2">January 10, 2026</div>
          <h2 className="text-2xl font-bold mb-4 hover:text-blue-600 cursor-pointer dark:text-white">Advanced A/B Testing Strategies</h2>
          <p className="text-gray-600 dark:text-gray-300 mb-4">
            Explore how to run effective A/B tests with intelligent rollout strategies and precise targeting rules...
          </p>
          <button className="text-blue-600 font-medium hover:underline">Read more →</button>
        </article>

        {/* Blog Post 3 */}
        <article className="pb-12">
          <div className="text-sm text-gray-500 mb-2">January 5, 2026</div>
          <h2 className="text-2xl font-bold mb-4 hover:text-blue-600 cursor-pointer dark:text-white">Launching FeatureFlags Pro Platform</h2>
          <p className="text-gray-600 dark:text-gray-300 mb-4">
            We are excited to announce the launch of FeatureFlags Pro, a powerful platform for managing feature flags at scale...
          </p>
          <button className="text-blue-600 font-medium hover:underline">Read more →</button>
        </article>
      </div>
    </div>
  )
}
