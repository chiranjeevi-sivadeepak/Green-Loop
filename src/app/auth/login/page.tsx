"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Mail, Lock, Leaf } from "lucide-react";
import SpecularButton from "@/components/ui/SpecularButton";
import DotField from "@/components/ui/DotField";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // Load Google Client SDK
  useEffect(() => {
    const loadGoogleSdk = () => {
      if (document.getElementById("google-gsi-script")) return;
      const script = document.createElement("script");
      script.src = "https://accounts.google.com/gsi/client";
      script.id = "google-gsi-script";
      script.async = true;
      script.defer = true;
      script.onload = () => initializeGoogleButton();
      document.head.appendChild(script);
    };

    const initializeGoogleButton = () => {
      const google = (window as any).google;
      if (google) {
        google.accounts.id.initialize({
          // Replace with real client ID or use a placeholder for local testing
          client_id: process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID || "1041935661608-n36bspmtikf8f2nveoalrmpnb34032m7.apps.googleusercontent.com",
          callback: handleGoogleCredentialResponse,
        });
        google.accounts.id.renderButton(
          document.getElementById("google-signin-btn"),
          { theme: "dark", size: "large", width: "100%", shape: "rectangular" }
        );
      }
    };

    // If script already loaded
    if ((window as any).google) {
      initializeGoogleButton();
    } else {
      loadGoogleSdk();
    }
  }, []);

  const handleGoogleCredentialResponse = async (response: any) => {
    setError("");
    setLoading(true);
    try {
      const res = await fetch("/api/auth/google", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ credential: response.credential }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Google login failed");
      }

      localStorage.setItem('greenloop-user', JSON.stringify(data.user));
      setSuccess("Google login successful! Redirecting...");
      setTimeout(() => {
        router.push("/dashboard");
      }, 1500);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      setError("Please fill in all fields");
      return;
    }
    setError("");
    setLoading(true);

    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Login failed");
      }

      localStorage.setItem('greenloop-user', JSON.stringify(data.user));
      setSuccess("Successfully logged in! Redirecting...");
      setTimeout(() => {
        router.push("/dashboard");
      }, 1500);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };


  return (
    <div className="min-h-screen bg-[#050505] text-white flex flex-col justify-center items-center p-6 relative overflow-hidden">
      
      {/* Smooth GPU-Accelerated CSS Animated Background (Silky smooth, no CPU lag) */}
      <div className="absolute inset-0 z-0">
        <DotField
          dotRadius={1.5}
          dotSpacing={14}
          bulgeStrength={67}
          glowRadius={160}
          sparkle={false}
          waveAmplitude={0}
          gradientFrom="rgba(34, 197, 94, 0.4)" 
          gradientTo="rgba(16, 185, 129, 0.2)"
          glowColor="#166534"
        />
      </div>

      <div className="w-full max-w-md z-10">
        <div className="flex flex-col items-center mb-8">
          <div className="bg-green-500/10 p-4 rounded-full mb-4 border border-green-500/20">
            <Leaf className="w-8 h-8 text-green-500" />
          </div>
          <h1 className="text-3xl font-bold tracking-tight mb-2">Welcome Back</h1>
          <p className="text-neutral-400 text-center text-sm">
            Sign in to continue turning waste into value.
          </p>
        </div>

        <div className="bg-[#0c0c0c]/85 border border-neutral-850 rounded-2xl p-8 shadow-2xl backdrop-blur-md">
          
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

          <form onSubmit={handleLogin} className="space-y-5">
            <div className="space-y-2">
              <label className="text-xs font-semibold text-neutral-400 uppercase tracking-wider">Email Address</label>
              <div className="relative">
                <Mail className="absolute left-3 top-3 w-4 h-4 text-neutral-500" />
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

            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <label className="text-xs font-semibold text-neutral-400 uppercase tracking-wider">Password</label>
              </div>
              <div className="relative">
                <Lock className="absolute left-3 top-3 w-4 h-4 text-neutral-500" />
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
              {loading ? "Signing in..." : "Sign In"}
            </SpecularButton>
          </form>

          <div className="flex items-center gap-4 py-4">
            <div className="h-px bg-neutral-900 flex-1"></div>
            <span className="text-[10px] text-neutral-500 uppercase tracking-wider">Or Sign in with</span>
            <div className="h-px bg-neutral-900 flex-1"></div>
          </div>

          <div className="space-y-3">
            {/* Real Google Button Container */}
            <div id="google-signin-btn" className="w-full overflow-hidden rounded-lg flex justify-center"></div>


          </div>

        </div>

        <p className="mt-8 text-center text-sm text-neutral-400">
          Don't have an account?{" "}
          <Link href="/auth/register" className="text-green-500 hover:text-green-400 font-medium">
            Register now
          </Link>
        </p>
      </div>
    </div>
  );
}
