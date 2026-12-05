"use client";
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { Mail, Lock } from "lucide-react";
import SpecularButton from "@/components/ui/SpecularButton";
import GoogleAuthButton from "@/components/auth/GoogleAuthButton";
export default function LoginPage() {
    const router = useRouter();
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");
    const handleLogin = async (e) => {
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
        }
        catch (err) {
            setError(err instanceof Error ? err.message : "Login failed");
        }
        finally {
            setLoading(false);
        }
    };
    return (_jsx("div", { className: "min-h-screen bg-[#050505] text-white flex flex-col justify-center items-center p-6 relative overflow-hidden", children: _jsxs("div", { className: "w-full max-w-md z-10", children: [_jsxs("div", { className: "flex flex-col items-center mb-8", children: [_jsx("div", { className: "bg-green-500/10 p-4 rounded-full mb-4 border border-green-500/20", children: _jsx(Image, { src: "/greenloop-logo.webp", alt: "GreenLoop logo", width: 538, height: 469, className: "h-10 w-11 object-contain" }) }), _jsx("h1", { className: "text-3xl font-bold tracking-tight mb-2", children: "Welcome Back" }), _jsx("p", { className: "text-neutral-400 text-center text-sm", children: "Sign in to continue turning waste into value." })] }), _jsxs("div", { className: "bg-[#0c0c0c]/85 border border-neutral-850 rounded-2xl p-8 shadow-2xl backdrop-blur-md", children: [error && (_jsx("div", { className: "mb-6 p-3 bg-red-950/30 border border-red-500/30 text-red-400 text-sm rounded-lg", children: error })), success && (_jsx("div", { className: "mb-6 p-3 bg-green-950/30 border border-green-500/30 text-green-400 text-sm rounded-lg", children: success })), _jsxs("form", { onSubmit: handleLogin, className: "space-y-5", children: [_jsxs("div", { className: "space-y-2", children: [_jsx("label", { className: "text-xs font-semibold text-neutral-400 uppercase tracking-wider", children: "Email Address" }), _jsxs("div", { className: "relative", children: [_jsx(Mail, { className: "absolute left-3 top-3 w-4 h-4 text-neutral-500" }), _jsx("input", { type: "email", required: true, value: email, onChange: (e) => setEmail(e.target.value), placeholder: "name@example.com", className: "w-full bg-[#121212] border border-neutral-800 rounded-lg py-3 pl-10 pr-4 text-white focus:outline-none focus:border-green-500 focus:ring-1 focus:ring-green-500 transition-all text-sm" })] })] }), _jsxs("div", { className: "space-y-2", children: [_jsx("div", { className: "flex justify-between items-center", children: _jsx("label", { className: "text-xs font-semibold text-neutral-400 uppercase tracking-wider", children: "Password" }) }), _jsxs("div", { className: "relative", children: [_jsx(Lock, { className: "absolute left-3 top-3 w-4 h-4 text-neutral-500" }), _jsx("input", { type: "password", required: true, value: password, onChange: (e) => setPassword(e.target.value), placeholder: "\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022", className: "w-full bg-[#121212] border border-neutral-800 rounded-lg py-3 pl-10 pr-4 text-white focus:outline-none focus:border-green-500 focus:ring-1 focus:ring-green-500 transition-all text-sm" })] })] }), _jsx(SpecularButton, { type: "submit", disabled: loading, radius: 12, lineColor: "#22c55e", baseColor: "#15803d", textColor: "#ffffff", intensity: 1.2, autoAnimate: true, className: "w-full", children: loading ? "Signing in..." : "Sign In" })] }), _jsxs("div", { className: "flex items-center gap-4 py-4", children: [_jsx("div", { className: "h-px bg-neutral-900 flex-1" }), _jsx("span", { className: "text-[10px] text-neutral-500 uppercase tracking-wider", children: "Or Sign in with" }), _jsx("div", { className: "h-px bg-neutral-900 flex-1" })] }), _jsx(GoogleAuthButton, {})] }), _jsxs("p", { className: "mt-8 text-center text-sm text-neutral-400", children: ["Don't have an account?", " ", _jsx(Link, { href: "/auth/register", className: "text-green-500 hover:text-green-400 font-medium", children: "Register now" })] })] }) }));
}
