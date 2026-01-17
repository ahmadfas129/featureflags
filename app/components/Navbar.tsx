'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import { useSession, signOut } from 'next-auth/react'
import { useTranslations } from 'next-intl'
import { Search, Globe, User, LogOut, LayoutDashboard, Github, ChevronDown, Menu, X } from 'lucide-react'

export default function Navbar({ locale }: { locale: string }) {
    const { data: session } = useSession()
    const t = useTranslations('Navbar')
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

    return (
        <nav className="fixed top-0 left-0 right-0 z-50 bg-white dark:bg-slate-900 border-b border-gray-200 dark:border-slate-800">
            <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
                {/* Logo */}
                <Link href={`/${locale}`} className="text-xl font-bold dark:text-white shrink-0 mr-8">
                    FEATUREFLAGS<span className="text-blue-600">PRO</span>
                </Link>

                {/* Desktop Navigation */}
                <div className="hidden lg:flex items-center space-x-6 mr-auto">
                    <Link href={`/${locale}/pricing`} className="text-gray-600 dark:text-gray-300 hover:text-blue-600 font-medium">
                        {t('pricing')}
                    </Link>
                    <Link href={`/${locale}/docs`} className="text-gray-600 dark:text-gray-300 hover:text-blue-600 font-medium">
                        {t('docs')}
                    </Link>
                    <Link href={`/${locale}/blog`} className="text-gray-600 dark:text-gray-300 hover:text-blue-600 font-medium">
                        {t('blog')}
                    </Link>
                    <Link href={`/${locale}/roadmap`} className="text-gray-600 dark:text-gray-300 hover:text-blue-600 font-medium">
                        {t('roadmap')}
                    </Link>
                    <div className="relative group">
                        <button className="flex items-center text-gray-600 dark:text-gray-300 hover:text-blue-600 font-medium">
                            {t('more')} <ChevronDown className="h-4 w-4 ml-1" />
                        </button>
                        <div className="absolute top-full left-0 w-48 bg-white dark:bg-slate-800 shadow-lg rounded-xl border border-gray-100 dark:border-slate-700 py-2 hidden group-hover:block">
                            <Link href={`/${locale}/contact`} className="block px-4 py-2 hover:bg-gray-50 dark:hover:bg-slate-700 dark:text-gray-300">Contact Us</Link>
                            <Link href={`/${locale}/about`} className="block px-4 py-2 hover:bg-gray-50 dark:hover:bg-slate-700 dark:text-gray-300">About</Link>
                        </div>
                    </div>
                </div>

                {/* Search */}
                <div className="hidden md:flex relative mx-4 flex-1 max-w-sm">
                    <Search className="absolute left-3 top-2.5 h-5 w-5 text-gray-400" />
                    <input
                        type="text"
                        placeholder={t('search')}
                        className="w-full pl-10 pr-4 py-2 rounded-full border border-gray-300 dark:border-slate-700 bg-gray-50 dark:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                </div>

                {/* Actions */}
                <div className="hidden lg:flex items-center space-x-4">
                    <a href="https://github.com/featurehub-io" target="_blank" rel="noopener noreferrer" className="text-gray-600 dark:text-gray-300 hover:text-black dark:hover:text-white">
                        <Github className="h-5 w-5" />
                    </a>

                    {session?.user?.role === 'ADMIN' && (
                        <Link href={`/${locale}/admin`} className="flex items-center text-sm font-medium hover:text-blue-500 text-gray-600 dark:text-gray-300">
                            <LayoutDashboard className="h-4 w-4 mr-1" />
                        </Link>
                    )}

                    {/* Language Selector */}
                    <button className="p-2 hover:bg-gray-100 dark:hover:bg-slate-800 rounded-full text-gray-600 dark:text-gray-300">
                        <Globe className="h-5 w-5" />
                    </button>

                    {session ? (
                        <div className="flex items-center gap-2">
                            <span className="text-sm font-medium dark:text-gray-300">{session.user?.name}</span>
                            <button onClick={() => signOut()} className="p-2 text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-full transition">
                                <LogOut className="h-5 w-5" />
                            </button>
                        </div>
                    ) : (
                        <Link href={`/${locale}/auth/signin`} className="flex items-center gap-2 px-5 py-2.5 bg-blue-600 text-white rounded-full hover:bg-blue-700 transition font-medium text-sm">
                            <User className="h-4 w-4" />
                            {t('login')}
                        </Link>
                    )}
                </div>

                {/* Mobile Menu Button */}
                <div className="lg:hidden flex items-center">
                    <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="p-2 text-gray-600 dark:text-gray-300">
                        {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
                    </button>
                </div>
            </div>

            {/* Mobile Menu */}
            {isMobileMenuOpen && (
                <div className="lg:hidden bg-white dark:bg-slate-900 border-t border-gray-200 dark:border-slate-800 p-4 shadow-lg">
                    <div className="flex flex-col space-y-4">
                        <Link href={`/${locale}/pricing`} onClick={() => setIsMobileMenuOpen(false)} className="text-lg font-medium dark:text-white">{t('pricing')}</Link>
                        <Link href={`/${locale}/docs`} onClick={() => setIsMobileMenuOpen(false)} className="text-lg font-medium dark:text-white">{t('docs')}</Link>
                        <Link href={`/${locale}/blog`} onClick={() => setIsMobileMenuOpen(false)} className="text-lg font-medium dark:text-white">{t('blog')}</Link>
                        <Link href={`/${locale}/roadmap`} onClick={() => setIsMobileMenuOpen(false)} className="text-lg font-medium dark:text-white">{t('roadmap')}</Link>

                        <a href="https://github.com/featurehub-io" target="_blank" rel="noopener noreferrer" className="flex items-center text-lg font-medium dark:text-white">
                            <Github className="h-5 w-5 mr-2" /> Github
                        </a>

                        <div className="pt-4 border-t border-gray-100 dark:border-slate-800">
                            {session ? (
                                <button onClick={() => signOut()} className="flex items-center text-red-500 font-medium">
                                    <LogOut className="h-5 w-5 mr-2" /> {t('logout')}
                                </button>
                            ) : (
                                <Link href={`/${locale}/auth/signin`} onClick={() => setIsMobileMenuOpen(false)} className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition font-bold">
                                    <User className="h-4 w-4" />
                                    {t('login')}
                                </Link>
                            )}
                        </div>
                    </div>
                </div>
            )}
        </nav>
    )
}
