"use client"

import { signOut } from "next-auth/react";

export function LogoutButton() {
    const handleLogout = async () => {
        await signOut({ callbackUrl: "/" });
    };

    return (
        <button 
            onClick={handleLogout}
            className="bg-white/30 backdrop-blur-md text-white px-5 py-2.5 rounded-full text-sm font-bold hover:bg-white/40 transition-all duration-200 transform hover:scale-105 shadow-lg border border-white/40 hover:shadow-xl"
        >
            Logout
        </button>
    );
}
