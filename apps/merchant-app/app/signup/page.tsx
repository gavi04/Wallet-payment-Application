"use client"

import { useState } from "react";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import { Card } from "@repo/ui/card";
import { TextInput } from "@repo/ui/textinput";
import { Button } from "@repo/ui/button";

export default function MerchantSignup() {
  const router = useRouter();
  const [phone, setPhone] = useState("");
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setMessage(null);
    setLoading(true);
    const res = await signIn("credentials", {
      phone,
      name,
      password,
      redirect: false
    });
    setLoading(false);
    if (res && !res.error) {
      router.push("/");
    } else {
      setMessage(res?.error || "Signup failed");
    }
  };

  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-[#ebe6e6] p-6">
      <div className="w-full max-w-md">
        <Card title="Merchant Sign up">
          <form onSubmit={handleSubmit} className="space-y-4">
            <TextInput label="Phone number" placeholder="1231231231" onChange={setPhone} />
            <TextInput label="Name" placeholder="Your store name" onChange={setName} />
            <TextInput label="Password" placeholder="••••" type="password" onChange={setPassword} />
            {message && <div className="text-red-600 text-sm">{message}</div>}
            <Button type="submit" disabled={loading}>{loading ? "Creating..." : "Create account"}</Button>
          </form>
          <div className="text-sm text-gray-600 mt-4">
            Already have an account? <a className="text-blue-700 underline" href="/signin">Sign in</a>
          </div>
        </Card>
      </div>
    </div>
  );
}


