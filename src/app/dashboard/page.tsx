"use client";

import { useState, useEffect } from "react";
import Sidebar from "@/components/ui/Sidebar";
import SpotlightCard from "@/components/ui/SpotlightCard";
import { ArrowUpRight, BarChart3, Leaf, Recycle, Map, MapPin } from "lucide-react";
import Link from "next/link";
import dynamic from "next/dynamic";
import { useAppStore } from "@/context/AppContext";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, Cell } from "recharts";

const DashboardMap = dynamic(() => import("@/components/ui/Map"), { ssr: false, loading: () => <div className="h-full w-full bg-neutral-900 animate-pulse flex items-center justify-center text-xs text-neutral-500">Loading Map...</div> });

export default function DashboardPage() {
  const { walletBalance, carbonOffset, pickups, marketplaceItems } = useAppStore();

  const agencies = [
    { id: "1", position: [16.3067, 80.4365] as [number, number], title: "Guntur Central Hub" },
    { id: "2", position: [16.3005, 80.4427] as [number, number], title: "Arundelpet Agency" },
    { id: "3", position: [16.3073, 80.4410] as [number, number], title: "Brodipet Agency" },
    { id: "4", position: [16.3150, 80.4480] as [number, number], title: "Vidya Nagar Agency" },
    { id: "5", position: [16.3180, 80.4680] as [number, number], title: "Autonagar Agency" },
  ];

  return (
    <div className="min-h-screen bg-[#050505] text-white flex flex-col md:flex-row font-sans relative">
      <Sidebar />

      {/* Subtle Background Gradients */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] right-[-5%] w-[500px] h-[500px] bg-green-500/10 rounded-full blur-[120px]"></div>
        <div className="absolute bottom-[-10%] left-[-5%] w-[600px] h-[600px] bg-emerald-600/5 rounded-full blur-[150px]"></div>
      </div>

      {/* Main Content Area */}
      <main className="flex-1 md:pl-64 md:pt-16 p-6 space-y-6 max-w-7xl w-full mx-auto z-10 relative">
        
        {/* Header Title */}
        <div className="pb-4 border-b border-neutral-900 mt-4 md:mt-0">
          <h1 className="text-2xl font-bold tracking-tight text-white flex items-center gap-2">
            <BarChart3 className="w-6 h-6 text-green-500" />
            Global Dashboard Overview
          </h1>
          <p className="text-xs text-neutral-400 mt-1">
            Monitor real-time AI matchmaking nodes, regional logistics, and your net environmental offset.
          </p>
        </div>

        {/* Dynamic desktop grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
          
          {/* Left Column: KPI Cards (Spans 1 col on LG) */}
          <div className="space-y-6">
            
            <SpotlightCard spotlightColor="rgba(34, 197, 94, 0.15)" className="!p-5 bg-[#0c0c0c] border border-neutral-900 rounded-2xl flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 text-neutral-400 mb-1">
                  <Leaf className="w-4 h-4 text-green-500" />
                  <p className="text-[10px] font-bold tracking-wider uppercase">Total Carbon Offset</p>
                </div>
                <h3 className="text-3xl font-black text-white">{carbonOffset.toFixed(1)} <span className="text-sm font-medium text-neutral-500">kg CO₂</span></h3>
              </div>
              <div className="mt-4 flex items-center text-[10px] text-green-400 font-bold bg-green-950/40 w-max px-2 py-1 rounded">
                <ArrowUpRight className="w-3 h-3 mr-1" /> +12.5% vs last month
              </div>
            </SpotlightCard>

            <SpotlightCard spotlightColor="rgba(34, 197, 94, 0.15)" className="!p-5 bg-[#0c0c0c] border border-neutral-900 rounded-2xl flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 text-neutral-400 mb-1">
                  <Recycle className="w-4 h-4 text-green-500" />
                  <p className="text-[10px] font-bold tracking-wider uppercase">Green Coins Balance</p>
                </div>
                <h3 className="text-3xl font-black text-white">{walletBalance} <span className="text-sm font-medium text-neutral-500">GC</span></h3>
              </div>
              <div className="mt-4 pt-3 border-t border-neutral-900 flex items-center justify-between">
                <div>
                  <p className="text-[9px] text-neutral-500 uppercase font-bold tracking-wider">Redeemable Cash Value</p>
                  <p className="text-sm font-bold text-green-400">₹{(walletBalance * 2.5).toLocaleString()}</p>
                </div>
                <Link href="/profile">
                  <button className="bg-green-600 hover:bg-green-500 text-white text-[10px] font-bold px-3 py-1.5 rounded-lg transition-colors shadow-lg">
                    Redeem
                  </button>
                </Link>
              </div>
            </SpotlightCard>

            {/* Recent Pickups Mini-Widget */}
            <div className="bg-[#0c0c0c] border border-neutral-900 rounded-2xl p-5 space-y-4">
              <h4 className="text-xs font-bold text-neutral-400 uppercase tracking-wider">Upcoming Scheduled Pickups</h4>
              
              <div className="space-y-3">
                {pickups.length === 0 ? (
                  <p className="text-[10px] text-neutral-500">No scheduled pickups.</p>
                ) : (
                  pickups.slice(0, 3).map(pickup => (
                    <div key={pickup.id} className="flex items-center justify-between bg-neutral-950 p-3 rounded-xl border border-neutral-900">
                      <div>
                        <p className="text-[10px] font-bold text-white truncate max-w-[120px]">{pickup.category}</p>
                        <p className="text-[9px] text-neutral-500 mt-0.5">{pickup.date} • {pickup.time}</p>
                      </div>
                      <span className="text-[8px] px-2 py-1 bg-green-950/50 border border-green-500/30 text-green-400 rounded-full font-bold uppercase tracking-wider">
                        {pickup.status}
                      </span>
                    </div>
                  ))
                )}
              </div>
              
              <Link href="/pickup">
                <button className="w-full mt-2 bg-neutral-900 hover:bg-neutral-800 text-white font-bold py-2.5 rounded-xl text-[10px] transition-colors border border-neutral-800">
                  Schedule New Logistics
                </button>
              </Link>
            </div>

          </div>

          {/* Right Column: 3D Map Visualizer (Spans 2 cols on LG) */}
          <div className="lg:col-span-2 space-y-6">
            <SpotlightCard spotlightColor="rgba(34, 197, 94, 0.1)" className="!p-0 bg-[#0c0c0c] border border-neutral-900 rounded-2xl overflow-hidden h-[450px] relative flex flex-col shadow-2xl">
              
              {/* Map Header Overlay */}
              <div className="absolute top-4 left-4 z-20 flex items-center gap-3">
                <div className="bg-neutral-950/80 backdrop-blur-md border border-neutral-800 p-2.5 rounded-xl shadow-lg flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-green-500 animate-pulse"></span>
                  <div>
                    <h3 className="text-[10px] font-bold text-white uppercase tracking-wider">AI Node Matchmaking</h3>
                    <p className="text-[8px] text-green-400">{marketplaceItems.length} active listings routing...</p>
                  </div>
                </div>
              </div>

              {/* Map Component */}
              <div className="absolute inset-0 z-0">
                <DashboardMap 
                  hubLocation={[16.3067, 80.4365]} // Default center to Guntur
                  userLocation={null} 
                  extraMarkers={agencies} 
                />
              </div>

              {/* Map Footer overlay */}
              <div className="absolute bottom-4 left-4 right-4 z-20 flex justify-between items-end">
                <div className="bg-neutral-950/80 backdrop-blur-md border border-neutral-800 px-3 py-2 rounded-xl text-[9px] text-neutral-400">
                  Real-time geographical proximity distribution vectors connecting <br/><strong className="text-white">Household Sellers</strong> with <strong className="text-green-400">Certified Recycling Plants</strong>
                </div>
                
                <Link href="/marketplace">
                  <button className="bg-green-600 hover:bg-green-500 text-white font-bold py-2.5 px-5 rounded-xl text-xs transition-colors shadow-lg flex items-center gap-1.5">
                    View Network <ArrowUpRight className="w-4 h-4" />
                  </button>
                </Link>
              </div>
            </SpotlightCard>

            {/* Quick Actions Row */}
            <div className="grid grid-cols-2 gap-4">
              <Link href="/scan" className="bg-[#0c0c0c] border border-neutral-900 hover:border-green-500/50 rounded-2xl p-5 flex items-center justify-between group transition-colors">
                <div>
                  <h4 className="text-sm font-bold text-white">AI Scanner</h4>
                  <p className="text-[10px] text-neutral-500 mt-1">Audit chemical matrices</p>
                </div>
                <div className="w-10 h-10 rounded-full bg-neutral-950 flex items-center justify-center border border-neutral-900 group-hover:border-green-500/50 group-hover:bg-green-500/10 transition-colors">
                  <ArrowUpRight className="w-4 h-4 text-neutral-400 group-hover:text-green-500" />
                </div>
              </Link>
              
              <Link href="/analytics" className="bg-[#0c0c0c] border border-neutral-900 hover:border-green-500/50 rounded-2xl p-5 flex items-center justify-between group transition-colors">
                <div>
                  <h4 className="text-sm font-bold text-white">ESG Analytics</h4>
                  <p className="text-[10px] text-neutral-500 mt-1">Download carbon reports</p>
                </div>
                <div className="w-10 h-10 rounded-full bg-neutral-950 flex items-center justify-center border border-neutral-900 group-hover:border-green-500/50 group-hover:bg-green-500/10 transition-colors">
                  <ArrowUpRight className="w-4 h-4 text-neutral-400 group-hover:text-green-500" />
                </div>
              </Link>
            </div>

            {/* Live Material Market Rates Widget */}
            <SpotlightCard spotlightColor="rgba(34, 197, 94, 0.1)" className="!p-5 bg-[#0c0c0c] border border-neutral-900 rounded-2xl mt-6">
              <div className="flex items-center justify-between mb-4">
                <h4 className="text-xs font-bold text-neutral-400 uppercase tracking-wider">Current Market Values (₹ / kg)</h4>
                <span className="text-[9px] text-green-500 bg-green-500/10 px-2 py-1 rounded border border-green-500/20 flex items-center gap-1 animate-pulse">
                  <span className="w-1.5 h-1.5 bg-green-500 rounded-full"></span> Live Rates
                </span>
              </div>
              
              <div className="h-48 w-full mt-2">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={[
                    { name: "Plastics", avg: 21.5, fill: "#22c55e" },
                    { name: "E-Waste", avg: 115, fill: "#3b82f6" },
                    { name: "Metals", avg: 67.5, fill: "#f59e0b" },
                    { name: "Paper", avg: 12, fill: "#10b981" },
                    { name: "Glass", avg: 6.5, fill: "#64748b" },
                  ]} margin={{ top: 10, right: 10, left: -25, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#262626" vertical={false} />
                    <XAxis dataKey="name" stroke="#525252" fontSize={10} tickLine={false} axisLine={false} />
                    <YAxis stroke="#525252" fontSize={10} tickLine={false} axisLine={false} tickFormatter={(value) => `₹${value}`} />
                    <Tooltip 
                      cursor={{ fill: '#171717' }} 
                      contentStyle={{ backgroundColor: '#0a0a0a', border: '1px solid #262626', borderRadius: '12px', fontSize: '12px', color: '#fff', boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.5)' }}
                      itemStyle={{ color: '#fff', fontWeight: 'bold' }}
                      formatter={(value) => [`₹${value} / kg`, "Average Rate"]}
                    />
                    <Bar dataKey="avg" radius={[4, 4, 0, 0]} maxBarSize={40}>
                      {
                        [
                          { name: "Plastics", avg: 21.5, fill: "#22c55e" },
                          { name: "E-Waste", avg: 115, fill: "#3b82f6" },
                          { name: "Metals", avg: 67.5, fill: "#f59e0b" },
                          { name: "Paper", avg: 12, fill: "#10b981" },
                          { name: "Glass", avg: 6.5, fill: "#64748b" },
                        ].map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.fill} />
                        ))
                      }
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </SpotlightCard>

          </div>

        </div>

      </main>
    </div>
  );
}
