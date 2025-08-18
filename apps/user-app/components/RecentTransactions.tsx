"use client"
import { Card } from "@repo/ui/card";
import { useState, useEffect } from "react";
import { getTransactions } from "../app/lib/actions/getTransactions";

interface Transaction {
    id: number;
    type: 'onramp' | 'p2p';
    amount: number;
    status?: string;
    provider?: string;
    timestamp?: string;
    startTime?: string;
    fromUser?: { name: string | null; number: string };
    toUser?: { name: string | null; number: string };
    fromUserId?: number;
    toUserId?: number;
}

export function RecentTransactions() {
    const [transactions, setTransactions] = useState<Transaction[]>([]);
    const [loading, setLoading] = useState(true);
    const [currentUserId, setCurrentUserId] = useState<number | null>(null);

    useEffect(() => {
        const fetchTransactions = async () => {
            const result = await getTransactions();
            if (result.onRampTransactions || result.p2pTransactions) {
                const allTransactions = [
                    ...(result.onRampTransactions || []).map(t => ({ ...t, type: 'onramp' as const })),
                    ...(result.p2pTransactions || []).map(t => ({ ...t, type: 'p2p' as const }))
                ].sort((a, b) => new Date(b.timestamp || b.startTime).getTime() - new Date(a.timestamp || a.startTime).getTime());
                
                setTransactions(allTransactions.slice(0, 5)); // Show only 5 most recent
                if (result.currentUserId) setCurrentUserId(result.currentUserId);
            }
            setLoading(false);
        };
        fetchTransactions();
    }, []);

    const formatDate = (dateString: string) => {
        return new Date(dateString).toLocaleDateString('en-US', {
            month: 'short',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
    };

    const getTransactionIcon = (transaction: Transaction) => {
        if (transaction.type === 'onramp') {
            return '🏦';
        } else {
            const isReceived = currentUserId !== null && transaction.toUserId === currentUserId;
            return isReceived ? '📥' : '📤';
        }
    };

    const getTransactionText = (transaction: Transaction) => {
        if (transaction.type === 'onramp') {
            return `Add Money - ${transaction.provider}`;
        } else {
            const isReceived = currentUserId !== null && transaction.toUserId === currentUserId;
            if (isReceived) {
                return `Received from ${transaction.fromUser?.name || 'Unknown'}`;
            } else {
                return `Sent to ${transaction.toUser?.name || 'Unknown'}`;
            }
        }
    };

    const getAmountColor = (transaction: Transaction) => {
        if (transaction.type === 'p2p' && currentUserId !== null && transaction.toUserId === currentUserId) {
            return 'text-green-600';
        }
        return 'text-gray-900';
    };

    if (loading) {
        return (
            <Card title="Recent Transactions">
                <div className="space-y-4">
                    {[1, 2, 3].map((i) => (
                        <div key={i} className="animate-pulse">
                            <div className="flex items-center space-x-3">
                                <div className="w-8 h-8 bg-gray-200 rounded-full"></div>
                                <div className="flex-1">
                                    <div className="h-4 bg-gray-200 rounded mb-1"></div>
                                    <div className="h-3 bg-gray-200 rounded w-24"></div>
                                </div>
                                <div className="h-4 bg-gray-200 rounded w-16"></div>
                            </div>
                        </div>
                    ))}
                </div>
            </Card>
        );
    }

    return (
        <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-xl border border-white/20">
            <h3 className="text-xl font-bold text-gray-900 mb-6 flex items-center">
                <span className="w-8 h-8 bg-gradient-to-r from-green-500 to-blue-600 rounded-lg flex items-center justify-center mr-3">
                    <span className="text-white text-sm">📊</span>
                </span>
                Recent Transactions
            </h3>
            
            {transactions.length === 0 ? (
                <div className="text-center py-12">
                    <div className="w-16 h-16 bg-gradient-to-r from-gray-100 to-gray-200 rounded-full flex items-center justify-center mx-auto mb-4">
                        <div className="text-3xl">📋</div>
                    </div>
                    <div className="text-gray-500 font-medium">No recent transactions</div>
                    <div className="text-sm text-gray-400 mt-1">Your transaction history will appear here</div>
                </div>
            ) : (
                <div className="space-y-3 max-h-96 overflow-y-auto pr-2">
                    {transactions.map((transaction, index) => (
                        <div 
                            key={`${transaction.type}-${transaction.id}`} 
                            className="flex items-center space-x-4 p-4 hover:bg-gradient-to-r hover:from-blue-50 hover:to-indigo-50 rounded-xl transition-all duration-300 transform hover:scale-[1.02] group animate-slide-up"
                            style={{ animationDelay: `${index * 100}ms` }}
                        >
                            <div className="w-12 h-12 bg-gradient-to-r from-blue-100 to-indigo-100 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                                <div className="text-xl">
                                    {getTransactionIcon(transaction)}
                                </div>
                            </div>
                            <div className="flex-1">
                                <div className="font-semibold text-gray-900 group-hover:text-blue-900 transition-colors">
                                    {getTransactionText(transaction)}
                                </div>
                                <div className="text-sm text-gray-500 group-hover:text-blue-600 transition-colors">
                                    {formatDate(transaction.timestamp || transaction.startTime)}
                                </div>
                            </div>
                            <div className="text-right">
                                <div className={`font-bold text-lg ${getAmountColor(transaction)} group-hover:scale-105 transition-transform`}>
                                    {transaction.type === 'p2p' && currentUserId !== null && transaction.toUserId === currentUserId ? '+' : ''}₹{(transaction.amount / 100).toFixed(2)}
                                </div>
                                <div className="text-xs text-gray-400 capitalize">
                                    {transaction.type === 'onramp' ? transaction.status : 'completed'}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}
            
            <div className="mt-6 pt-4 border-t border-gray-200/50">
                <a 
                    href="/transactions" 
                    className="inline-flex items-center text-blue-600 hover:text-blue-800 text-sm font-semibold group transition-all duration-300"
                >
                    View all transactions
                    <svg className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                </a>
            </div>
        </div>
    );
} 