import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";
import { authOptions } from "../lib/auth";
import prisma from "@repo/db/client";
import { LogoutButton } from "../components/LogoutButton";

export default async function MerchantHome() {
    const session: any = await getServerSession(authOptions as any);
    if (!session?.user?.id) {
        return (
            <div className="min-h-screen w-full relative overflow-hidden">
                {/* Background blobs */}
                <div className="absolute -top-40 -right-40 w-96 h-96 bg-gradient-to-r from-blue-400 to-purple-600 rounded-full mix-blend-multiply filter blur-2xl opacity-30 animate-fade-in"></div>
                <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-gradient-to-r from-indigo-400 to-pink-600 rounded-full mix-blend-multiply filter blur-2xl opacity-30 animate-fade-in" style={{ animationDelay: '200ms' }}></div>

                <div className="relative z-10 max-w-6xl mx-auto px-6 pt-24 pb-16">
                    {/* Hero */}
                    <div className="text-center">
                        <div className="inline-flex items-center px-4 py-2 rounded-full bg-white/70 backdrop-blur-sm border border-white/40 text-blue-800 text-sm font-semibold mb-6 animate-fade-in">
                            Built for speed, security and scale
                        </div>
                        <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight animate-fade-in-delay">
                            Start accepting payments with <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600">PayFast Merchant</span>
                        </h1>
                        <p className="mt-4 text-gray-600 text-lg max-w-3xl mx-auto animate-slide-up">
                            Simple onboarding, instant settlements, and a powerful dashboard to track every rupee. Get set up in minutes.
                        </p>

                        <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center animate-scale-in">
                            <a href="/signup" className="group inline-flex items-center justify-center px-8 py-4 text-lg font-semibold text-white bg-gradient-to-r from-blue-600 to-indigo-600 rounded-2xl shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-300">
                                Create Merchant Account
                                <svg className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" /></svg>
                            </a>
                            <a href="/signin" className="group inline-flex items-center justify-center px-8 py-4 text-lg font-semibold text-gray-700 bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg hover:shadow-xl border border-gray-200/50 transform hover:scale-105 transition-all duration-300">
                                Sign In
                                <svg className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
                            </a>
                        </div>
                    </div>

                    {/* Benefits */}
                    <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6">
                        <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-xl border border-white/20 animate-slide-up">
                            <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-xl flex items-center justify-center text-white text-2xl mb-4">💳</div>
                            <div className="font-semibold text-gray-900 mb-1">Multiple payment modes</div>
                            <div className="text-sm text-gray-600">UPI, cards and bank transfers—all supported out of the box.</div>
                        </div>
                        <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-xl border border-white/20 animate-slide-up" style={{ animationDelay: '150ms' }}>
                            <div className="w-12 h-12 bg-gradient-to-r from-green-500 to-emerald-600 rounded-xl flex items-center justify-center text-white text-2xl mb-4">⚡</div>
                            <div className="font-semibold text-gray-900 mb-1">Fast settlements</div>
                            <div className="text-sm text-gray-600">Receive funds quickly with transparent fees and reports.</div>
                        </div>
                        <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-xl border border-white/20 animate-slide-up" style={{ animationDelay: '300ms' }}>
                            <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-pink-600 rounded-xl flex items-center justify-center text-white text-2xl mb-4">📊</div>
                            <div className="font-semibold text-gray-900 mb-1">Powerful dashboard</div>
                            <div className="text-sm text-gray-600">Track payments, refunds and payouts—everything in one place.</div>
                        </div>
                    </div>

                    {/* Stats */}
                    <div className="mt-16 bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 rounded-3xl p-10 text-white shadow-2xl">
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
                            <div className="animate-fade-in"><div className="text-3xl font-bold mb-1">₹50M+</div><div className="text-blue-100">Processed</div></div>
                            <div className="animate-fade-in" style={{ animationDelay: '150ms' }}><div className="text-3xl font-bold mb-1">99.9%</div><div className="text-blue-100">Uptime</div></div>
                            <div className="animate-fade-in" style={{ animationDelay: '300ms' }}><div className="text-3xl font-bold mb-1">24h</div><div className="text-blue-100">Settlement</div></div>
                            <div className="animate-fade-in" style={{ animationDelay: '450ms' }}><div className="text-3xl font-bold mb-1">1,000+</div><div className="text-blue-100">Businesses</div></div>
                        </div>
                    </div>
                </div>
            </div>
        );
    }

    // Look up merchant by session user ID
    const dbAny = prisma as any;
    const merchant = await dbAny.merchant.findUnique({
        where: { id: Number(session.user.id) },
        select: { id: true, name: true, email: true, number: true }
    });
    const balance = merchant ? await dbAny.merchantBalance.findUnique({ where: { merchantId: merchant.id } }) : null;
    const txns: any[] = merchant ? await dbAny.merchantTransaction.findMany({
        where: { merchantId: merchant.id },
        orderBy: { timestamp: 'desc' },
        take: 20
    }) : [];

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 overflow-auto">
            {/* Background elements */}
            <div className="absolute inset-0 overflow-hidden">
                <div className="absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-r from-blue-400 to-purple-600 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse"></div>
                <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-gradient-to-r from-indigo-400 to-pink-600 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse" style={{ animationDelay: '2s' }}></div>
            </div>

            <div className="relative z-10 max-w-7xl mx-auto p-6 space-y-8">
                {/* Header */}
                <div className="relative overflow-hidden bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 rounded-2xl p-8 text-white shadow-xl animate-fade-in">
                    <div className="absolute inset-0 bg-gradient-to-r from-blue-600/90 via-purple-600/90 to-indigo-600/90 animate-pulse"></div>
                    <div className="relative z-10">
                        <div className="flex items-center justify-between">
                            <div>
                                <h1 className="text-4xl font-bold mb-2">
                                    Welcome back, {merchant?.name || 'Merchant'}! 🏪
                                </h1>
                                <p className="text-blue-100 text-lg">
                                    Your PayFast Merchant dashboard 
                                </p>
                            </div>
                            <div className="hidden md:block">
                                <div className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm">
                                    <span className="text-3xl">💎</span>
                                </div>
                            </div>
                        </div>
                    </div>
                    
                    {/* Animated background elements */}
                    <div className="absolute -top-4 -right-4 w-24 h-24 bg-white/10 rounded-full animate-bounce"></div>
                    <div className="absolute -bottom-4 -left-4 w-16 h-16 bg-white/10 rounded-full animate-pulse"></div>
                    
                    {/* Logout button */}
                    <div className="absolute top-6 right-6 z-50">
                        <LogoutButton />
                    </div>
                </div>

                {/* Balance Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 animate-slide-up">
                    {/* Total Balance Card */}
                    <div className="bg-gradient-to-br from-emerald-500 to-green-600 rounded-2xl p-6 text-white shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1">
                        <div className="flex items-center justify-between mb-4">
                            <div className="text-sm font-medium opacity-90">Total Balance</div>
                            <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
                                <span className="text-lg">💰</span>
                            </div>
                        </div>
                        <div className="text-3xl font-bold mb-1">
                            ₹{((balance?.amount || 0) / 100).toFixed(2)}
                        </div>
                        <div className="text-xs opacity-75">Available for withdrawal</div>
                        <div className="absolute -bottom-2 -right-2 w-16 h-16 bg-white/10 rounded-full"></div>
                    </div>

                    {/* Merchant Info Card */}
                    <div className="bg-gradient-to-br from-blue-500 to-indigo-600 rounded-2xl p-6 text-white shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1">
                        <div className="flex items-center justify-between mb-4">
                            <div className="text-sm font-medium opacity-90">Merchant ID</div>
                            <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
                                <span className="text-lg">📱</span>
                            </div>
                        </div>
                        <div className="text-xl font-bold mb-1">
                            {merchant?.number}
                        </div>
                        <div className="text-xs opacity-75">Your unique merchant identifier</div>
                        <div className="absolute -bottom-2 -right-2 w-16 h-16 bg-white/10 rounded-full"></div>
                    </div>

                    {/* Transactions Count */}
                    <div className="bg-gradient-to-br from-purple-500 to-pink-600 rounded-2xl p-6 text-white shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1">
                        <div className="flex items-center justify-between mb-4">
                            <div className="text-sm font-medium opacity-90">Total Transactions</div>
                            <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
                                <span className="text-lg">📊</span>
                            </div>
                        </div>
                        <div className="text-3xl font-bold mb-1">
                            {txns.length}
                        </div>
                        <div className="text-xs opacity-75">Successful payments received</div>
                        <div className="absolute -bottom-2 -right-2 w-16 h-16 bg-white/10 rounded-full"></div>
                    </div>
                </div>

                {/* Recent Payments Section */}
                <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-xl border border-white/20 animate-scale-in">
                    <h3 className="text-xl font-bold text-gray-900 mb-6 flex items-center">
                        <span className="w-8 h-8 bg-gradient-to-r from-green-500 to-blue-600 rounded-lg flex items-center justify-center mr-3">
                            <span className="text-white text-sm">💳</span>
                        </span>
                        Recent Payments
                    </h3>
                    
                    {txns.length === 0 ? (
                        <div className="text-center py-12">
                            <div className="w-16 h-16 bg-gradient-to-r from-gray-100 to-gray-200 rounded-full flex items-center justify-center mx-auto mb-4">
                                <div className="text-3xl">📋</div>
                            </div>
                            <div className="text-gray-500 font-medium">No payments yet</div>
                            <div className="text-sm text-gray-400 mt-1">Your payment history will appear here</div>
                        </div>
                    ) : (
                        <div className="space-y-3 max-h-96 overflow-y-auto pr-2">
                            {txns.map((t: any, index: number) => (
                                <div 
                                    key={t.id} 
                                    className="flex items-center space-x-4 p-4 hover:bg-gradient-to-r hover:from-green-50 hover:to-emerald-50 rounded-xl transition-all duration-300 transform hover:scale-[1.02] group animate-slide-up"
                                    style={{ animationDelay: `${index * 100}ms` }}
                                >
                                    <div className="w-12 h-12 bg-gradient-to-r from-green-100 to-emerald-100 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                                        <div className="text-xl">💰</div>
                                    </div>
                                    <div className="flex-1">
                                        <div className="font-semibold text-gray-900 group-hover:text-green-900 transition-colors">
                                            Payment Received
                                        </div>
                                        <div className="text-sm text-gray-500 group-hover:text-green-600 transition-colors">
                                            {new Date(t.timestamp).toLocaleDateString('en-US', {
                                                month: 'short',
                                                day: 'numeric',
                                                hour: '2-digit',
                                                minute: '2-digit'
                                            })}
                                        </div>
                                    </div>
                                    <div className="text-right">
                                        <div className="font-bold text-lg text-green-600 group-hover:scale-105 transition-transform">
                                            +₹{(t.amount / 100).toFixed(2)}
                                        </div>
                                        <div className="text-xs text-gray-400">
                                            Success
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>

                {/* Quick Stats */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 animate-fade-in">
                    <div className="bg-gradient-to-br from-blue-50 to-cyan-100 p-6 rounded-xl border border-blue-200/50 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
                        <div className="flex items-center space-x-3">
                            <div className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center">
                                <span className="text-white text-xl">⚡</span>
                            </div>
                            <div>
                                <div className="text-sm text-blue-600 font-medium">Avg. Transaction</div>
                                <div className="text-2xl font-bold text-blue-700">
                                    ₹{txns.length > 0 ? ((txns.reduce((sum: number, t: any) => sum + t.amount, 0) / txns.length) / 100).toFixed(0) : '0'}
                                </div>
                            </div>
                        </div>
                    </div>
                    
                    <div className="bg-gradient-to-br from-green-50 to-emerald-100 p-6 rounded-xl border border-green-200/50 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
                        <div className="flex items-center space-x-3">
                            <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center">
                                <span className="text-white text-xl">📈</span>
                            </div>
                            <div>
                                <div className="text-sm text-green-600 font-medium">This Month</div>
                                <div className="text-2xl font-bold text-green-700">+{txns.length}</div>
                            </div>
                        </div>
                    </div>
                    
                    <div className="bg-gradient-to-br from-purple-50 to-pink-100 p-6 rounded-xl border border-purple-200/50 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
                        <div className="flex items-center space-x-3">
                            <div className="w-12 h-12 bg-purple-500 rounded-full flex items-center justify-center">
                                <span className="text-white text-xl">🏆</span>
                            </div>
                            <div>
                                <div className="text-sm text-purple-600 font-medium">Status</div>
                                <div className="text-2xl font-bold text-purple-700">Active</div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Bottom spacer */}
                <div className="h-8"></div>
            </div>
        </div>
    );
}