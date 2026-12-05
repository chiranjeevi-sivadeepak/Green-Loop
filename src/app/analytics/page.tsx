"use client";

import { useState } from "react";
import Sidebar from "@/components/ui/Sidebar";
import SpotlightCard from "@/components/ui/SpotlightCard";
import { BarChart3, Cloud, TreePine, Droplet, Zap, Download, ShieldCheck, PieChart as PieChartIcon, ArrowUpRight, Award, Info } from "lucide-react";
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, PieChart, Pie, Cell } from "recharts";
import { useAppStore } from "@/context/AppContext";

const carbonData = [
  { month: "Feb", carbon: 12 },
  { month: "Mar", carbon: 18 },
  { month: "Apr", carbon: 16 },
  { month: "May", carbon: 24 },
  { month: "Jun", carbon: 30 },
  { month: "Jul", carbon: 38 },
];

const wasteMixData = [
  { name: "Plastics", value: 60, color: "#22c55e" },
  { name: "Paper & Card", value: 20, color: "#10b981" },
  { name: "Metals", value: 10, color: "#3b82f6" },
  { name: "E-Waste", value: 10, color: "#f59e0b" },
];

export default function AnalyticsPage() {
  const { carbonOffset, walletBalance, pickups, marketplaceItems } = useAppStore();
  const [downloading, setDownloading] = useState(false);
  const [downloaded, setDownloaded] = useState(false);

  const handleDownloadReport = () => {
    setDownloading(true);
    setDownloaded(false);

    const rows = [
      ["GreenLoop ESG & Sustainability Report", new Date().toISOString()],
      [],
      ["Metric", "Value", "Unit"],
      ["Total Carbon Offset", carbonOffset.toFixed(1), "kg CO2"],
      ["Green Coins Balance", walletBalance.toString(), "GC"],
      ["Scheduled Pickups", pickups.length.toString(), "Bookings"],
      ["Marketplace Listings", marketplaceItems.length.toString(), "Items"],
      ["Estimated Trees Saved", "7.2", "Mature Trees"],
      ["Water Conserved", "1850", "Liters"],
      ["Energy Recovered", "164", "kWh"],
      [],
      ["Month", "Carbon Offset (kg CO2)"],
      ...carbonData.map((d) => [d.month, d.carbon.toString()]),
      [],
      ["Material", "Share (%)"],
      ...wasteMixData.map((w) => [w.name, w.value.toString()]),
    ];

    const csvContent = rows.map((r) => r.map((c) => `"${String(c).replace(/"/g, '""')}"`).join(",")).join("\n");
    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `greenloop-esg-report-${new Date().toISOString().split("T")[0]}.csv`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    setDownloading(false);
    setDownloaded(true);
    setTimeout(() => setDownloaded(false), 3000);
  };

  return (
    <div className="min-h-screen bg-[#050505] text-white flex flex-col md:flex-row font-sans">
      <Sidebar />
      
      {/* Background Gradients */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[20%] right-[10%] w-[500px] h-[500px] bg-green-500/5 rounded-full blur-[140px]"></div>
        <div className="absolute bottom-[20%] left-[20%] w-[450px] h-[450px] bg-emerald-600/5 rounded-full blur-[130px]"></div>
      </div>

      <main className="flex-1 md:pl-64 md:pt-16 p-6 space-y-6 max-w-7xl w-full mx-auto z-10 relative">
        
        {/* Page title */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-neutral-900 mt-4 md:mt-0">
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-white flex items-center gap-2">
              <BarChart3 className="w-6 h-6 text-green-500" />
              Sustainability & ESG Analytics
            </h1>
            <p className="text-xs text-neutral-400 mt-1">
              Visualize your environmental impact and track measurable progress over time.
            </p>
          </div>
          <button 
            onClick={handleDownloadReport}
            disabled={downloading}
            className="bg-green-600 hover:bg-green-500 text-white font-bold py-3 px-5 rounded-xl text-xs transition-all shadow-[0_0_15px_rgba(34,197,94,0.3)] flex items-center gap-2"
          >
            {downloading ? (
              <>
                <span className="w-3.5 h-3.5 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                Generating PDF...
              </>
            ) : downloaded ? (
              <>
                <ShieldCheck className="w-4 h-4 text-white" />
                Report Downloaded
              </>
            ) : (
              <>
                <Download className="w-4 h-4" />
                Export Full ESG Report
              </>
            )}
          </button>
        </div>

        {/* Impact Equivalence Section - UNIQUE CONTENT */}
        <div className="space-y-4">
          <div className="flex items-center gap-2 text-white">
            <Info className="w-5 h-5 text-blue-500" />
            <h2 className="text-base font-bold">Your Real-World Environmental Impact</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <SpotlightCard spotlightColor="rgba(34, 197, 94, 0.12)" className="!p-5 bg-gradient-to-br from-neutral-900/50 to-neutral-950 border border-neutral-800/50 rounded-2xl">
              <div className="flex items-center gap-3 mb-3">
                <div className="p-2 bg-green-500/10 rounded-lg"><TreePine className="w-5 h-5 text-green-500" /></div>
                <h3 className="text-[11px] font-bold text-neutral-400 uppercase tracking-wider">Trees Saved</h3>
              </div>
              <p className="text-2xl font-black text-white">7.2 <span className="text-sm font-medium text-neutral-500">Mature Trees</span></p>
              <p className="text-[10px] text-neutral-500 mt-3 border-t border-neutral-900 pt-3">
                Your paper recycling alone prevented the logging of over 7 full-grown trees this year.
              </p>
            </SpotlightCard>

            <SpotlightCard spotlightColor="rgba(59, 130, 246, 0.12)" className="!p-5 bg-gradient-to-br from-neutral-900/50 to-neutral-950 border border-neutral-800/50 rounded-2xl">
              <div className="flex items-center gap-3 mb-3">
                <div className="p-2 bg-blue-500/10 rounded-lg"><Droplet className="w-5 h-5 text-blue-500" /></div>
                <h3 className="text-[11px] font-bold text-neutral-400 uppercase tracking-wider">Water Conserved</h3>
              </div>
              <p className="text-2xl font-black text-white">1,850 <span className="text-sm font-medium text-neutral-500">Liters</span></p>
              <p className="text-[10px] text-neutral-500 mt-3 border-t border-neutral-900 pt-3">
                Enough clean drinking water saved to sustain an average family of four for over a month.
              </p>
            </SpotlightCard>

            <SpotlightCard spotlightColor="rgba(245, 158, 11, 0.12)" className="!p-5 bg-gradient-to-br from-neutral-900/50 to-neutral-950 border border-neutral-800/50 rounded-2xl">
              <div className="flex items-center gap-3 mb-3">
                <div className="p-2 bg-yellow-500/10 rounded-lg"><Zap className="w-5 h-5 text-yellow-500" /></div>
                <h3 className="text-[11px] font-bold text-neutral-400 uppercase tracking-wider">Energy Recovered</h3>
              </div>
              <p className="text-2xl font-black text-white">164 <span className="text-sm font-medium text-neutral-500">kWh</span></p>
              <p className="text-[10px] text-neutral-500 mt-3 border-t border-neutral-900 pt-3">
                The equivalent electrical energy required to power a standard household for 12 days.
              </p>
            </SpotlightCard>

            <SpotlightCard spotlightColor="rgba(255, 255, 255, 0.1)" className="!p-5 bg-gradient-to-br from-neutral-900/50 to-neutral-950 border border-neutral-800/50 rounded-2xl">
              <div className="flex items-center gap-3 mb-3">
                <div className="p-2 bg-slate-500/10 rounded-lg"><Cloud className="w-5 h-5 text-slate-400" /></div>
                <h3 className="text-[11px] font-bold text-neutral-400 uppercase tracking-wider">Carbon Kept Out</h3>
              </div>
              <p className="text-2xl font-black text-white">{carbonOffset.toFixed(1)} <span className="text-sm font-medium text-neutral-500">kg CO₂</span></p>
              <p className="text-[10px] text-neutral-500 mt-3 border-t border-neutral-900 pt-3">
                Equal to taking a gas-powered car off the road for a 150-kilometer journey.
              </p>
            </SpotlightCard>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          {/* Circular Chart - Waste Ratios with Recharts */}
          <SpotlightCard spotlightColor="rgba(34, 197, 94, 0.1)" className="!p-5 bg-[#0c0c0c] border border-neutral-900 rounded-2xl lg:col-span-1 flex flex-col justify-between">
            <div>
              <div className="flex justify-between items-center mb-2">
                <h3 className="text-sm font-bold text-neutral-200 flex items-center gap-1.5"><PieChartIcon className="w-4 h-4 text-green-500" /> Waste Material Mix</h3>
                <span className="text-[10px] text-neutral-500 bg-neutral-900 px-2 py-1 rounded">By Weight</span>
              </div>
              
              <div className="h-48 w-full relative">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Tooltip 
                      contentStyle={{ backgroundColor: '#0a0a0a', border: '1px solid #262626', borderRadius: '8px', fontSize: '11px', color: '#fff' }}
                      itemStyle={{ color: '#fff', fontWeight: 'bold' }}
                      formatter={(value) => [`${value}%`, "Share"]}
                    />
                    <Pie
                      data={wasteMixData}
                      cx="50%"
                      cy="50%"
                      innerRadius={50}
                      outerRadius={75}
                      paddingAngle={5}
                      dataKey="value"
                      stroke="none"
                    >
                      {wasteMixData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                  </PieChart>
                </ResponsiveContainer>
                
                {/* Center text overlay */}
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                  <div className="text-center mt-2">
                    <p className="text-[10px] font-bold text-neutral-500">Total Mass</p>
                    <p className="text-lg font-black text-white">820 kg</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-2.5 text-xs border-t border-neutral-900 pt-4 mt-2">
              {wasteMixData.map((item, idx) => (
                <div key={idx} className="flex justify-between items-center">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full" style={{ backgroundColor: item.color }}></span> 
                    <span className="text-neutral-300">{item.name}</span>
                  </div>
                  <span className="font-semibold text-white">{item.value}%</span>
                </div>
              ))}
            </div>
          </SpotlightCard>

          {/* Area Chart - CO2 Offsets monthly */}
          <SpotlightCard spotlightColor="rgba(34, 197, 94, 0.15)" className="!p-5 bg-[#0c0c0c] border border-neutral-900 rounded-2xl lg:col-span-2 flex flex-col justify-between">
            <div>
              <div className="flex justify-between items-center mb-6">
                <div>
                  <h3 className="text-sm font-bold text-neutral-200 flex items-center gap-1.5"><BarChart3 className="w-4 h-4 text-green-500" /> Carbon Mitigation Trend</h3>
                  <p className="text-[10px] text-neutral-500 mt-1">Tracking your atmospheric carbon reduction over the last 6 months.</p>
                </div>
                <span className="text-[10px] font-bold text-green-400 bg-green-500/10 border border-green-500/20 px-3 py-1.5 rounded-full flex items-center gap-1">
                  <ArrowUpRight className="w-3 h-3" /> Growth: +21%
                </span>
              </div>
              
              {/* Recharts Area Graph */}
              <div className="h-56 w-full mt-4">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={carbonData} margin={{ top: 10, right: 10, left: -25, bottom: 0 }}>
                    <defs>
                      <linearGradient id="colorCarbon" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#22c55e" stopOpacity={0.4}/>
                        <stop offset="95%" stopColor="#22c55e" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#171717" vertical={false} />
                    <XAxis dataKey="month" stroke="#525252" fontSize={10} tickLine={false} axisLine={false} />
                    <YAxis stroke="#525252" fontSize={10} tickLine={false} axisLine={false} tickFormatter={(val) => `${val}kg`} />
                    <Tooltip 
                      contentStyle={{ backgroundColor: '#0a0a0a', border: '1px solid #262626', borderRadius: '8px', fontSize: '11px', color: '#fff' }}
                      itemStyle={{ color: '#22c55e', fontWeight: 'bold' }}
                      formatter={(value) => [`${value} kg CO₂`, "Offset"]}
                    />
                    <Area type="monotone" dataKey="carbon" stroke="#22c55e" strokeWidth={3} fillOpacity={1} fill="url(#colorCarbon)" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>
            
            {/* Disclaimer at bottom */}
            <div className="text-[10px] text-neutral-500 pt-4 border-t border-neutral-900 mt-4">
              * Carbon equivalence calculations are strictly aligned with the Intergovernmental Panel on Climate Change (IPCC) methodologies for circular waste ecosystems.
            </div>
          </SpotlightCard>

        </div>

        {/* Community Leaderboard (Guntur) */}
        <div className="mt-4">
          <SpotlightCard spotlightColor="rgba(234, 179, 8, 0.15)" className="!p-5 bg-gradient-to-r from-[#0c0c0c] to-neutral-950 border border-neutral-900 rounded-2xl">
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 bg-yellow-500/10 border border-yellow-500/20 rounded-2xl flex items-center justify-center">
                  <Award className="w-7 h-7 text-yellow-500" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white">Guntur Eco-Leaderboard</h3>
                  <p className="text-xs text-neutral-400 mt-0.5">You are in the <strong className="text-yellow-500">Top 4%</strong> of household recyclers in your district this month!</p>
                </div>
              </div>
              <div className="flex items-center gap-6">
                <div className="text-right">
                  <p className="text-[10px] text-neutral-500 font-bold uppercase tracking-wider">Current Rank</p>
                  <p className="text-2xl font-black text-white">#142</p>
                </div>
                <div className="h-10 w-px bg-neutral-800"></div>
                <div className="text-right">
                  <p className="text-[10px] text-neutral-500 font-bold uppercase tracking-wider">Points to Next Rank</p>
                  <p className="text-xl font-black text-green-400">120 GC</p>
                </div>
              </div>
            </div>
          </SpotlightCard>
        </div>

      </main>
    </div>
  );
}
