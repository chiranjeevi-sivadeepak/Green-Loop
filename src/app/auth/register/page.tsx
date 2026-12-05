"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { User, Mail, Lock, Building, Users, Truck } from "lucide-react";
import SpecularButton from "@/components/ui/SpecularButton";
import GoogleAuthButton from "@/components/auth/GoogleAuthButton";

export default function RegisterPage() {
  const router = useRouter();
  const [role, setRole] = useState<"Household" | "Business" | "Recycler" | "NGO">("Household");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !password) {
      setError("Please fill in all fields");
      return;
    }
    setError("");
    setLoading(true);

    try {
      const res = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password, role }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Failed to create account");
      }

      localStorage.setItem('greenloop-user', JSON.stringify(data.user));
      setSuccess("Account created successfully! Redirecting...");
      setTimeout(() => {
        router.push("/dashboard");
      }, 1500);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Failed to create account");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#050505] text-white flex flex-col justify-center items-center p-6 relative overflow-hidden">
      <div className="w-full max-w-2xl z-10">
        <div className="flex flex-col items-center mb-8">
          <div className="bg-green-500/10 p-4 rounded-full mb-4 border border-green-500/20">
            <Image src="/greenloop-logo.webp" alt="GreenLoop logo" width={538} height={469} className="h-10 w-11 object-contain" />
          </div>
          <h1 className="text-3xl font-bold tracking-tight mb-2">Join GreenLoop</h1>
          <p className="text-neutral-400 text-center text-sm">
            Create an account to start your journey towards a greener future.
          </p>
        </div>

        <div className="bg-[#0c0c0c]/85 border border-neutral-800 rounded-2xl p-8 shadow-2xl backdrop-blur-md">
          
          {error && (
            <div className="mb-6 p-3 bg-red-950/30 border border-red-500/30 text-red-400 text-sm rounded-lg">
              {error}
            </div>
          )}

          {success && (
            <div className="mb-6 p-3 bg-green-950/30 border border-green-500/30 text-green-400 text-sm rounded-lg">
              {success}
            </div>
          )}

          <div>
            {/* Role Selection */}
            <div className="mb-8">
              <h2 className="text-xs font-semibold mb-4 text-neutral-400 uppercase tracking-wider">Select Your Role</h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                {([
                  { name: 'Household', icon: User },
                  { name: 'Business', icon: Building },
                  { name: 'Recycler', icon: Truck },
                  { name: 'NGO', icon: Users },
                ] as const).map((item) => {
                  const Icon = item.icon;
                  const isSelected = role === item.name;
                  return (
                    <button
                      key={item.name}
                      type="button"
                      onClick={() => setRole(item.name)}
                      className={`flex flex-col items-center justify-center p-4 rounded-xl border transition-all ${
                        isSelected 
                          ? "border-green-500 bg-green-500/15 text-green-400 shadow-[0_0_15px_rgba(34,197,94,0.15)]" 
                          : "border-neutral-800 bg-[#121212] hover:border-neutral-700 text-neutral-400"
                      }`}
                    >
                      <Icon className={`w-6 h-6 mb-2 ${isSelected ? "text-green-400" : "text-neutral-500"}`} />
                      <span className="text-xs font-semibold">{item.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Input Form */}
            <form onSubmit={handleRegister} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-semibold text-neutral-400 uppercase tracking-wider">Full Name</label>
                  <div className="relative">
                    <User className="absolute left-3 top-3 w-5 h-5 text-neutral-500" />
                    <input 
                      type="text" 
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="John Doe"
                      className="w-full bg-[#121212] border border-neutral-800 rounded-lg py-3 pl-10 pr-4 text-white focus:outline-none focus:border-green-500 focus:ring-1 focus:ring-green-500 transition-all text-sm"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-semibold text-neutral-400 uppercase tracking-wider">Email Address</label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-3 w-5 h-5 text-neutral-500" />
                    <input 
                      type="email" 
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="name@example.com"
                      className="w-full bg-[#121212] border border-neutral-800 rounded-lg py-3 pl-10 pr-4 text-white focus:outline-none focus:border-green-500 focus:ring-1 focus:ring-green-500 transition-all text-sm"
                    />
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-semibold text-neutral-400 uppercase tracking-wider">Password</label>
                <div className="relative">
                  <Lock className="absolute left-3 top-3 w-5 h-5 text-neutral-500" />
                  <input 
                    type="password" 
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full bg-[#121212] border border-neutral-800 rounded-lg py-3 pl-10 pr-4 text-white focus:outline-none focus:border-green-500 focus:ring-1 focus:ring-green-500 transition-all text-sm"
                  />
                </div>
              </div>

              <div className="pt-2">
                <SpecularButton
                  type="submit"
                  disabled={loading}
                  radius={12}
                  lineColor="#22c55e"
                  baseColor="#15803d"
                  textColor="#ffffff"
                  intensity={1.2}
                  autoAnimate={true}
                  className="w-full"
                >
                  {loading ? "Creating Account..." : "Create Account"}
                </SpecularButton>
              </div>
            </form>

            <div className="flex items-center gap-4 py-4">
              <div className="h-px flex-1 bg-neutral-900"></div>
              <span className="text-[10px] uppercase tracking-wider text-neutral-500">Or sign up with</span>
              <div className="h-px flex-1 bg-neutral-900"></div>
            </div>
            <GoogleAuthButton role={role} />
          </div>

        </div>

        <p className="mt-8 text-center text-sm text-neutral-400">
          Already have an account?{" "}
          <Link href="/auth/login" className="text-green-500 hover:text-green-400 font-medium">
            Sign In
          </Link>
        </p>
      </div>
    </div>
  );
}
