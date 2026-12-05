"use client";
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState, useEffect } from "react";
import Sidebar from "@/components/ui/Sidebar";
import SpotlightCard from "@/components/ui/SpotlightCard";
import { ShieldCheck, Users, ShoppingCart, Truck, Check, X, AlertCircle } from "lucide-react";
export default function AdminPage() {
    const [loading, setLoading] = useState(true);
    const [stats, setStats] = useState({ totalUsers: 0, totalListings: 0, totalPickups: 0 });
    const [users, setUsers] = useState([]);
    const [listings, setListings] = useState([]);
    const fetchAdminData = async () => {
        try {
            const res = await fetch("/api/admin");
            const data = await res.json();
            if (data.success) {
                setStats(data.stats);
                setUsers(data.users || []);
                setListings(data.listings || []);
            }
        }
        catch (err) {
            console.error("Failed to load admin data:", err);
        }
        finally {
            setLoading(false);
        }
    };
    useEffect(() => {
        fetchAdminData();
    }, []);
    const handleVerifyUser = async (userId, status) => {
        const res = await fetch("/api/admin", {
            method: "PATCH",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ action: "verifyUser", id: userId, status }),
        });
        const data = await res.json();
        if (data.success) {
            setUsers(prev => prev.map(u => u._id === userId ? { ...u, status } : u));
        }
    };
    const handleToggleListing = async (listingId, nextStatus) => {
        const res = await fetch("/api/admin", {
            method: "PATCH",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ action: "updateListing", id: listingId, status: nextStatus }),
        });
        const data = await res.json();
        if (data.success) {
            setListings(prev => prev.map(l => l._id === listingId ? { ...l, status: nextStatus } : l));
        }
    };
    if (loading)
        return null;
    return (_jsxs("div", { className: "min-h-screen bg-[#050505] text-white flex flex-col md:flex-row font-sans", children: [_jsx(Sidebar, {}), _jsxs("div", { className: "absolute inset-0 z-0 overflow-hidden pointer-events-none", children: [_jsx("div", { className: "absolute top-[20%] right-[10%] w-[500px] h-[500px] bg-green-500/5 rounded-full blur-[140px]" }), _jsx("div", { className: "absolute bottom-[20%] left-[20%] w-[450px] h-[450px] bg-emerald-600/5 rounded-full blur-[130px]" })] }), _jsxs("main", { className: "flex-1 md:pl-64 md:pt-16 p-6 space-y-6 max-w-7xl w-full z-10 relative", children: [_jsxs("div", { className: "pb-4 border-b border-neutral-900 mt-4 md:mt-0", children: [_jsxs("h1", { className: "text-2xl font-bold tracking-tight text-white flex items-center gap-2", children: [_jsx(ShieldCheck, { className: "w-6 h-6 text-green-500" }), "Admin Panel"] }), _jsx("p", { className: "text-xs text-neutral-400 mt-1", children: "Platform management, audit listings, verify recycling partners and users." })] }), _jsx("div", { className: "grid grid-cols-1 md:grid-cols-3 gap-4", children: [
                            { label: "Total Registered Users", val: `${stats.totalUsers} Accounts`, icon: Users },
                            { label: "Active Marketplace Listings", val: `${stats.totalListings} Listings`, icon: ShoppingCart },
                            { label: "Scheduled Collector Pickups", val: `${stats.totalPickups} Bookings`, icon: Truck },
                        ].map((item, i) => {
                            const Icon = item.icon;
                            return (_jsxs("div", { className: "bg-[#0c0c0c] border border-neutral-900 rounded-2xl p-5 flex items-center justify-between shadow-lg", children: [_jsxs("div", { children: [_jsx("p", { className: "text-xs text-neutral-500 font-semibold", children: item.label }), _jsx("h3", { className: "text-lg font-bold text-white mt-2", children: item.val })] }), _jsx("div", { className: "w-10 h-10 rounded-xl bg-neutral-950 flex items-center justify-center border border-neutral-900", children: _jsx(Icon, { className: "w-5 h-5 text-green-500" }) })] }, i));
                        }) }), _jsxs("div", { className: "grid grid-cols-1 lg:grid-cols-2 gap-6", children: [_jsxs(SpotlightCard, { spotlightColor: "rgba(34, 197, 94, 0.12)", className: "!p-5 bg-[#0c0c0c] border border-neutral-900 rounded-2xl space-y-4", children: [_jsx("h3", { className: "text-sm font-bold text-neutral-200", children: "Registered Users & Verification" }), _jsx("div", { className: "space-y-3 max-h-80 overflow-y-auto", children: users.length > 0 ? (users.map((user) => (_jsxs("div", { className: "flex justify-between items-center p-3 bg-neutral-950 rounded-xl border border-neutral-900", children: [_jsxs("div", { children: [_jsx("p", { className: "text-xs font-semibold text-white", children: user.name }), _jsxs("p", { className: "text-[10px] text-neutral-500 mt-0.5", children: [user.email, " \u2022 ", user.role, " \u2022 ", user.status || "Active"] })] }), _jsxs("div", { className: "flex gap-2", children: [_jsx("button", { onClick: () => handleVerifyUser(user._id, "Active"), className: "bg-green-600 hover:bg-green-500 text-white p-1.5 rounded-lg transition-colors", title: "Mark Active", children: _jsx(Check, { className: "w-4 h-4" }) }), _jsx("button", { onClick: () => handleVerifyUser(user._id, "Pending Verification"), className: "bg-neutral-900 border border-neutral-850 hover:bg-neutral-800 text-neutral-400 p-1.5 rounded-lg transition-colors", title: "Flag Pending", children: _jsx(X, { className: "w-4 h-4" }) })] })] }, user._id)))) : (_jsx("p", { className: "text-xs text-neutral-500 text-center py-6", children: "No registered users yet." })) })] }), _jsxs(SpotlightCard, { spotlightColor: "rgba(34, 197, 94, 0.1)", className: "!p-5 bg-[#0c0c0c] border border-neutral-900 rounded-2xl space-y-4", children: [_jsx("h3", { className: "text-sm font-bold text-neutral-200", children: "Marketplace Listing Audits" }), _jsx("div", { className: "space-y-3 max-h-80 overflow-y-auto", children: listings.length > 0 ? (listings.map((listing) => (_jsxs("div", { className: "flex justify-between items-center p-3 bg-neutral-950 rounded-xl border border-neutral-900", children: [_jsxs("div", { children: [_jsx("p", { className: "text-xs font-semibold text-white", children: listing.name }), _jsxs("p", { className: "text-[10px] text-neutral-500 mt-0.5", children: ["By ", listing.seller, " \u2022 ", listing.category, " \u2022 ", listing.status || "Available"] })] }), _jsxs("div", { className: "flex gap-2", children: [_jsx("button", { onClick: () => handleToggleListing(listing._id, "Available"), className: "bg-green-600 hover:bg-green-500 text-white p-1.5 rounded-lg transition-colors", title: "Approve / Mark Available", children: _jsx(Check, { className: "w-4 h-4" }) }), _jsx("button", { onClick: () => handleToggleListing(listing._id, "Unavailable"), className: "bg-neutral-900 border border-neutral-850 hover:bg-neutral-800 text-neutral-400 p-1.5 rounded-lg transition-colors", title: "Mark Unavailable", children: _jsx(AlertCircle, { className: "w-4 h-4" }) })] })] }, listing._id)))) : (_jsx("p", { className: "text-xs text-neutral-500 text-center py-6", children: "No marketplace listings found." })) })] })] })] })] }));
}
