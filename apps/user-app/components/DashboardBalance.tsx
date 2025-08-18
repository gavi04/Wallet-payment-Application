"use client"
import { Card } from "@repo/ui/card";
import { useState, useEffect } from "react";
import { getBalance } from "../app/lib/actions/getBalance";

export function DashboardBalance() {
    const [balance, setBalance] = useState<{ amount: number; locked: number } | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchBalance = async () => {
            const result = await getBalance();
            if (result.amount !== undefined) {
                setBalance(result);
            }
            setLoading(false);
        };
        fetchBalance();
    }, []);

    if (loading) {
        return (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                <Card title="Total Balance">
                    <div className="animate-pulse">
                        <div className="h-8 bg-gray-200 rounded mb-2"></div>
                        <div className="h-4 bg-gray-200 rounded"></div>
                    </div>
                </Card>
                <Card title="Available Balance">
                    <div className="animate-pulse">
                        <div className="h-8 bg-gray-200 rounded mb-2"></div>
                        <div className="h-4 bg-gray-200 rounded"></div>
                    </div>
                </Card>
                <Card title="Locked Balance">
                    <div className="animate-pulse">
                        <div className="h-8 bg-gray-200 rounded mb-2"></div>
                        <div className="h-4 bg-gray-200 rounded"></div>
                    </div>
                </Card>
            </div>
        );
    }

    return (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            {/* Total Balance Card */}
            <div className="bg-gradient-to-br from-emerald-500 to-green-600 rounded-2xl p-6 text-white shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1">
                <div className="flex items-center justify-between mb-4">
                    <div className="text-sm font-medium opacity-90">Total Balance</div>
                    <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
                        <span className="text-lg">💰</span>
                    </div>
                </div>
                <div className="text-3xl font-bold mb-1">
                    ₹{((balance?.amount || 0) + (balance?.locked || 0)) / 100}
                </div>
                <div className="text-xs opacity-75">All your funds combined</div>
                <div className="absolute -bottom-2 -right-2 w-16 h-16 bg-white/10 rounded-full"></div>
            </div>
            
            {/* Available Balance Card */}
            <div className="bg-gradient-to-br from-blue-500 to-indigo-600 rounded-2xl p-6 text-white shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1">
                <div className="flex items-center justify-between mb-4">
                    <div className="text-sm font-medium opacity-90">Available Balance</div>
                    <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
                        <span className="text-lg">⚡</span>
                    </div>
                </div>
                <div className="text-3xl font-bold mb-1">
                    ₹{(balance?.amount || 0) / 100}
                </div>
                <div className="text-xs opacity-75">Ready for transactions</div>
                <div className="absolute -bottom-2 -right-2 w-16 h-16 bg-white/10 rounded-full"></div>
            </div>
            
            {/* Locked Balance Card */}
            <div className="bg-gradient-to-br from-orange-500 to-red-500 rounded-2xl p-6 text-white shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1">
                <div className="flex items-center justify-between mb-4">
                    <div className="text-sm font-medium opacity-90">Locked Balance</div>
                    <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
                        <span className="text-lg">🔒</span>
                    </div>
                </div>
                <div className="text-3xl font-bold mb-1">
                    ₹{(balance?.locked || 0) / 100}
                </div>
                <div className="text-xs opacity-75">Currently processing</div>
                <div className="absolute -bottom-2 -right-2 w-16 h-16 bg-white/10 rounded-full"></div>
            </div>
        </div>
    );
} 