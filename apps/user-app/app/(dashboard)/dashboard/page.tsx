
import { DashboardBalance } from "../../../components/DashboardBalance";
import { RecentTransactions } from "../../../components/RecentTransactions";
import { QuickActions } from "../../../components/QuickActions";

export default function() {
    return (
        <div className="max-w-7xl mx-auto p-6 space-y-8">
            <div>
                <h1 className="text-3xl font-bold text-gray-900 mb-2">Welcome back!</h1>
                <p className="text-gray-600">Here's what's happening with your account</p>
            </div>
            
            <DashboardBalance />
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <RecentTransactions />
                <QuickActions />
            </div>
        </div>
    );
}