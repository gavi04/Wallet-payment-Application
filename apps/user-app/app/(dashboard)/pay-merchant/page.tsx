"use client"
import { useState, useEffect } from "react";
import { Card } from "@repo/ui/card";
import { TextInput } from "@repo/ui/textinput";
import { Button } from "@repo/ui/button";
import { Center } from "@repo/ui/center";
import { payMerchant } from "../../lib/actions/payMerchant";
import { getBalance } from "../../lib/actions/getBalance";
import { getMerchants } from "../../lib/actions/getMerchants";

interface Merchant {
    id: number;
    name: string | null;
    number: string;
    email: string | null;
}

export default function PayMerchantPage() {
    const [selectedMerchant, setSelectedMerchant] = useState<Merchant | null>(null);
    const [searchPhone, setSearchPhone] = useState("");
    const [amount, setAmount] = useState("");
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);
    const [balance, setBalance] = useState<{ amount: number; locked: number } | null>(null);
    const [merchants, setMerchants] = useState<Merchant[]>([]);
    const [dataLoading, setDataLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            const [balanceResult, merchantsResult] = await Promise.all([
                getBalance(),
                getMerchants()
            ]);
            
            if (balanceResult.amount !== undefined) {
                setBalance(balanceResult);
            }
            
            if (merchantsResult.merchants) {
                setMerchants(merchantsResult.merchants);
            }
            
            setDataLoading(false);
        };
        fetchData();
    }, []);

    // Clear message after 5 seconds
    useEffect(() => {
        if (message) {
            const timer = setTimeout(() => {
                setMessage(null);
            }, 5000);
            return () => clearTimeout(timer);
        }
    }, [message]);

    // Filter merchants based on search
    const filteredMerchants = merchants.filter(merchant => 
        merchant.number.includes(searchPhone) ||
        (merchant.name && merchant.name.toLowerCase().includes(searchPhone.toLowerCase()))
    );

    const handlePayment = async () => {
        if (!selectedMerchant || !amount) {
            setMessage({ type: 'error', text: 'Please select a merchant and enter amount' });
            return;
        }

        const amountInPaise = Number(amount) * 100;
        if (balance && amountInPaise > balance.amount) {
            setMessage({ 
                type: 'error', 
                text: `Insufficient balance. Available: ₹${(balance.amount / 100).toFixed(2)}` 
            });
            return;
        }

        setLoading(true);
        setMessage(null);

        try {
            const result = await payMerchant(selectedMerchant.number, amountInPaise);
            
            if (result.success) {
                setMessage({ type: 'success', text: result.message });
                setSelectedMerchant(null);
                setAmount("");
                setSearchPhone("");
                
                // Update balance after successful payment
                if (balance) {
                    setBalance({
                        ...balance,
                        amount: balance.amount - amountInPaise
                    });
                }
            } else {
                setMessage({ type: 'error', text: result.message });
            }
        } catch (error) {
            setMessage({ type: 'error', text: 'Payment failed. Please try again.' });
        } finally {
            setLoading(false);
        }
    };

    if (dataLoading) {
        return <div className="h-[90vh]">
            <Center>
                <Card title="Pay Merchant">
                    <div className="min-w-80 pt-2 text-center">
                        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-900 mx-auto mb-4"></div>
                        <div>Loading...</div>
                    </div>
                </Card>
            </Center>
        </div>
    }

    return <div className="h-[90vh]">
        <Center>
            <Card title="Pay Merchant">
                <div className="min-w-80 pt-2">
                    {balance && (
                        <div className="mb-4 p-3 bg-blue-50 border border-blue-200 rounded-md">
                            <div className="text-sm text-blue-800">
                                Available Balance: <span className="font-semibold">₹{(balance.amount / 100).toFixed(2)}</span>
                            </div>
                        </div>
                    )}

                    <div className="mb-4">
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Search & Select Merchant
                        </label>
                        <TextInput
                            placeholder="Search by phone number or name..."
                            onChange={(value) => setSearchPhone(value)}
                        />
                        <div className="max-h-48 overflow-y-auto border border-gray-300 rounded-md mt-2">
                            {filteredMerchants.length === 0 ? (
                                <div className="p-3 text-center text-gray-500">
                                    {searchPhone ? 'No merchants found' : 'No merchants available'}
                                </div>
                            ) : (
                                filteredMerchants.map((merchant) => (
                                    <div
                                        key={merchant.id}
                                        onClick={() => setSelectedMerchant(merchant)}
                                        className={`p-3 cursor-pointer hover:bg-gray-50 border-b border-gray-200 last:border-b-0 ${
                                            selectedMerchant?.id === merchant.id ? 'bg-blue-50 border-blue-200' : ''
                                        }`}
                                    >
                                        <div className="flex items-center">
                                            <div className="w-8 h-8 bg-orange-100 rounded-full flex items-center justify-center mr-3">
                                                <span className="text-orange-600 font-semibold text-sm">
                                                    🏪
                                                </span>
                                            </div>
                                            <div>
                                                <div className="font-medium text-gray-900">
                                                    {merchant.name && merchant.name.trim() !== '' ? merchant.name : 'Merchant'}
                                                </div>
                                                <div className="text-sm text-gray-500">
                                                    {merchant.number}
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                ))
                            )}
                        </div>
                    </div>

                    {selectedMerchant && (
                        <div className="mb-4 p-3 bg-green-50 border border-green-200 rounded-md">
                            <div className="text-sm text-green-800">
                                Selected: <span className="font-medium">{selectedMerchant.name && selectedMerchant.name.trim() !== '' ? selectedMerchant.name : 'Merchant'}</span>
                            </div>
                            <div className="text-xs text-green-600">{selectedMerchant.number}</div>
                        </div>
                    )}

                    <TextInput 
                        placeholder="Amount" 
                        label="Amount (in INR)" 
                        onChange={(value) => setAmount(value)} 
                    />

                    {message && (
                        <div className={`mt-4 p-3 rounded-md ${
                            message.type === 'success' 
                                ? 'bg-green-50 border border-green-200 text-green-800' 
                                : 'bg-red-50 border border-red-200 text-red-800'
                        }`}>
                            <div className="text-sm font-medium">{message.text}</div>
                        </div>
                    )}
                    
                    <div className="pt-4 flex justify-center">
                        <Button 
                            onClick={handlePayment}
                            disabled={!selectedMerchant || !amount || loading}
                        >
                            {loading ? 'Processing...' : `Pay ₹${amount || '0'}`}
                        </Button>
                    </div>

                    <div className="mt-4 p-3 bg-gray-50 border border-gray-200 rounded-md">
                        <div className="text-xs text-gray-600">
                            💡 <strong>Tip:</strong> Search and select a merchant from the list above, then enter the payment amount.
                        </div>
                    </div>
                </div>
            </Card>
        </Center>
    </div>
}
