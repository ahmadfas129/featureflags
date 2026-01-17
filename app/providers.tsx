'use client'

import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { SessionProvider } from 'next-auth/react'
import { useState } from 'react'
import { NextIntlClientProvider, AbstractIntlMessages } from 'next-intl'

export function Providers({
    children,
    locale,
    messages,
    session
}: {
    children: React.ReactNode
    locale: string
    messages: AbstractIntlMessages
    session?: import('next-auth').Session | null
}) {
    const [queryClient] = useState(() => new QueryClient())

    return (
        <SessionProvider session={session}>
            <QueryClientProvider client={queryClient}>
                <NextIntlClientProvider locale={locale} messages={messages} timeZone="America/New_York">
                    {children}
                </NextIntlClientProvider>
            </QueryClientProvider>
        </SessionProvider>
    )
}
