'use client'

import React, { useState } from 'react';
import { useSession } from 'next-auth/react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import axios from 'axios';
import { Loader2 } from 'lucide-react';

export default function PricingPage() {
    const { data: session } = useSession();
    const { locale } = useParams();
    const router = useRouter();
    const [loadingPlan, setLoadingPlan] = useState<string | null>(null);

    const handleCheckout = async (amount: number, planName: string) => {
        if (!session) {
            router.push(`/${locale}/auth/signin?callbackUrl=/${locale}/pricing`);
            return;
        }

        setLoadingPlan(planName);
        try {
            const { data } = await axios.post('/api/checkout', {
                amount,
                planName
            });

            if (data.url) {
                window.location.href = data.url;
            }
        } catch (error) {
            console.error('Checkout error:', error);
            alert('Failed to initiate checkout. Please try again.');
        } finally {
            setLoadingPlan(null);
        }
    };

    return (
        <div className="max-w-7xl mx-auto px-4 py-16">
            <h1 className="text-4xl font-bold text-center mb-12 dark:text-white">Pricing Plans</h1>
            <div className="grid md:grid-cols-3 gap-8">
                {/* Free Tier */}
                <div className="bg-white dark:bg-slate-800 p-8 rounded-2xl shadow-lg border border-slate-200 dark:border-slate-700 flex flex-col">
                    <h3 className="text-xl font-bold mb-4 dark:text-white">Community</h3>
                    <div className="text-3xl font-bold mb-6 dark:text-white">$0 <span className="text-lg font-normal text-gray-500">/month</span></div>
                    <ul className="space-y-4 mb-8 flex-1">
                        <li className="flex items-center text-gray-600 dark:text-gray-300">
                            <span className="mr-2 text-green-500">✓</span> Unlimited public projects
                        </li>
                        <li className="flex items-center text-gray-600 dark:text-gray-300">
                            <span className="mr-2 text-green-500">✓</span> 5,000 requests / month
                        </li>
                    </ul>
                    <Link href={`/${locale}/auth/signup`} className="w-full py-3 bg-blue-600 text-white rounded-lg font-bold text-center hover:bg-blue-700 transition">Start Free</Link>
                </div>

                {/* Pro Tier */}
                <div className="bg-slate-900 dark:bg-slate-950 p-8 rounded-2xl shadow-xl border-2 border-blue-500 flex flex-col transform scale-105 relative">
                    <div className="absolute top-0 right-0 bg-blue-500 text-white text-xs px-2 py-1 rounded-bl-lg rounded-tr-lg">POPULAR</div>
                    <h3 className="text-xl font-bold mb-4 text-white">SaaS Professional</h3>
                    <div className="text-3xl font-bold mb-6 text-white">$49 <span className="text-lg font-normal text-gray-400">/month</span></div>
                    <ul className="space-y-4 mb-8 flex-1">
                        <li className="flex items-center text-gray-300">
                            <span className="mr-2 text-blue-400">✓</span> Everything in Free
                        </li>
                        <li className="flex items-center text-gray-300">
                            <span className="mr-2 text-blue-400">✓</span> 1M requests / month
                        </li>
                    </ul>
                    <button
                        onClick={() => handleCheckout(49, 'SaaS Professional')}
                        disabled={loadingPlan !== null}
                        className="w-full py-3 bg-blue-500 text-white rounded-lg font-bold hover:bg-blue-600 transition flex justify-center items-center"
                    >
                        {loadingPlan === 'SaaS Professional' ? <Loader2 className="animate-spin h-5 w-5" /> : 'Get Started'}
                    </button>
                </div>

                {/* Enterprise Tier */}
                <div className="bg-white dark:bg-slate-800 p-8 rounded-2xl shadow-lg border border-slate-200 dark:border-slate-700 flex flex-col">
                    <h3 className="text-xl font-bold mb-4 dark:text-white">Enterprise</h3>
                    <div className="text-3xl font-bold mb-6 dark:text-white">Custom</div>
                    <ul className="space-y-4 mb-8 flex-1">
                        <li className="flex items-center text-gray-600 dark:text-gray-300">
                            <span className="mr-2 text-green-500">✓</span> Unlimited requests
                        </li>
                        <li className="flex items-center text-gray-600 dark:text-gray-300">
                            <span className="mr-2 text-green-500">✓</span> Dedicated Account Manager
                        </li>
                    </ul>
                    <button className="w-full py-3 bg-gray-100 dark:bg-slate-700 text-gray-900 dark:text-white rounded-lg font-bold hover:bg-gray-200 dark:hover:bg-slate-600 transition">Contact Sales</button>
                </div>
            </div>
        </div>
    )
}
