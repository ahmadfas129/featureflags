import Link from 'next/link';

export default function StocksPage() {
    return (
        <div className="max-w-7xl mx-auto px-4 py-8">
            <h1 className="text-3xl font-bold mb-6 dark:text-white">Stocks Market</h1>
            <div className="bg-white dark:bg-slate-900 rounded-lg shadow overflow-hidden border border-slate-200 dark:border-slate-800">
                <table className="min-w-full divide-y divide-gray-200 dark:divide-slate-700">
                    <thead className="bg-gray-50 dark:bg-slate-800">
                        <tr>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Symbol</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Price</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Change</th>
                            <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Action</th>
                        </tr>
                    </thead>
                    <tbody className="bg-white dark:bg-slate-900 divide-y divide-gray-200 dark:divide-slate-700">
                        {[
                            { symbol: 'AAPL', name: 'Apple Inc.', price: 150.20, change: 1.5 },
                            { symbol: 'GOOGL', name: 'Alphabet Inc.', price: 2800.00, change: -0.5 },
                            { symbol: 'MSFT', name: 'Microsoft Corp.', price: 300.50, change: 0.8 },
                            { symbol: 'AMZN', name: 'Amazon.com Inc.', price: 3400.10, change: -1.2 },
                            { symbol: 'TSLA', name: 'Tesla Inc.', price: 750.00, change: 2.3 },
                        ].map((stock) => (
                            <tr key={stock.symbol} className="hover:bg-gray-50 dark:hover:bg-slate-800 transition">
                                <td className="px-6 py-4 whitespace-nowrap">
                                    <div className="flex items-center">
                                        <div className="ml-4">
                                            <div className="text-sm font-medium text-gray-900 dark:text-white">{stock.symbol}</div>
                                            <div className="text-sm text-gray-500 dark:text-gray-400">{stock.name}</div>
                                        </div>
                                    </div>
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-300 font-mono">${stock.price.toFixed(2)}</td>
                                <td className={`px-6 py-4 whitespace-nowrap text-sm font-mono ${stock.change >= 0 ? 'text-green-500' : 'text-red-500'}`}>
                                    {stock.change > 0 ? '+' : ''}{stock.change}%
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                                    <Link href="#" className="text-blue-600 hover:text-blue-900 dark:hover:text-blue-400">Trade</Link>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    )
}
