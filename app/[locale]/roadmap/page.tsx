
import React from 'react';

export default function RoadmapPage() {
    return (
        <div className="max-w-5xl mx-auto px-4 py-16">
            <h1 className="text-4xl font-bold mb-4 text-center dark:text-white">Public Roadmap</h1>
            <p className="text-xl text-gray-600 dark:text-center mb-16 max-w-2xl mx-auto">
                See what we are working on and vote for the features you want to see next.
            </p>

            <div className="grid md:grid-cols-3 gap-8">
                {/* In Progress */}
                <div className="bg-gray-50 dark:bg-slate-900 rounded-xl p-6">
                    <div className="flex items-center gap-2 mb-6">
                        <div className="w-3 h-3 rounded-full bg-blue-500"></div>
                        <h3 className="font-bold text-lg dark:text-white">In Progress</h3>
                    </div>
                    <div className="space-y-4">
                        <div className="bg-white dark:bg-slate-800 p-4 rounded shadow-sm border border-gray-100 dark:border-slate-700">
                            <h4 className="font-medium mb-2 dark:text-white">WebSocket API v2</h4>
                            <p className="text-sm text-gray-500">Lower latency and binary protocol support.</p>
                        </div>
                        <div className="bg-white dark:bg-slate-800 p-4 rounded shadow-sm border border-gray-100 dark:border-slate-700">
                            <h4 className="font-medium mb-2 dark:text-white">Python SDK</h4>
                            <p className="text-sm text-gray-500">Official client library for Python developers.</p>
                        </div>
                    </div>
                </div>

                {/* Planned */}
                <div className="bg-gray-50 dark:bg-slate-900 rounded-xl p-6">
                    <div className="flex items-center gap-2 mb-6">
                        <div className="w-3 h-3 rounded-full bg-purple-500"></div>
                        <h3 className="font-bold text-lg dark:text-white">Next Up</h3>
                    </div>
                    <div className="space-y-4">
                        <div className="bg-white dark:bg-slate-800 p-4 rounded shadow-sm border border-gray-100 dark:border-slate-700">
                            <h4 className="font-medium mb-2 dark:text-white">Options Data</h4>
                            <p className="text-sm text-gray-500">Real-time options chain data for US equities.</p>
                        </div>
                    </div>
                </div>

                {/* Future */}
                <div className="bg-gray-50 dark:bg-slate-900 rounded-xl p-6">
                    <div className="flex items-center gap-2 mb-6">
                        <div className="w-3 h-3 rounded-full bg-gray-400"></div>
                        <h3 className="font-bold text-lg dark:text-white">Future Consideration</h3>
                    </div>
                    <div className="space-y-4">
                        <div className="bg-white dark:bg-slate-800 p-4 rounded shadow-sm border border-gray-100 dark:border-slate-700">
                            <h4 className="font-medium mb-2 dark:text-white">Alternative Data</h4>
                            <p className="text-sm text-gray-500">Sentiment analysis and social volume metrics.</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
