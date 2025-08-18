"use client"
import { Card } from "@repo/ui/card";
import Link from "next/link";

export function QuickActions() {
    const actions = [
        {
            title: "Add Money",
            description: "Add money to your wallet",
            icon: "💰",
            href: "/transfer",
            color: "bg-green-500 hover:bg-green-600"
        },
        {
            title: "Send Money",
            description: "Send money to contacts",
            icon: "📤",
            href: "/p2p",
            color: "bg-blue-500 hover:bg-blue-600"
        },
        {
            title: "Pay Merchant",
            description: "Pay to merchant by phone",
            icon: "🏪",
            href: "/pay-merchant",
            color: "bg-orange-500 hover:bg-orange-600"
        },
        {
            title: "View Transactions",
            description: "Check your transaction history",
            icon: "📋",
            href: "/transactions",
            color: "bg-purple-500 hover:bg-purple-600"
        }
    ];

    return (
        <Card title="Quick Actions">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {actions.map((action) => (
                    <Link key={action.title} href={action.href}>
                        <div className={`${action.color} text-white p-4 rounded-lg cursor-pointer transition-colors`}>
                            <div className="text-2xl mb-2">{action.icon}</div>
                            <div className="font-medium mb-1">{action.title}</div>
                            <div className="text-sm opacity-90">{action.description}</div>
                        </div>
                    </Link>
                ))}
            </div>
        </Card>
    );
} 