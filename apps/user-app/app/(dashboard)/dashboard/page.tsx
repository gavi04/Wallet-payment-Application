
"use client"
import { DashboardBalance } from "../../../components/DashboardBalance";
import { RecentTransactions } from "../../../components/RecentTransactions";
import { QuickActions } from "../../../components/QuickActions";
import { APP_NAME } from "../../lib/constants";
import { useSession } from "next-auth/react";


export default function Dashboard() {
    const { data: session } = useSession();
    const userName = session?.user?.name || "User";
   
    return (
        <div className="min-h-screen overflow-auto">
            <div className="max-w-7xl mx-auto p-6 space-y-8">
                {/* Header with animated gradient */}
                <div className="relative overflow-hidden bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 rounded-2xl p-8 text-white shadow-xl">
                    <div className="absolute inset-0 bg-gradient-to-r from-blue-600/90 via-purple-600/90 to-indigo-600/90 animate-pulse"></div>
                    <div className="relative z-10">
                        <div className="flex items-center justify-between">
                            <div>
                                <h1 className="text-4xl font-bold mb-2 animate-fade-in">
                                    Welcome back, {userName}! 👋
                                </h1>
                                <p className="text-blue-100 text-lg animate-fade-in-delay">
                                    Your {APP_NAME} dashboard is ready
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
                </div>
                
                {/* Balance Cards with enhanced styling */}
                <div className="transform transition-all duration-500 hover:scale-[1.01]">
                    <DashboardBalance />
                </div>
                
                {/* Main content grid */}
                <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
                    {/* Recent Transactions - takes 2 columns on xl screens */}
                    <div className="xl:col-span-2 transform transition-all duration-500 hover:scale-[1.01]">
                        <RecentTransactions />
                    </div>
                    
                    {/* Quick Actions - takes 1 column */}
                    <div className="transform transition-all duration-500 hover:scale-[1.01]">
                        <QuickActions />
                    </div>
                </div>
                
                {/* Stats Section */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="bg-gradient-to-br from-green-50 to-emerald-100 p-6 rounded-xl border border-green-200/50 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
                        <div className="flex items-center space-x-3">
                            <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center">
                                <span className="text-white text-xl">📈</span>
                            </div>
                            <div>
                                <div className="text-sm text-green-600 font-medium">This Month</div>
                                <div className="text-2xl font-bold text-green-700">+15%</div>
                            </div>
                        </div>
                    </div>
                    
                    <div className="bg-gradient-to-br from-blue-50 to-cyan-100 p-6 rounded-xl border border-blue-200/50 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
                        <div className="flex items-center space-x-3">
                            <div className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center">
                                <span className="text-white text-xl">⚡</span>
                            </div>
                            <div>
                                <div className="text-sm text-blue-600 font-medium">Avg. Speed</div>
                                <div className="text-2xl font-bold text-blue-700">2.3s</div>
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
                                <div className="text-2xl font-bold text-purple-700">Premium</div>
                            </div>
                        </div>
                    </div>
                </div>
                
                {/* Bottom spacer for scroll */}
                <div className="h-8"></div>
            </div>
        </div>
    );
}