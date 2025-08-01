"use client"

import { useSearchParams } from 'next/navigation'
import { useState } from 'react'

export default function MockBankPage() {
    const searchParams = useSearchParams()
    const token = searchParams.get('token')
    const amount = searchParams.get('amount')
    const userId = searchParams.get('userId')
    
    const [isProcessing, setIsProcessing] = useState(false)
    const [customerId, setCustomerId] = useState('123456789')
    const [password, setPassword] = useState('demo123')

    const handlePayment = async (e: React.FormEvent) => {
        e.preventDefault()
        setIsProcessing(true)

        // Simulate bank processing delay
        await new Promise(resolve => setTimeout(resolve, 2000))

        try {
            const response = await fetch('http://localhost:3003/hdfcWebhook', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    token: token,
                    user_identifier: userId,
                    amount: amount
                })
            })

            const result = await response.json()

            if (result.message === 'Captured') {
                // Redirect back to user app with success
                window.location.href = 'http://localhost:3000/dashboard?payment=success'
            } else {
                alert('Payment failed. Please try again.')
                setIsProcessing(false)
            }
        } catch (error) {
            alert('Payment failed. Please try again.')
            setIsProcessing(false)
        }
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-900 to-blue-700 flex items-center justify-center p-4">
            <div className="bg-white rounded-lg shadow-2xl p-8 w-full max-w-md">
                <div className="text-center mb-8">
                    <div className="text-3xl font-bold text-blue-900 mb-2">🏦 HDFC Bank</div>
                    <div className="text-gray-600">NetBanking Login</div>
                </div>

                <div className="bg-gray-50 rounded-lg p-4 mb-6 text-center">
                    <div className="text-sm text-gray-600 mb-1">Payment Amount</div>
                    <div className="text-2xl font-bold text-blue-900">
                        ₹{amount ? (parseInt(amount) / 100) : 0}
                    </div>
                </div>

                <form onSubmit={handlePayment}>
                    <div className="mb-4">
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Customer ID
                        </label>
                        <input
                            type="text"
                            value={customerId}
                            onChange={(e) => setCustomerId(e.target.value)}
                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                            placeholder="Enter Customer ID"
                        />
                    </div>

                    <div className="mb-6">
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Password
                        </label>
                        <input
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                            placeholder="Enter Password"
                        />
                    </div>

                    <button
                        type="submit"
                        disabled={isProcessing}
                        className="w-full bg-blue-900 text-white py-3 px-4 rounded-md hover:bg-blue-800 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                    >
                        {isProcessing ? 'Processing...' : 'Pay Now'}
                    </button>
                </form>

                {isProcessing && (
                    <div className="text-center mt-6">
                        <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-blue-900 mb-2"></div>
                        <div className="text-gray-600">Processing payment...</div>
                    </div>
                )}

                <div className="text-center mt-6 text-xs text-gray-500">
                    🔒 This is a secure connection. Your payment is protected.
                </div>
            </div>
        </div>
    )
} 