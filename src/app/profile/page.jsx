"use client";
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState, useEffect } from "react";
import Sidebar from "@/components/ui/Sidebar";
import SpotlightCard from "@/components/ui/SpotlightCard";
import { User, ShieldCheck, HelpCircle, FileText, Gift, Coins, Settings, Award, Trophy, Medal, AlertCircle } from "lucide-react";
import { useAppStore } from "@/context/AppContext";
export default function ProfilePage() {
    const { walletBalance, carbonOffset, updateWallet, addNotification } = useAppStore();
    const [currentUser, setCurrentUser] = useState(null);
    const [redeemMessage, setRedeemMessage] = useState(null);
    const [redeemError, setRedeemError] = useState(null);
    const [redeeming, setRedeeming] = useState(false);
    useEffect(() => {
        const localData = localStorage.getItem('greenloop-user');
        if (localData) {
            try {
                setCurrentUser(JSON.parse(localData));
            }
            catch (e) { }
        }
    }, []);
    const handleRedeem = async (cost, label) => {
        setRedeemError(null);
        setRedeemMessage(null);
        if (walletBalance < cost) {
            setRedeemError(`Insufficient Green Coins. You need ${cost.toLocaleString()} GC for ${label}.`);
            return;
        }
        setRedeeming(true);
        try {
            await updateWallet(-cost);
            const code = `GL-${Math.random().toString(36).substring(2, 8).toUpperCase()}`;
            await addNotification("Reward Redeemed", `Redeemed ${cost} GC for ${label}. Voucher code: ${code}`);
            setRedeemMessage(`Redeemed ${label}! Voucher code: ${code}`);
            setTimeout(() => setRedeemMessage(null), 5000);
        }
        catch {
            setRedeemError("Failed to process redemption. Please try again.");
        }
        finally {
            setRedeeming(false);
        }
    };
    return (_jsxs("div", { className: "min-h-screen bg-[#050505] text-white flex flex-col md:flex-row font-sans relative", children: [_jsx(Sidebar, {}), _jsxs("div", { className: "absolute inset-0 z-0 overflow-hidden pointer-events-none", children: [_jsx("div", { className: "absolute top-[20%] right-[10%] w-[500px] h-[500px] bg-green-500/5 rounded-full blur-[140px]" }), _jsx("div", { className: "absolute bottom-[20%] left-[20%] w-[450px] h-[450px] bg-emerald-600/5 rounded-full blur-[130px]" })] }), _jsxs("main", { className: "flex-1 md:pl-64 md:pt-16 p-6 space-y-6 max-w-7xl w-full mx-auto z-10 relative", children: [_jsxs("div", { className: "pb-4 border-b border-neutral-900 mt-4 md:mt-0", children: [_jsxs("h1", { className: "text-2xl font-bold tracking-tight text-white flex items-center gap-2", children: [_jsx(User, { className: "w-6 h-6 text-green-500" }), "Profile & Rewards"] }), _jsx("p", { className: "text-xs text-neutral-400 mt-1", children: "Configure profile credentials, check recycling achievements, and redeem coins for vouchers." })] }), _jsxs("div", { className: "grid grid-cols-1 lg:grid-cols-3 gap-6 items-start", children: [_jsxs("div", { className: "lg:col-span-2 space-y-6", children: [_jsxs("div", { className: "bg-[#0c0c0c] border border-neutral-900 rounded-2xl p-6 flex flex-col sm:flex-row items-center sm:items-start gap-5 shadow-lg", children: [_jsx("div", { className: "w-20 h-20 bg-green-500/10 rounded-full border-2 border-green-500/20 overflow-hidden flex items-center justify-center", children: _jsx(User, { className: "w-10 h-10 text-green-500" }) }), _jsxs("div", { className: "space-y-2 text-center sm:text-left flex-1", children: [_jsxs("div", { children: [_jsx("h3", { className: "text-lg font-bold text-white", children: currentUser?.name || "Green Leaf" }), _jsx("p", { className: "text-xs text-neutral-400 mt-0.5", children: currentUser?.email || "anonymous@greenloop.org" })] }), _jsxs("div", { className: "flex flex-wrap gap-2 justify-center sm:justify-start pt-1", children: [_jsxs("span", { className: "text-[9px] font-bold bg-green-500/10 border border-green-500/20 text-green-400 px-2.5 py-0.5 rounded-full uppercase tracking-wider", children: [currentUser?.role || "Household", " User"] }), _jsx("span", { className: "text-[9px] font-bold bg-blue-500/10 border border-blue-500/20 text-blue-400 px-2.5 py-0.5 rounded-full uppercase tracking-wider", children: "Verified Account \u2713" }), _jsxs("span", { className: "text-[9px] font-bold bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 px-2.5 py-0.5 rounded-full uppercase tracking-wider", children: [carbonOffset.toFixed(1), " kg CO\u2082 Offset"] })] })] })] }), _jsxs("div", { className: "bg-[#0c0c0c] border border-neutral-900 rounded-2xl p-5 space-y-4 shadow-lg", children: [_jsx("h4", { className: "text-xs font-bold text-neutral-400 uppercase tracking-wider", children: "Unlocked Badges & Achievements" }), _jsx("div", { className: "grid grid-cols-1 sm:grid-cols-3 gap-4", children: [
                                                    { title: "Master Recycler", desc: "Recycled over 100kg HDPE/PET Plastics", icon: Award, color: "text-green-500 bg-green-500/5 border-green-500/20" },
                                                    { title: "Eco-Friendly Hero", desc: "Offset more than 50kg net CO₂ emissions", icon: Trophy, color: "text-yellow-500 bg-yellow-500/5 border-yellow-500/20" },
                                                    { title: "Planet Saver Pro", desc: "Donated 5+ scrap orders directly to local NGOs", icon: Medal, color: "text-blue-500 bg-blue-500/5 border-blue-500/20" },
                                                ].map((item, i) => {
                                                    const Icon = item.icon;
                                                    return (_jsxs("div", { className: `p-4 rounded-xl border flex flex-col items-center text-center space-y-2 ${item.color}`, children: [_jsx(Icon, { className: "w-8 h-8" }), _jsx("h5", { className: "text-xs font-bold text-white", children: item.title }), _jsx("p", { className: "text-[9px] text-neutral-500 leading-relaxed", children: item.desc })] }, i));
                                                }) })] }), _jsxs("div", { className: "bg-[#0c0c0c] border border-neutral-900 rounded-2xl p-5 space-y-4 shadow-lg", children: [_jsx("h4", { className: "text-xs font-bold text-neutral-400 uppercase tracking-wider", children: "General Settings" }), _jsx("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-4", children: [
                                                    { label: "Notification Preferences", desc: "Manage push alerts & newsletters", icon: Settings },
                                                    { label: "Carbon Accounting Details", desc: "Audit monthly emissions calculations", icon: ShieldCheck },
                                                    { label: "Help Center & FAQs", desc: "Learn categories & shipping policies", icon: HelpCircle },
                                                    { label: "Sustainability Agreement", desc: "View terms of compliance & service", icon: FileText },
                                                ].map((item, i) => {
                                                    const Icon = item.icon;
                                                    return (_jsxs("div", { className: "flex items-center gap-3.5 p-3 rounded-xl border border-neutral-900 hover:border-neutral-850 transition-colors cursor-pointer", children: [_jsx("div", { className: "w-9 h-9 rounded-full bg-neutral-950 flex items-center justify-center border border-neutral-900 flex-shrink-0", children: _jsx(Icon, { className: "w-4 h-4 text-neutral-450" }) }), _jsxs("div", { children: [_jsx("p", { className: "text-xs font-semibold text-white", children: item.label }), _jsx("p", { className: "text-[9px] text-neutral-500 mt-0.5", children: item.desc })] })] }, i));
                                                }) })] })] }), _jsx("div", { className: "space-y-6", children: _jsxs(SpotlightCard, { spotlightColor: "rgba(34, 197, 94, 0.15)", className: "!p-5 bg-[#0c0c0c] border border-neutral-900 rounded-2xl space-y-4", children: [_jsxs("div", { className: "flex justify-between items-center", children: [_jsxs("div", { children: [_jsx("p", { className: "text-[10px] text-neutral-500 font-semibold uppercase tracking-wider", children: "Rewards Wallet" }), _jsxs("div", { className: "flex items-center gap-2 mt-1", children: [_jsx(Coins, { className: "w-5 h-5 text-green-400" }), _jsxs("span", { className: "text-2xl font-black text-white", children: [walletBalance.toLocaleString(), " GC"] })] })] }), _jsx("button", { disabled: redeeming, onClick: () => handleRedeem(1000, "₹100 Amazon e-Gift Voucher"), className: "bg-green-600 hover:bg-green-500 disabled:opacity-50 text-white font-bold py-2.5 px-4 rounded-xl text-xs transition-colors shadow-md", children: redeeming ? "Processing..." : "Redeem 1,000 GC" })] }), redeemMessage && (_jsxs("div", { className: "p-3 bg-green-950/30 border border-green-500/30 text-green-400 text-xs rounded-lg flex items-center gap-1.5", children: [_jsx(Gift, { className: "w-4 h-4 text-green-400 shrink-0" }), _jsx("span", { children: redeemMessage })] })), redeemError && (_jsxs("div", { className: "p-3 bg-red-950/30 border border-red-500/30 text-red-400 text-xs rounded-lg flex items-center gap-1.5", children: [_jsx(AlertCircle, { className: "w-4 h-4 text-red-400 shrink-0" }), _jsx("span", { children: redeemError })] })), _jsxs("div", { className: "space-y-2 pt-3 border-t border-neutral-900 text-[10px] text-neutral-400", children: [_jsxs("button", { type: "button", disabled: redeeming, onClick: () => handleRedeem(1000, "₹100 Amazon e-Gift Voucher"), className: "w-full flex items-center justify-between gap-2 bg-neutral-950 hover:bg-neutral-900 p-3 rounded-lg border border-neutral-900 transition-colors text-left", children: [_jsxs("span", { className: "flex items-center gap-2", children: [_jsx(Gift, { className: "w-4 h-4 text-amber-500 flex-shrink-0" }), _jsx("span", { children: "\u20B9100 Amazon e-Gift Voucher (1,000 GC)" })] }), _jsx("span", { className: "text-green-400 font-bold", children: "Redeem" })] }), _jsxs("button", { type: "button", disabled: redeeming, onClick: () => handleRedeem(2500, "₹250 Direct Paytm Cash Transfer"), className: "w-full flex items-center justify-between gap-2 bg-neutral-950 hover:bg-neutral-900 p-3 rounded-lg border border-neutral-900 transition-colors text-left", children: [_jsxs("span", { className: "flex items-center gap-2", children: [_jsx(Gift, { className: "w-4 h-4 text-green-500 flex-shrink-0" }), _jsx("span", { children: "\u20B9250 Direct Paytm Cash Transfer (2,500 GC)" })] }), _jsx("span", { className: "text-green-400 font-bold", children: "Redeem" })] })] })] }) })] })] })] }));
}
