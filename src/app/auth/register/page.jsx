"use client";
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { User, Mail, Lock, Building, Users, Truck } from "lucide-react";
import SpecularButton from "@/components/ui/SpecularButton";
import GoogleAuthButton from "@/components/auth/GoogleAuthButton";
export default function RegisterPage() {
    const router = useRouter();
    const [role, setRole] = useState("Household");
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");
    const handleRegister = async (e) => {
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
        }
        catch (err) {
            setError(err instanceof Error ? err.message : "Failed to create account");
        }
        finally {
            setLoading(false);
        }
    };
    return (_jsx("div", { className: "min-h-screen bg-[#050505] text-white flex flex-col justify-center items-center p-6 relative overflow-hidden", children: _jsxs("div", { className: "w-full max-w-2xl z-10", children: [_jsxs("div", { className: "flex flex-col items-center mb-8", children: [_jsx("div", { className: "bg-green-500/10 p-4 rounded-full mb-4 border border-green-500/20", children: _jsx(Image, { src: "/greenloop-logo.webp", alt: "GreenLoop logo", width: 538, height: 469, className: "h-10 w-11 object-contain" }) }), _jsx("h1", { className: "text-3xl font-bold tracking-tight mb-2", children: "Join GreenLoop" }), _jsx("p", { className: "text-neutral-400 text-center text-sm", children: "Create an account to start your journey towards a greener future." })] }), _jsxs("div", { className: "bg-[#0c0c0c]/85 border border-neutral-800 rounded-2xl p-8 shadow-2xl backdrop-blur-md", children: [error && (_jsx("div", { className: "mb-6 p-3 bg-red-950/30 border border-red-500/30 text-red-400 text-sm rounded-lg", children: error })), success && (_jsx("div", { className: "mb-6 p-3 bg-green-950/30 border border-green-500/30 text-green-400 text-sm rounded-lg", children: success })), _jsxs("div", { children: [_jsxs("div", { className: "mb-8", children: [_jsx("h2", { className: "text-xs font-semibold mb-4 text-neutral-400 uppercase tracking-wider", children: "Select Your Role" }), _jsx("div", { className: "grid grid-cols-2 md:grid-cols-4 gap-3", children: [
                                                { name: 'Household', icon: User },
                                                { name: 'Business', icon: Building },
                                                { name: 'Recycler', icon: Truck },
                                                { name: 'NGO', icon: Users },
                                            ].map((item) => {
                                                const Icon = item.icon;
                                                const isSelected = role === item.name;
                                                return (_jsxs("button", { type: "button", onClick: () => setRole(item.name), className: `flex flex-col items-center justify-center p-4 rounded-xl border transition-all ${isSelected
                                                        ? "border-green-500 bg-green-500/15 text-green-400 shadow-[0_0_15px_rgba(34,197,94,0.15)]"
                                                        : "border-neutral-800 bg-[#121212] hover:border-neutral-700 text-neutral-400"}`, children: [_jsx(Icon, { className: `w-6 h-6 mb-2 ${isSelected ? "text-green-400" : "text-neutral-500"}` }), _jsx("span", { className: "text-xs font-semibold", children: item.name })] }, item.name));
                                            }) })] }), _jsxs("form", { onSubmit: handleRegister, className: "space-y-6", children: [_jsxs("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-6", children: [_jsxs("div", { className: "space-y-2", children: [_jsx("label", { className: "text-xs font-semibold text-neutral-400 uppercase tracking-wider", children: "Full Name" }), _jsxs("div", { className: "relative", children: [_jsx(User, { className: "absolute left-3 top-3 w-5 h-5 text-neutral-500" }), _jsx("input", { type: "text", required: true, value: name, onChange: (e) => setName(e.target.value), placeholder: "John Doe", className: "w-full bg-[#121212] border border-neutral-800 rounded-lg py-3 pl-10 pr-4 text-white focus:outline-none focus:border-green-500 focus:ring-1 focus:ring-green-500 transition-all text-sm" })] })] }), _jsxs("div", { className: "space-y-2", children: [_jsx("label", { className: "text-xs font-semibold text-neutral-400 uppercase tracking-wider", children: "Email Address" }), _jsxs("div", { className: "relative", children: [_jsx(Mail, { className: "absolute left-3 top-3 w-5 h-5 text-neutral-500" }), _jsx("input", { type: "email", required: true, value: email, onChange: (e) => setEmail(e.target.value), placeholder: "name@example.com", className: "w-full bg-[#121212] border border-neutral-800 rounded-lg py-3 pl-10 pr-4 text-white focus:outline-none focus:border-green-500 focus:ring-1 focus:ring-green-500 transition-all text-sm" })] })] })] }), _jsxs("div", { className: "space-y-2", children: [_jsx("label", { className: "text-xs font-semibold text-neutral-400 uppercase tracking-wider", children: "Password" }), _jsxs("div", { className: "relative", children: [_jsx(Lock, { className: "absolute left-3 top-3 w-5 h-5 text-neutral-500" }), _jsx("input", { type: "password", required: true, value: password, onChange: (e) => setPassword(e.target.value), placeholder: "\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022", className: "w-full bg-[#121212] border border-neutral-800 rounded-lg py-3 pl-10 pr-4 text-white focus:outline-none focus:border-green-500 focus:ring-1 focus:ring-green-500 transition-all text-sm" })] })] }), _jsx("div", { className: "pt-2", children: _jsx(SpecularButton, { type: "submit", disabled: loading, radius: 12, lineColor: "#22c55e", baseColor: "#15803d", textColor: "#ffffff", intensity: 1.2, autoAnimate: true, className: "w-full", children: loading ? "Creating Account..." : "Create Account" }) })] }), _jsxs("div", { className: "flex items-center gap-4 py-4", children: [_jsx("div", { className: "h-px flex-1 bg-neutral-900" }), _jsx("span", { className: "text-[10px] uppercase tracking-wider text-neutral-500", children: "Or sign up with" }), _jsx("div", { className: "h-px flex-1 bg-neutral-900" })] }), _jsx(GoogleAuthButton, { role: role })] })] }), _jsxs("p", { className: "mt-8 text-center text-sm text-neutral-400", children: ["Already have an account?", " ", _jsx(Link, { href: "/auth/login", className: "text-green-500 hover:text-green-400 font-medium", children: "Sign In" })] })] }) }));
}
