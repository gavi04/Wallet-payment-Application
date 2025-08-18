import { Button } from "./button";

interface AppbarProps {
    user?: {
        name?: string | null;
    },
    // TODO: can u figure out what the type should be here?
    onSignin: any,
    onSignout: any
}

export const Appbar = ({
    user,
    onSignin,
    onSignout
}: AppbarProps) => {
    return (
        <div className="fixed top-4 left-1/2 transform -translate-x-1/2 z-50">
            <div className="flex items-center justify-between bg-white/80 backdrop-blur-md border border-white/20 shadow-xl rounded-full px-6 py-3 min-w-[1000px]">
                <div className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-indigo-600">
                    PayFast
                </div>
                <div className="flex items-center space-x-3">
                    {user && (
                        <span className="text-sm text-gray-600 hidden sm:block">
                            Hi, {user.name || 'User'}
                        </span>
                    )}
                    <button
                        onClick={user ? onSignout : onSignin}
                        className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-4 py-2 rounded-full text-sm font-medium hover:from-blue-700 hover:to-indigo-700 transition-all duration-300 transform hover:scale-105 shadow-lg"
                    >
                        {user ? "Logout" : "Login"}
                    </button>
                </div>
            </div>
        </div>
    );
}