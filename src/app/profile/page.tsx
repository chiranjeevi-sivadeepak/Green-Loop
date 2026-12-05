"use client";

import { useState, useEffect } from "react";
import Sidebar from "@/components/ui/Sidebar";
import SpotlightCard from "@/components/ui/SpotlightCard";
import { User, ShieldCheck, HelpCircle, FileText, Gift, Coins, Settings, Award, Trophy, Medal, AlertCircle } from "lucide-react";
import { useAppStore } from "@/context/AppContext";

export default function ProfilePage() {
  const { walletBalance, carbonOffset, updateWallet, addNotification } = useAppStore();
  const [currentUser, setCurrentUser] = useState<any>(null);
  const [redeemMessage, setRedeemMessage] = useState<string | null>(null);
  const [redeemError, setRedeemError] = useState<string | null>(null);
  const [redeeming, setRedeeming] = useState(false);

  useEffect(() => {
    const localData = localStorage.getItem('greenloop-user');
    if (localData) {
      try {
        setCurrentUser(JSON.parse(localData));
      } catch (e) {}
    }
  }, []);

  const handleRedeem = async (cost: number, label: string) => {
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
    } catch {
      setRedeemError("Failed to process redemption. Please try again.");
    } finally {
      setRedeeming(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#050505] text-white flex flex-col md:flex-row font-sans relative">
      <Sidebar />

      {/* Background Gradients */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[20%] right-[10%] w-[500px] h-[500px] bg-green-500/5 rounded-full blur-[140px]"></div>
        <div className="absolute bottom-[20%] left-[20%] w-[450px] h-[450px] bg-emerald-600/5 rounded-full blur-[130px]"></div>
      </div>

      <main className="flex-1 md:pl-64 md:pt-16 p-6 space-y-6 max-w-7xl w-full mx-auto z-10 relative">
        
        {/* Header Title */}
        <div className="pb-4 border-b border-neutral-900 mt-4 md:mt-0">
          <h1 className="text-2xl font-bold tracking-tight text-white flex items-center gap-2">
            <User className="w-6 h-6 text-green-500" />
            Profile & Rewards
          </h1>
          <p className="text-xs text-neutral-400 mt-1">
            Configure profile credentials, check recycling achievements, and redeem coins for vouchers.
          </p>
        </div>

        {/* Dynamic split view */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
          
          {/* User profile card & Settings (Spans 2 cols) */}
          <div className="lg:col-span-2 space-y-6">
            
            {/* Main Profile Info Card */}
            <div className="bg-[#0c0c0c] border border-neutral-900 rounded-2xl p-6 flex flex-col sm:flex-row items-center sm:items-start gap-5 shadow-lg">
              <div className="w-20 h-20 bg-green-500/10 rounded-full border-2 border-green-500/20 overflow-hidden flex items-center justify-center">
                <User className="w-10 h-10 text-green-500" />
              </div>
              <div className="space-y-2 text-center sm:text-left flex-1">
                <div>
                  <h3 className="text-lg font-bold text-white">{currentUser?.name || "Green Leaf"}</h3>
                  <p className="text-xs text-neutral-400 mt-0.5">{currentUser?.email || "anonymous@greenloop.org"}</p>
                </div>
                
                <div className="flex flex-wrap gap-2 justify-center sm:justify-start pt-1">
                  <span className="text-[9px] font-bold bg-green-500/10 border border-green-500/20 text-green-400 px-2.5 py-0.5 rounded-full uppercase tracking-wider">
                    {currentUser?.role || "Household"} User
                  </span>
                  <span className="text-[9px] font-bold bg-blue-500/10 border border-blue-500/20 text-blue-400 px-2.5 py-0.5 rounded-full uppercase tracking-wider">
                    Verified Account ✓
                  </span>
                  <span className="text-[9px] font-bold bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 px-2.5 py-0.5 rounded-full uppercase tracking-wider">
                    {carbonOffset.toFixed(1)} kg CO₂ Offset
                  </span>
                </div>
              </div>
            </div>

            {/* Achievements & Badges Grid */}
            <div className="bg-[#0c0c0c] border border-neutral-900 rounded-2xl p-5 space-y-4 shadow-lg">
              <h4 className="text-xs font-bold text-neutral-400 uppercase tracking-wider">Unlocked Badges & Achievements</h4>
              
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {[
                  { title: "Master Recycler", desc: "Recycled over 100kg HDPE/PET Plastics", icon: Award, color: "text-green-500 bg-green-500/5 border-green-500/20" },
                  { title: "Eco-Friendly Hero", desc: "Offset more than 50kg net CO₂ emissions", icon: Trophy, color: "text-yellow-500 bg-yellow-500/5 border-yellow-500/20" },
                  { title: "Planet Saver Pro", desc: "Donated 5+ scrap orders directly to local NGOs", icon: Medal, color: "text-blue-500 bg-blue-500/5 border-blue-500/20" },
                ].map((item, i) => {
                  const Icon = item.icon;
                  return (
                    <div key={i} className={`p-4 rounded-xl border flex flex-col items-center text-center space-y-2 ${item.color}`}>
                      <Icon className="w-8 h-8" />
                      <h5 className="text-xs font-bold text-white">{item.title}</h5>
                      <p className="text-[9px] text-neutral-500 leading-relaxed">{item.desc}</p>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* General Settings */}
            <div className="bg-[#0c0c0c] border border-neutral-900 rounded-2xl p-5 space-y-4 shadow-lg">
              <h4 className="text-xs font-bold text-neutral-400 uppercase tracking-wider">General Settings</h4>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  { label: "Notification Preferences", desc: "Manage push alerts & newsletters", icon: Settings },
                  { label: "Carbon Accounting Details", desc: "Audit monthly emissions calculations", icon: ShieldCheck },
                  { label: "Help Center & FAQs", desc: "Learn categories & shipping policies", icon: HelpCircle },
                  { label: "Sustainability Agreement", desc: "View terms of compliance & service", icon: FileText },
                ].map((item, i) => {
                  const Icon = item.icon;
                  return (
                    <div key={i} className="flex items-center gap-3.5 p-3 rounded-xl border border-neutral-900 hover:border-neutral-850 transition-colors cursor-pointer">
                      <div className="w-9 h-9 rounded-full bg-neutral-950 flex items-center justify-center border border-neutral-900 flex-shrink-0">
                        <Icon className="w-4 h-4 text-neutral-450" />
                      </div>
                      <div>
                        <p className="text-xs font-semibold text-white">{item.label}</p>
                        <p className="text-[9px] text-neutral-500 mt-0.5">{item.desc}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

          </div>

          {/* Rewards & wallet (Spans 1 col) */}
          <div className="space-y-6">
            <SpotlightCard spotlightColor="rgba(34, 197, 94, 0.15)" className="!p-5 bg-[#0c0c0c] border border-neutral-900 rounded-2xl space-y-4">
              <div className="flex justify-between items-center">
                <div>
                  <p className="text-[10px] text-neutral-500 font-semibold uppercase tracking-wider">Rewards Wallet</p>
                  <div className="flex items-center gap-2 mt-1">
                    <Coins className="w-5 h-5 text-green-400" />
                    <span className="text-2xl font-black text-white">{walletBalance.toLocaleString()} GC</span>
                  </div>
                </div>
                <button 
                  disabled={redeeming}
                  onClick={() => handleRedeem(1000, "₹100 Amazon e-Gift Voucher")}
                  className="bg-green-600 hover:bg-green-500 disabled:opacity-50 text-white font-bold py-2.5 px-4 rounded-xl text-xs transition-colors shadow-md"
                >
                  {redeeming ? "Processing..." : "Redeem 1,000 GC"}
                </button>
              </div>

              {redeemMessage && (
                <div className="p-3 bg-green-950/30 border border-green-500/30 text-green-400 text-xs rounded-lg flex items-center gap-1.5">
                  <Gift className="w-4 h-4 text-green-400 shrink-0" />
                  <span>{redeemMessage}</span>
                </div>
              )}

              {redeemError && (
                <div className="p-3 bg-red-950/30 border border-red-500/30 text-red-400 text-xs rounded-lg flex items-center gap-1.5">
                  <AlertCircle className="w-4 h-4 text-red-400 shrink-0" />
                  <span>{redeemError}</span>
                </div>
              )}

              <div className="space-y-2 pt-3 border-t border-neutral-900 text-[10px] text-neutral-400">
                <button
                  type="button"
                  disabled={redeeming}
                  onClick={() => handleRedeem(1000, "₹100 Amazon e-Gift Voucher")}
                  className="w-full flex items-center justify-between gap-2 bg-neutral-950 hover:bg-neutral-900 p-3 rounded-lg border border-neutral-900 transition-colors text-left"
                >
                  <span className="flex items-center gap-2">
                    <Gift className="w-4 h-4 text-amber-500 flex-shrink-0" />
                    <span>₹100 Amazon e-Gift Voucher (1,000 GC)</span>
                  </span>
                  <span className="text-green-400 font-bold">Redeem</span>
                </button>
                <button
                  type="button"
                  disabled={redeeming}
                  onClick={() => handleRedeem(2500, "₹250 Direct Paytm Cash Transfer")}
                  className="w-full flex items-center justify-between gap-2 bg-neutral-950 hover:bg-neutral-900 p-3 rounded-lg border border-neutral-900 transition-colors text-left"
                >
                  <span className="flex items-center gap-2">
                    <Gift className="w-4 h-4 text-green-500 flex-shrink-0" />
                    <span>₹250 Direct Paytm Cash Transfer (2,500 GC)</span>
                  </span>
                  <span className="text-green-400 font-bold">Redeem</span>
                </button>
              </div>
            </SpotlightCard>
          </div>

        </div>

      </main>
    </div>
  );
}
