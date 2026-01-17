'use client'

import { useTranslations } from 'next-intl';
import Link from 'next/link';
import { useParams, useSearchParams } from 'next/navigation';
import { useEffect, useState } from 'react';
import { CheckCircle, Zap, Shield, Globe, Users, TrendingUp, Code, Rocket } from 'lucide-react';

export default function Home() {
  const { locale } = useParams();
  const searchParams = useSearchParams();
  const t = useTranslations('HomePage');
  const [showSuccess, setShowSuccess] = useState(false);

  useEffect(() => {
    if (searchParams.get('success') === 'true') {
      setTimeout(() => setShowSuccess(true), 0);
      setTimeout(() => setShowSuccess(false), 5000);
    }
  }, [searchParams]);

  return (
    <div className="flex flex-col items-center">
      {/* Success Message */}
      {showSuccess && (
        <div className="fixed top-20 right-4 z-50 bg-green-500 text-white px-6 py-4 rounded-lg shadow-xl flex items-center gap-3 animate-slide-in">
          <CheckCircle className="h-6 w-6" />
          <div>
            <p className="font-bold">Payment Successful!</p>
            <p className="text-sm">Thank you for subscribing to FeatureFlags Pro</p>
          </div>
        </div>
      )}

      {/* Hero Section */}
      <section className="w-full bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 text-white py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern opacity-10"></div>
        <div className="max-w-7xl mx-auto px-4 text-center relative z-10">
          <h1 className="text-6xl md:text-7xl font-extrabold mb-6 leading-tight">
            Less overpaying.
            <br />
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-400 via-cyan-400 to-emerald-400">
              More feature flags.
            </span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-300 mb-10 max-w-3xl mx-auto">
            #1 cloud native feature flag service that scales with your business
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <Link
              href={`/${locale}/pricing`}
              className="px-8 py-4 bg-blue-600 rounded-lg font-bold hover:bg-blue-700 transition-all transform hover:scale-105 shadow-lg text-lg"
            >
              START 30 DAY FREE TRIAL
            </Link>
            <Link
              href={`/${locale}/docs`}
              className="px-8 py-4 bg-white/10 backdrop-blur-sm border border-white/20 rounded-lg font-bold hover:bg-white/20 transition-all text-lg"
            >
              View Documentation
            </Link>
          </div>
        </div>
      </section>

      {/* Stats Bar */}
      <div className="w-full bg-slate-800 text-white py-6 border-y border-slate-700">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <div>
            <div className="text-3xl font-bold text-blue-400">99.99%</div>
            <div className="text-sm text-gray-400">Uptime SLA</div>
          </div>
          <div>
            <div className="text-3xl font-bold text-emerald-400">&lt;10ms</div>
            <div className="text-sm text-gray-400">Response Time</div>
          </div>
          <div>
            <div className="text-3xl font-bold text-purple-400">50+</div>
            <div className="text-sm text-gray-400">Global Regions</div>
          </div>
          <div>
            <div className="text-3xl font-bold text-cyan-400">10M+</div>
            <div className="text-sm text-gray-400">Requests/Day</div>
          </div>
        </div>
      </div>

      {/* Why FeatureHub Section */}
      <section className="w-full max-w-7xl px-4 py-20">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 dark:text-white">Why FeatureFlags Pro?</h2>
          <p className="text-xl text-gray-600 dark:text-gray-400">Enterprise-grade feature flags without the enterprise price tag</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <div className="p-8 bg-white dark:bg-slate-800 rounded-2xl shadow-lg border border-slate-100 dark:border-slate-700 hover:shadow-xl transition-shadow">
            <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/30 rounded-lg flex items-center justify-center mb-4">
              <Zap className="h-6 w-6 text-blue-600 dark:text-blue-400" />
            </div>
            <h3 className="text-xl font-bold mb-3 dark:text-white">Ultra Fast Performance</h3>
            <p className="text-gray-600 dark:text-gray-300">
              Partnered with Fastly CDN for lightning-fast feature flag delivery globally with edge caching.
            </p>
          </div>

          <div className="p-8 bg-white dark:bg-slate-800 rounded-2xl shadow-lg border border-slate-100 dark:border-slate-700 hover:shadow-xl transition-shadow">
            <div className="w-12 h-12 bg-emerald-100 dark:bg-emerald-900/30 rounded-lg flex items-center justify-center mb-4">
              <Shield className="h-6 w-6 text-emerald-600 dark:text-emerald-400" />
            </div>
            <h3 className="text-xl font-bold mb-3 dark:text-white">Enterprise Security</h3>
            <p className="text-gray-600 dark:text-gray-300">
              SSO/SAML integration, granular permissions, and enterprise-grade access control included.
            </p>
          </div>

          <div className="p-8 bg-white dark:bg-slate-800 rounded-2xl shadow-lg border border-slate-100 dark:border-slate-700 hover:shadow-xl transition-shadow">
            <div className="w-12 h-12 bg-purple-100 dark:bg-purple-900/30 rounded-lg flex items-center justify-center mb-4">
              <TrendingUp className="h-6 w-6 text-purple-600 dark:text-purple-400" />
            </div>
            <h3 className="text-xl font-bold mb-3 dark:text-white">Best Pricing Model</h3>
            <p className="text-gray-600 dark:text-gray-300">
              No tiers, no limits, no extra charges. One simple price for unlimited power.
            </p>
          </div>

          <div className="p-8 bg-white dark:bg-slate-800 rounded-2xl shadow-lg border border-slate-100 dark:border-slate-700 hover:shadow-xl transition-shadow">
            <div className="w-12 h-12 bg-cyan-100 dark:bg-cyan-900/30 rounded-lg flex items-center justify-center mb-4">
              <Globe className="h-6 w-6 text-cyan-600 dark:text-cyan-400" />
            </div>
            <h3 className="text-xl font-bold mb-3 dark:text-white">Global CDN</h3>
            <p className="text-gray-600 dark:text-gray-300">
              Feature flags cached at the edge, closer to your users for minimal latency worldwide.
            </p>
          </div>

          <div className="p-8 bg-white dark:bg-slate-800 rounded-2xl shadow-lg border border-slate-100 dark:border-slate-700 hover:shadow-xl transition-shadow">
            <div className="w-12 h-12 bg-orange-100 dark:bg-orange-900/30 rounded-lg flex items-center justify-center mb-4">
              <Users className="h-6 w-6 text-orange-600 dark:text-orange-400" />
            </div>
            <h3 className="text-xl font-bold mb-3 dark:text-white">Advanced Targeting</h3>
            <p className="text-gray-600 dark:text-gray-300">
              Segment users by country, device, platform, version, or create custom targeting rules.
            </p>
          </div>

          <div className="p-8 bg-white dark:bg-slate-800 rounded-2xl shadow-lg border border-slate-100 dark:border-slate-700 hover:shadow-xl transition-shadow">
            <div className="w-12 h-12 bg-pink-100 dark:bg-pink-900/30 rounded-lg flex items-center justify-center mb-4">
              <Code className="h-6 w-6 text-pink-600 dark:text-pink-400" />
            </div>
            <h3 className="text-xl font-bold mb-3 dark:text-white">Developer Friendly</h3>
            <p className="text-gray-600 dark:text-gray-300">
              SDKs for all major languages and frameworks. Get started in minutes, not hours.
            </p>
          </div>
        </div>
      </section>

      {/* Use Cases Section */}
      <section className="w-full bg-slate-50 dark:bg-slate-900/50 py-20">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 dark:text-white">Versatile Use Cases</h2>
            <p className="text-xl text-gray-600 dark:text-gray-400">Designed for modern development teams</p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white dark:bg-slate-800 p-8 rounded-2xl shadow-lg border border-slate-200 dark:border-slate-700">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-blue-500 rounded-lg flex items-center justify-center shrink-0">
                  <Rocket className="h-5 w-5 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-2 dark:text-white">Gradual Rollouts</h3>
                  <p className="text-gray-600 dark:text-gray-300">
                    Release software safely with percentage-based rollouts. Start small, monitor feedback, and scale to 100% with confidence.
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-white dark:bg-slate-800 p-8 rounded-2xl shadow-lg border border-slate-200 dark:border-slate-700">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-emerald-500 rounded-lg flex items-center justify-center shrink-0">
                  <Users className="h-5 w-5 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-2 dark:text-white">Audience Segmentation</h3>
                  <p className="text-gray-600 dark:text-gray-300">
                    Create comprehensive targeting rules to run experiments on specific user segments and gather actionable insights.
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-white dark:bg-slate-800 p-8 rounded-2xl shadow-lg border border-slate-200 dark:border-slate-700">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-purple-500 rounded-lg flex items-center justify-center shrink-0">
                  <Globe className="h-5 w-5 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-2 dark:text-white">Remote Configuration</h3>
                  <p className="text-gray-600 dark:text-gray-300">
                    Change app behavior and appearance without requiring users to download updates. Perfect for mobile apps.
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-white dark:bg-slate-800 p-8 rounded-2xl shadow-lg border border-slate-200 dark:border-slate-700">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-cyan-500 rounded-lg flex items-center justify-center shrink-0">
                  <TrendingUp className="h-5 w-5 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-2 dark:text-white">Feature Groups</h3>
                  <p className="text-gray-600 dark:text-gray-300">
                    Organize features by customer tier or segment. Perfect for SaaS companies with multiple pricing plans.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="w-full bg-gradient-to-r from-blue-600 to-cyan-600 text-white py-20">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">Ready to get started?</h2>
          <p className="text-xl mb-8 text-blue-100">
            Join thousands of developers using FeatureFlags Pro to ship features faster and safer
          </p>
          <Link
            href={`/${locale}/pricing`}
            className="inline-block px-10 py-4 bg-white text-blue-600 rounded-lg font-bold hover:bg-gray-100 transition-all transform hover:scale-105 shadow-xl text-lg"
          >
            Start Your Free Trial
          </Link>
        </div>
      </section>
    </div>
  );
}
