import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { redirect } from "next/navigation";

export default async function AdminLayout({
    children,
    params
}: {
    children: React.ReactNode;
    params: Promise<{ locale: string }>;
}) {
    const { locale } = await params;
    const session = await getServerSession(authOptions);

    if (!session || (session.user as { role: string }).role !== "ADMIN") {
        redirect(`/${locale}/auth/signin?callbackUrl=/${locale}/admin`); // Redirect to custom sign-in page
    }

    return (
        <div className="flex bg-gray-100 dark:bg-slate-900 min-h-[calc(100vh-64px)]">
            <aside className="w-64 bg-white dark:bg-slate-800 border-r border-gray-200 dark:border-slate-700 p-4 hidden md:block">
                <h2 className="text-xl font-bold mb-6 text-gray-800 dark:text-white">Admin Panel</h2>
                <nav className="space-y-2 text-gray-600 dark:text-gray-300">
                    <div className="block p-2 rounded hover:bg-gray-100 dark:hover:bg-slate-700 cursor-pointer">Dashboard</div>
                    <div className="block p-2 rounded hover:bg-gray-100 dark:hover:bg-slate-700 cursor-pointer">Users</div>
                    <div className="block p-2 rounded hover:bg-gray-100 dark:hover:bg-slate-700 cursor-pointer">Content</div>
                    <div className="block p-2 rounded hover:bg-gray-100 dark:hover:bg-slate-700 cursor-pointer">Pricing</div>
                </nav>
            </aside>
            <main className="flex-1 p-8">
                {children}
            </main>
        </div>
    );
}
