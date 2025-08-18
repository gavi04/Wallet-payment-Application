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
        <Card title="Recent Transactions">
            {transactions.length === 0 ? (
                <div className="text-center py-8">
                    <div className="text-4xl mb-2">📋</div>
                    <div className="text-gray-500">No recent transactions</div>
                </div>
            ) : (
                <div className="space-y-4">
                    {transactions.map((transaction) => (
                        <div key={`${transaction.type}-${transaction.id}`} className="flex items-center space-x-3 p-3 hover:bg-gray-50 rounded-lg transition-colors">
                            <div className="text-xl">
                                {getTransactionIcon(transaction)}
                            </div>
                            <div className="flex-1">
                                <div className="font-medium text-gray-900">
                                    {getTransactionText(transaction)}
                                </div>
                                <div className="text-sm text-gray-500">
                                    {formatDate(transaction.timestamp || transaction.startTime)}
                                </div>
                            </div>
                            <div className={`font-semibold ${getAmountColor(transaction)}`}>
                                {transaction.type === 'p2p' && currentUserId !== null && transaction.toUserId === currentUserId ? '+' : ''}₹{(transaction.amount / 100).toFixed(2)}
                            </div>
                        </div>
                    ))}
                </div>
            )}
            
            <div className="mt-4 pt-4 border-t border-gray-200">
                <a href="/transactions" className="text-blue-600 hover:text-blue-800 text-sm font-medium">
                    View all transactions →
                </a>
            </div>
        </Card>
    );
} 