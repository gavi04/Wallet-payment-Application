"use client"

import { useState } from "react";
import { useRouter } from "next/navigation";
import { signIn } from "next-auth/react";
import { Card } from "@repo/ui/card";
import { TextInput } from "@repo/ui/textinput";
import { Button } from "@repo/ui/button";
import Link from "next/link";

export default function SignupPage() {
    const router = useRouter();
    const [phone, setPhone] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState<{ type: "success" | "error"; text: string } | null>(null);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setMessage(null);

        if (!phone || !password) {
            setMessage({ type: "error", text: "Please enter phone and password" });
            return;
        }
        if (phone.length < 6) {
            setMessage({ type: "error", text: "Please enter a valid phone number" });
            return;
        }
        if (password.length < 4) {
            setMessage({ type: "error", text: "Password must be at least 4 characters" });
            return;
        }

        setLoading(true);
        try {
            const res = await signIn("credentials", {
                phone,
                password,
                redirect: false
            });

            if (res && !res.error) {
                router.push("/dashboard");
            } else {
                setMessage({ type: "error", text: res?.error || "Signup failed" });
            }
        } catch {
            setMessage({ type: "error", text: "Something went wrong. Please try again." });
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen w-full flex items-center justify-center bg-[#ebe6e6] p-6">
            <div className="w-full max-w-md">
                <Card title="Create your account">
                    <form onSubmit={handleSubmit} className="space-y-4">
                        <TextInput
                            label="Phone number"
                            placeholder="1231231231"
                            onChange={(v) => setPhone(v)}
                        />
                        <TextInput
                            label="Password"
                            placeholder="••••"
                            type="password"
                            onChange={(v) => setPassword(v)}
                        />

                        {message && (
                            <div
                                className={`p-3 rounded-md ${
                                    message.type === "success"
                                        ? "bg-green-50 border border-green-200 text-green-800"
                                        : "bg-red-50 border border-red-200 text-red-800"
                                }`}
                            >
                                <div className="text-sm font-medium">{message.text}</div>
                            </div>
                        )}

                        <Button type="submit" disabled={loading}>
                            {loading ? "Creating..." : "Create account"}
                        </Button>
                    </form>

                    <div className="text-sm text-gray-600 mt-4">
                        Already have an account?{" "}
                        <Link href="/api/auth/signin" className="text-blue-700 hover:underline">
                            Sign in
                        </Link>
                    </div>
                </Card>
            </div>
        </div>
    );
}


