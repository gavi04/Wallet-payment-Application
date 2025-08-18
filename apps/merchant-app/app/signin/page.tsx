"use client"

import { useState } from "react";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import { Card } from "@repo/ui/card";
import { TextInput } from "@repo/ui/textinput";
import { Button } from "@repo/ui/button";

export default function MerchantSignin() {
  const router = useRouter();
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setMessage(null);
    if (!phone || !password) {
      setMessage("Please enter phone and password");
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
        router.push("/");
      } else {
        const errorText = res?.error === "CredentialsSignin" ? "Invalid phone or password" : (res?.error || "Sign in failed");
        setMessage(errorText);
      }
    } catch (err) {
      setMessage("Unable to sign in. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-[#ebe6e6] p-6">
      <div className="w-full max-w-md">
        <Card title="Merchant Sign in">
          <form onSubmit={handleSubmit} className="space-y-4">
            <TextInput label="Phone number" placeholder="1231231231" onChange={setPhone} />
            <TextInput label="Password" placeholder="••••" type="password" onChange={setPassword} />
            {message && <div className="text-red-600 text-sm">{message}</div>}
            <Button type="submit" disabled={loading}>{loading ? "Signing in..." : "Sign in"}</Button>
          </form>
          <div className="text-sm text-gray-600 mt-4">
            Don't have an account? <a className="text-blue-700 underline" href="/signup">Sign up</a>
          </div>
        </Card>
      </div>
    </div>
  );
}


