"use client";
import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import Image from "next/image";
import { LayoutDashboard, ShoppingCart, ScanLine, Truck, BarChart3, MessageSquare, User, ShieldCheck, LogOut, Bell, Info, CheckCircle } from "lucide-react";
import { useState, useEffect, useRef } from "react";
import { useAppStore } from "@/context/AppContext";
export default function Sidebar() {
    const pathname = usePathname();
    const router = useRouter();
    const { notifications, markNotificationsRead } = useAppStore();
    const [currentUser, setCurrentUser] = useState(null);
    const [showNotifications, setShowNotifications] = useState(false);
    const notifRef = useRef(null);
    const unreadCount = notifications.filter(n => !n.read).length;
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (notifRef.current && !notifRef.current.contains(event.target)) {
                setShowNotifications(false);
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);
    useEffect(() => {
        const localData = localStorage.getItem('greenloop-user');
        if (localData) {
            try {
                setCurrentUser(JSON.parse(localData));
            }
            catch (e) {
                router.push("/");
            }
        }
        else {
            router.push("/");
        }
    }, [pathname, router]);
    const handleLogout = () => {
        document.cookie = "greenloop-user=; path=/; expires=Thu, 01 Jan 1970 00:00:00 UTC;";
        localStorage.removeItem('greenloop-user');
        router.push("/");
    };
    const menuItems = [
        { name: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
        { name: "Marketplace", href: "/marketplace", icon: ShoppingCart },
        { name: "AI Scanner", href: "/scan", icon: ScanLine },
        { name: "Pickups", href: "/pickup", icon: Truck },
        { name: "Analytics & Reports", href: "/analytics", icon: BarChart3 },
        { name: "AI Eco Chat", href: "/chat", icon: MessageSquare },
        { name: "Profile & Rewards", href: "/profile", icon: User },
        { name: "Admin Panel", href: "/admin", icon: ShieldCheck },
        { name: "About Us", href: "/about", icon: Info },
    ];
    return (_jsxs(_Fragment, { children: [_jsxs("aside", { className: "hidden md:flex flex-col w-64 bg-[#0a0a0a] border-r border-neutral-900 h-screen fixed left-0 top-0 z-30", children: [_jsxs("div", { className: "p-6 border-b border-neutral-900 flex items-center gap-2", children: [_jsx(Image, { src: "/greenloop-logo.webp", alt: "", width: 538, height: 469, className: "h-7 w-8 object-contain shrink-0" }), _jsx("span", { className: "text-xl font-bold tracking-tight text-white", children: "GreenLoop" })] }), _jsxs("div", { className: "p-4 border-b border-neutral-900 flex items-center gap-3", children: [_jsx("div", { className: "w-10 h-10 rounded-full bg-green-500/10 border border-green-500/30 overflow-hidden flex items-center justify-center", children: _jsx(User, { className: "w-5 h-5 text-green-500" }) }), _jsxs("div", { className: "min-w-0 flex-1", children: [_jsx("p", { className: "text-sm font-semibold text-white truncate", children: currentUser?.name || "Green Leaf" }), _jsx("p", { className: "text-xs text-neutral-500 truncate", children: currentUser?.role || "Household" })] })] }), _jsx("nav", { className: "flex-1 p-4 space-y-1.5 overflow-y-auto", children: menuItems.map((item) => {
                            const isActive = pathname === item.href;
                            const Icon = item.icon;
                            return (_jsxs(Link, { href: item.href, className: `flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-all ${isActive
                                    ? "bg-green-600/10 border border-green-500/25 text-green-400"
                                    : "border border-transparent text-neutral-400 hover:text-white hover:bg-neutral-900/50"}`, children: [_jsx(Icon, { className: "w-5 h-5" }), item.name] }, item.name));
                        }) }), _jsx("div", { className: "p-4 border-t border-neutral-900 space-y-2", children: _jsxs("button", { onClick: handleLogout, className: "w-full flex items-center gap-3 px-4 py-3 border border-transparent text-red-400 hover:bg-red-950/20 rounded-xl text-sm font-semibold transition-colors", children: [_jsx(LogOut, { className: "w-5 h-5" }), "Sign Out"] }) })] }), _jsxs("header", { className: "hidden md:flex items-center justify-between h-16 border-b border-neutral-900 bg-[#050505]/80 backdrop-blur-md fixed top-0 right-0 left-64 z-20 px-8", children: [_jsx("div", { children: _jsx("span", { className: "text-xs text-neutral-500 font-semibold uppercase tracking-wider", children: "Marketplace Platform" }) }), _jsxs("div", { className: "flex items-center gap-6", children: [_jsxs("div", { className: "relative", ref: notifRef, children: [_jsxs("button", { onClick: () => setShowNotifications(!showNotifications), className: "relative text-neutral-400 hover:text-white transition-colors", children: [_jsx(Bell, { className: "w-5 h-5" }), unreadCount > 0 && (_jsx("span", { className: "absolute -top-1.5 -right-1.5 w-4 h-4 bg-red-500 rounded-full text-[9px] font-bold text-white flex items-center justify-center border-2 border-[#050505] animate-pulse", children: unreadCount }))] }), showNotifications && (_jsxs("div", { className: "absolute top-10 right-0 w-80 bg-[#0c0c0c] border border-neutral-800 rounded-2xl shadow-2xl overflow-hidden z-50", children: [_jsxs("div", { className: "p-4 border-b border-neutral-800 flex items-center justify-between bg-neutral-900/50", children: [_jsx("h3", { className: "text-sm font-bold text-white", children: "Notifications" }), unreadCount > 0 && (_jsxs("button", { onClick: markNotificationsRead, className: "text-[10px] text-green-500 hover:text-green-400 font-bold flex items-center gap-1", children: [_jsx(CheckCircle, { className: "w-3 h-3" }), " Mark all read"] }))] }), _jsx("div", { className: "max-h-[300px] overflow-y-auto", children: notifications.length === 0 ? (_jsx("div", { className: "p-6 text-center text-xs text-neutral-500", children: "No new notifications" })) : (_jsx("div", { className: "flex flex-col", children: notifications.map((notif) => (_jsxs("div", { className: `p-4 border-b border-neutral-800/50 last:border-0 ${notif.read ? 'opacity-60' : 'bg-green-500/5'}`, children: [_jsxs("div", { className: "flex justify-between items-start mb-1", children: [_jsx("h4", { className: `text-xs font-bold ${notif.read ? 'text-neutral-300' : 'text-white'}`, children: notif.title }), _jsx("span", { className: "text-[9px] text-neutral-500", children: new Date(notif.date).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) })] }), _jsx("p", { className: "text-[11px] text-neutral-400 leading-relaxed", children: notif.message })] }, notif.id))) })) })] }))] }), _jsx("div", { className: "h-4 w-px bg-neutral-900" }), _jsxs("div", { className: "flex items-center gap-3", children: [_jsx("span", { className: "text-xs font-semibold text-neutral-400", children: currentUser?.name || "Green Leaf" }), _jsx("div", { className: "w-8 h-8 rounded-full border border-green-500/20 bg-green-500/10 flex items-center justify-center overflow-hidden", children: _jsx(User, { className: "w-4 h-4 text-green-500" }) })] })] })] }), _jsxs("header", { className: "flex md:hidden items-center justify-between p-4 border-b border-neutral-900 bg-[#050505] sticky top-0 z-40 w-full", children: [_jsxs("div", { className: "flex items-center gap-2", children: [_jsx(Image, { src: "/greenloop-logo.webp", alt: "", width: 538, height: 469, className: "h-6 w-7 object-contain shrink-0" }), _jsx("span", { className: "text-lg font-bold text-white tracking-tight", children: "GreenLoop" })] }), _jsxs("div", { className: "flex items-center gap-4", children: [_jsx("button", { onClick: handleLogout, className: "text-xs font-bold text-red-400 hover:text-red-300", children: "Exit" }), _jsx("div", { className: "w-8 h-8 rounded-full border border-green-500/20 bg-green-500/10 flex items-center justify-center overflow-hidden", children: _jsx(User, { className: "w-4 h-4 text-green-500" }) })] })] }), _jsx("nav", { className: "flex md:hidden fixed bottom-0 left-0 right-0 bg-[#0a0a0a]/95 backdrop-blur-xl border-t border-neutral-900 py-3 px-2 z-40 justify-around text-neutral-500", children: menuItems.slice(0, 5).map((item) => {
                    const isActive = pathname === item.href;
                    const Icon = item.icon;
                    return (_jsxs(Link, { href: item.href, className: `flex flex-col items-center gap-1 text-[9px] font-semibold transition-colors ${isActive ? "text-green-500" : "hover:text-neutral-300"}`, children: [_jsx(Icon, { className: "w-5 h-5" }), _jsx("span", { children: item.name.split(" ")[0] })] }, item.name));
                }) })] }));
}
