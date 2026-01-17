import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "../globals.css";
import { Providers } from "../providers";
import { getMessages } from "next-intl/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import Navbar from "../components/Navbar";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "FeatureFlags Pro - Feature Flag Management Platform",
  description: "Manage feature flags and deployments with confidence",
};

export default async function LocaleLayout({
  children,
  params
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const messages = await getMessages();
  const session = await getServerSession(authOptions);

  return (
    <html lang={locale}>
      <body className={inter.className}>
        <Providers locale={locale} messages={messages} session={session}>
          <Navbar locale={locale} />
          <main className="min-h-screen pt-16 bg-gray-50 dark:bg-slate-950">
            {children}
          </main>
        </Providers>
      </body>
    </html>
  );
}
