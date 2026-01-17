
import React from 'react';

export default function AboutPage() {
    return (
        <div className="max-w-4xl mx-auto px-4 py-16">
            <h1 className="text-4xl font-bold mb-8 text-center dark:text-white">About FeatureFlags Pro</h1>

            <section className="mb-12">
                <h2 className="text-2xl font-bold mb-4 dark:text-white">Our Mission</h2>
                <p className="text-lg text-gray-600 dark:text-gray-300">
                    To democratize access to institutional-grade financial data for developers, fintech startups, and individual investors. We believe that high-quality market data should be accessible, affordable, and easy to integrate.
                </p>
            </section>

            <section className="mb-12">
                <h2 className="text-2xl font-bold mb-4 dark:text-white">The Platform</h2>
                <p className="text-lg text-gray-600 dark:text-gray-300 mb-4">
                    FeatureFlags Pro is built on top of a robust, low-latency infrastructure that aggregates data from over 50 global exchanges. Whether you need real-time stock prices, forex rates, or crypto ticks, our unified API delivers it with millisecond precision.
                </p>
                <p className="text-lg text-gray-600 dark:text-gray-300">
                    Modeled after the best-in-class developer tools, we prioritize developer experience with comprehensive documentation, SDKs in multiple languages, and a transparent pricing model.
                </p>
            </section>
        </div>
    )
}
