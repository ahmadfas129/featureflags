
import React from 'react';
import Link from 'next/link';

export default function DocsPage() {
    return (
        <div className="max-w-7xl mx-auto px-4 py-16 flex">
            {/* Sidebar */}
            <aside className="w-64 pr-8 hidden md:block border-r border-gray-200 dark:border-slate-700">
                <nav className="space-y-4">
                    <div>
                        <h3 className="font-bold mb-2 dark:text-white">Getting Started</h3>
                        <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-400 ml-2">
                            <li className="hover:text-blue-600 cursor-pointer">Introduction</li>
                            <li className="hover:text-blue-600 cursor-pointer">Installation</li>
                            <li className="hover:text-blue-600 cursor-pointer">Quick Start</li>
                        </ul>
                    </div>
                    <div>
                        <h3 className="font-bold mb-2 dark:text-white">API Reference</h3>
                        <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-400 ml-2">
                            <li className="hover:text-blue-600 cursor-pointer">Authentication</li>
                            <li className="hover:text-blue-600 cursor-pointer">Endpoints</li>
                            <li className="hover:text-blue-600 cursor-pointer">Rate Limits</li>
                        </ul>
                    </div>
                </nav>
            </aside>

            {/* Main Content */}
            <main className="flex-1 md:pl-12">
                <h1 className="text-4xl font-bold mb-6 dark:text-white">Documentation</h1>
                <p className="text-xl text-gray-600 dark:text-gray-300 mb-8">
                    Learn how to integrate FeatureFlags Pro into your application.
                </p>

                <div className="prose dark:prose-invert max-w-none">
                    <h2>Introduction</h2>
                    <p>
                        FeatureFlags Pro provides a powerful API for accessing real-time financial data, including stocks, crypto, forex, and commodities.
                    </p>

                    <h3>Installation</h3>
                    <div className="bg-gray-100 dark:bg-slate-800 p-4 rounded-lg font-mono text-sm mb-4">
                        npm install featureflags-pro-sdk
                    </div>

                    <h3>Authentication</h3>
                    <p>
                        All API requests require an API key passed in the header:
                    </p>
                    <div className="bg-gray-100 dark:bg-slate-800 p-4 rounded-lg font-mono text-sm mb-4">
                        Authorization: Bearer YOUR_API_KEY
                    </div>
                </div>
            </main>
        </div>
    )
}
