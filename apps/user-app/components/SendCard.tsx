"use client"
import { Button } from "@repo/ui/button";
import { Card } from "@repo/ui/card";
import { Center } from "@repo/ui/center";
import { TextInput } from "@repo/ui/textinput";
import { useState, useEffect } from "react";
import { p2pTransfer } from "../app/lib/actions/p2pTransfer";
import { getUsers } from "../app/lib/actions/getUsers";

interface User {
    id: number;
    name: string | null;
    number: string;
    email: string | null;
}

export function SendCard() {
    const [selectedUser, setSelectedUser] = useState<User | null>(null);
    const [amount, setAmount] = useState("");
    const [users, setUsers] = useState<User[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchUsers = async () => {
            const result = await getUsers();
            if (result.users) {
                setUsers(result.users);
            }
            setLoading(false);
        };
        fetchUsers();
    }, []);

    const handleSend = async () => {
        if (!selectedUser || !amount) {
            alert("Please select a contact and enter amount");
            return;
        }
        await p2pTransfer(selectedUser.number, Number(amount) * 100);
        setSelectedUser(null);
        setAmount("");
    };

    if (loading) {
        return <div className="h-[90vh]">
            <Center>
                <Card title="Send">
                    <div className="min-w-72 pt-2 text-center">
                        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-900 mx-auto mb-4"></div>
                        <div>Loading contacts...</div>
                    </div>
                </Card>
            </Center>
        </div>
    }

    return <div className="h-[90vh]">
        <Center>
            <Card title="Send Money">
                <div className="min-w-80 pt-2">
                    <div className="mb-4">
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Select Contact
                        </label>
                        <div className="max-h-48 overflow-y-auto border border-gray-300 rounded-md">
                            {users.map((user) => (
                                <div
                                    key={user.id}
                                    onClick={() => setSelectedUser(user)}
                                    className={`p-3 cursor-pointer hover:bg-gray-50 border-b border-gray-200 last:border-b-0 ${
                                        selectedUser?.id === user.id ? 'bg-blue-50 border-blue-200' : ''
                                    }`}
                                >
                                    <div className="flex items-center">
                                        <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center mr-3">
                                            <span className="text-blue-600 font-semibold text-sm">
                                                {user.name ? user.name.charAt(0).toUpperCase() : 'U'}
                                            </span>
                                        </div>
                                        <div>
                                            <div className="font-medium text-gray-900">
                                                {user.name || 'Unknown User'}
                                            </div>
                                            <div className="text-sm text-gray-500">
                                                {user.number}
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {selectedUser && (
                        <div className="mb-4 p-3 bg-green-50 border border-green-200 rounded-md">
                            <div className="text-sm text-green-800">
                                Selected: <span className="font-medium">{selectedUser.name || 'Unknown User'}</span>
                            </div>
                            <div className="text-xs text-green-600">{selectedUser.number}</div>
                        </div>
                    )}

                    <TextInput 
                        placeholder={"Amount"} 
                        label="Amount (in INR)" 
                        onChange={(value) => {
                            setAmount(value)
                        }} 
                    />
                    
                    <div className="pt-4 flex justify-center">
                        <Button 
                            onClick={handleSend}
                            disabled={!selectedUser || !amount}
                        >
                            Send ₹{amount || '0'}
                        </Button>
                    </div>
                </div>
            </Card>
        </Center>
    </div>
}