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
            <Card title="Total Balance">
                <div className="text-center">
                    <div className="text-3xl font-bold text-green-600 mb-1">
                        ₹{((balance?.amount || 0) + (balance?.locked || 0)) / 100}
                    </div>
                    <div className="text-sm text-gray-500">Total Funds</div>
                </div>
            </Card>
            
            <Card title="Available Balance">
                <div className="text-center">
                    <div className="text-3xl font-bold text-blue-600 mb-1">
                        ₹{(balance?.amount || 0) / 100}
                    </div>
                    <div className="text-sm text-gray-500">Ready to Use</div>
                </div>
            </Card>
            
            <Card title="Locked Balance">
                <div className="text-center">
                    <div className="text-3xl font-bold text-orange-600 mb-1">
                        ₹{(balance?.locked || 0) / 100}
                    </div>
                    <div className="text-sm text-gray-500">In Processing</div>
                </div>
            </Card>
        </div>
    );
} 