"use client"
import { Card } from "@repo/ui/card";
import { useState, useEffect } from "react";
import { getTransactions } from "../app/lib/actions/getTransactions";

interface OnRampTransaction {
    id: number;
    status: string;
    amount: number;
    provider: string;
    startTime: string;
    token: string;
}

interface P2PTransaction {
    id: number;
    amount: number;
    timestamp: string;
    fromUserId: number;
    toUserId: number;
    fromUser: {
        name: string | null;
        number: string;
    };
    toUser: {
        name: string | null;
        number: string;
    };
}

interface TransactionsData {
    onRampTransactions: OnRampTransaction[];
    p2pTransactions: P2PTransaction[];
}

export function TransactionsCard() {
    const [transactions, setTransactions] = useState<TransactionsData | null>(null);
    const [loading, setLoading] = useState(true);
    const [activeTab, setActiveTab] = useState<'all' | 'onramp' | 'p2p'>('all');
    const [currentUserId, setCurrentUserId] = useState<number | null>(null);

    useEffect(() => {
        const fetchTransactions = async () => {
            const result = await getTransactions();
            if (result.onRampTransactions || result.p2pTransactions) {
                setTransactions({
                    onRampTransactions: result.onRampTransactions || [],
                    p2pTransactions: result.p2pTransactions || []
                });
                if (result.currentUserId) setCurrentUserId(result.currentUserId);
            }
            setLoading(false);
        };
        fetchTransactions();
    }, []);

    const formatDate = (dateString: string) => {
        return new Date(dateString).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'short',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
    };

    const getStatusColor = (status: string) => {
        switch (status) {
            case 'Success':
                return 'text-green-600 bg-green-100';
            case 'Processing':
                return 'text-yellow-600 bg-yellow-100';
            case 'Failure':
                return 'text-red-600 bg-red-100';
            default:
                return 'text-gray-600 bg-gray-100';
        }
    };

    const getTransactionIcon = (type: 'onramp' | 'p2p', isReceived?: boolean) => {
        if (type === 'onramp') {
            return '🏦';
        } else {
            return isReceived ? '📥' : '📤';
        }
    };

    const getTransactionType = (type: 'onramp' | 'p2p', isReceived?: boolean) => {
        if (type === 'onramp') {
            return 'Add Money';
        } else {
            return isReceived ? 'Received' : 'Sent';
        }
    };

    if (loading) {
        return (
            <div className="h-[90vh] flex items-center justify-center">
                <div className="text-center">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-900 mx-auto mb-4"></div>
                    <div className="text-gray-600">Loading transactions...</div>
                </div>
            </div>
        );
    }

    const allTransactions = [
        ...(transactions?.onRampTransactions || []).map(t => ({ ...t, type: 'onramp' as const })),
        ...(transactions?.p2pTransactions || []).map(t => ({ ...t, type: 'p2p' as const }))
    ].sort((a, b) => new Date(b.timestamp || b.startTime).getTime() - new Date(a.timestamp || a.startTime).getTime());

    const filteredTransactions = activeTab === 'all' ? allTransactions :
        activeTab === 'onramp' ? (transactions?.onRampTransactions || []).map(t => ({ ...t, type: 'onramp' as const })) :
        (transactions?.p2pTransactions || []).map(t => ({ ...t, type: 'p2p' as const }));

    return (
        <div className="max-w-4xl mx-auto p-6">
            <Card title="Transaction History">
                <div className="mb-6">
                    <div className="flex space-x-2 border-b border-gray-200">
                        <button
                            onClick={() => setActiveTab('all')}
                            className={`px-4 py-2 font-medium text-sm rounded-t-lg ${
                                activeTab === 'all' 
                                    ? 'text-blue-600 border-b-2 border-blue-600 bg-blue-50' 
                                    : 'text-gray-500 hover:text-gray-700'
                            }`}
                        >
                            All Transactions
                        </button>
                        <button
                            onClick={() => setActiveTab('onramp')}
                            className={`px-4 py-2 font-medium text-sm rounded-t-lg ${
                                activeTab === 'onramp' 
                                    ? 'text-blue-600 border-b-2 border-blue-600 bg-blue-50' 
                                    : 'text-gray-500 hover:text-gray-700'
                            }`}
                        >
                            Add Money
                        </button>
                        <button
                            onClick={() => setActiveTab('p2p')}
                            className={`px-4 py-2 font-medium text-sm rounded-t-lg ${
                                activeTab === 'p2p' 
                                    ? 'text-blue-600 border-b-2 border-blue-600 bg-blue-50' 
                                    : 'text-gray-500 hover:text-gray-700'
                            }`}
                        >
                            P2P Transfers
                        </button>
                    </div>
                </div>

                {filteredTransactions.length === 0 ? (
                    <div className="text-center py-12">
                        <div className="text-6xl mb-4">📋</div>
                        <div className="text-xl font-medium text-gray-900 mb-2">No transactions yet</div>
                        <div className="text-gray-500">Your transaction history will appear here</div>
                    </div>
                ) : (
                    <div className="space-y-4">
                        {filteredTransactions.map((transaction) => {
                            const isP2P = transaction.type === 'p2p';
                            const isReceived = isP2P && currentUserId !== null && transaction.toUserId === currentUserId;
                            
                            return (
                                <div key={`${transaction.type}-${transaction.id}`} className="border border-gray-200 rounded-lg p-4 hover:bg-gray-50 transition-colors">
                                    <div className="flex items-center justify-between">
                                        <div className="flex items-center space-x-3">
                                            <div className="text-2xl">
                                                {getTransactionIcon(transaction.type, isReceived)}
                                            </div>
                                            <div>
                                                <div className="font-medium text-gray-900">
                                                    {getTransactionType(transaction.type, isReceived)}
                                                </div>
                                                <div className="text-sm text-gray-500">
                                                    {isP2P ? (
                                                        isReceived ? (
                                                            `From ${transaction.fromUser.name || 'Unknown'}`
                                                        ) : (
                                                            `To ${transaction.toUser.name || 'Unknown'}`
                                                        )
                                                    ) : (
                                                        `${transaction.provider}`
                                                    )}
                                                </div>
                                                <div className="text-xs text-gray-400">
                                                    {formatDate(transaction.timestamp || transaction.startTime)}
                                                </div>
                                            </div>
                                        </div>
                                        
                                        <div className="text-right">
                                            <div className={`font-bold text-lg ${
                                                isP2P && isReceived ? 'text-green-600' : 'text-gray-900'
                                            }`}>
                                                {isP2P && isReceived ? '+' : ''}₹{(transaction.amount / 100).toFixed(2)}
                                            </div>
                                            {isP2P ? (
                                                <div className="text-xs text-gray-500">
                                                    {isReceived ? 'Received' : 'Sent'}
                                                </div>
                                            ) : (
                                                <div className={`text-xs px-2 py-1 rounded-full ${getStatusColor(transaction.status)}`}>
                                                    {transaction.status}
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                )}
            </Card>
        </div>
    );
} 