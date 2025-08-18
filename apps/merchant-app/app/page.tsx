import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";
import { authOptions } from "../lib/auth";
import prisma from "@repo/db/client";

export default async function MerchantHome() {
    const session: any = await getServerSession(authOptions as any);
    if (!session?.user?.id) {
        return (
            <div className="min-h-screen w-full flex items-center justify-center bg-[#ebe6e6] p-6">
                <div className="w-full max-w-md text-center">
                    <div className="bg-white rounded-lg shadow-lg p-8">
                        <div className="text-3xl font-bold text-gray-900 mb-4">🏪 Merchant Dashboard</div>
                        <div className="text-gray-600 mb-6">Access your merchant account to view payments and manage your business</div>
                        <div className="space-y-3">
                            <a 
                                href="/signin" 
                                className="block w-full bg-blue-600 text-white py-3 px-4 rounded-md hover:bg-blue-700 transition-colors font-medium"
                            >
                                Sign In
                            </a>
                            <a 
                                href="/signup" 
                                className="block w-full bg-green-600 text-white py-3 px-4 rounded-md hover:bg-green-700 transition-colors font-medium"
                            >
                                Create Merchant Account
                            </a>
                        </div>
                        <div className="mt-6 text-sm text-gray-500">
                            New to merchant services? Create an account to start receiving payments.
                        </div>
                    </div>
                </div>
            </div>
        );
    }

    // Look up merchant by session user ID
    const dbAny = prisma as any;
    const merchant = await dbAny.merchant.findUnique({
        where: { id: Number(session.user.id) },
        select: { id: true, name: true, email: true, number: true }
    });
    const balance = merchant ? await dbAny.merchantBalance.findUnique({ where: { merchantId: merchant.id } }) : null;
    const txns: any[] = merchant ? await dbAny.merchantTransaction.findMany({
        where: { merchantId: merchant.id },
        orderBy: { timestamp: 'desc' },
        take: 20
    }) : [];

    return (
        <div className="max-w-3xl mx-auto p-6 space-y-6">
            <div className="flex justify-between items-center">
                <div className="text-2xl font-semibold">Welcome, {merchant?.name || merchant?.number}</div>
                <a 
                    href="/api/auth/signout?callbackUrl=/signin" 
                    className="bg-red-600 text-white px-4 py-2 rounded-md hover:bg-red-700 transition-colors text-sm font-medium"
                >
                    Logout
                </a>
            </div>
            <div className="border rounded p-4 bg-white">
                <div className="text-gray-600">Merchant ID (phone)</div>
                <div className="text-lg font-medium">{merchant?.number}</div>
            </div>
            <div className="border rounded p-4 bg-white">
                <div className="text-gray-600">Balance</div>
                <div className="text-3xl font-bold">₹{((balance?.amount || 0) / 100).toFixed(2)}</div>
            </div>
            <div className="border rounded p-4 bg-white">
                <div className="text-lg font-semibold mb-3">Recent Payments</div>
                {txns.length === 0 ? (
                    <div className="text-gray-500">No payments yet</div>
                ) : (
                    <div className="space-y-2">
                        {txns.map((t: any) => (
                            <div key={t.id} className="flex justify-between text-sm">
                                <div>{new Date(t.timestamp).toLocaleString()}</div>
                                <div className="font-medium">+₹{(t.amount / 100).toFixed(2)}</div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}