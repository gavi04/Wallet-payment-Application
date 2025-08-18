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
        <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-xl border border-white/20">
            <h3 className="text-xl font-bold text-gray-900 mb-6 flex items-center">
                <span className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg flex items-center justify-center mr-3">
                    <span className="text-white text-sm">⚡</span>
                </span>
                Quick Actions
            </h3>
            <div className="grid grid-cols-1 gap-4">
                {actions.map((action, index) => (
                    <Link key={action.title} href={action.href}>
                        <div className={`${action.color} text-white p-4 rounded-xl cursor-pointer transition-all duration-300 transform hover:scale-105 hover:shadow-lg relative overflow-hidden group`}
                             style={{ animationDelay: `${index * 100}ms` }}>
                            <div className="flex items-center space-x-3">
                                <div className="text-2xl">{action.icon}</div>
                                <div className="flex-1">
                                    <div className="font-semibold mb-1">{action.title}</div>
                                    <div className="text-sm opacity-90">{action.description}</div>
                                </div>
                                <div className="text-white/60 group-hover:text-white transition-colors">
                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                                    </svg>
                                </div>
                            </div>
                            
                            {/* Animated background element */}
                            <div className="absolute -top-2 -right-2 w-8 h-8 bg-white/10 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"></div>
                        </div>
                    </Link>
                ))}
            </div>
        </div>
    );
} 