"use client";

import Image from "next/image";
import SpotlightCard from "@/components/ui/SpotlightCard";
import Sidebar from "@/components/ui/Sidebar";
import { Info, Leaf, Target, HeartHandshake, ShieldCheck, Zap } from "lucide-react";

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-[#050505] text-white flex flex-col md:flex-row font-sans relative">
      <Sidebar />

      {/* Background Gradients */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[10%] left-[30%] w-[600px] h-[600px] bg-green-500/5 rounded-full blur-[150px]"></div>
        <div className="absolute bottom-[10%] right-[10%] w-[500px] h-[500px] bg-emerald-600/5 rounded-full blur-[140px]"></div>
      </div>

      <main className="flex-1 md:pl-64 md:pt-16 p-6 md:p-10 space-y-12 max-w-7xl w-full mx-auto z-10 relative">

        {/* Hero Section */}
        <div className="flex flex-col items-center text-center max-w-3xl mx-auto py-12">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-green-500/10 border border-green-500/20 text-green-400 text-xs font-bold uppercase tracking-wider mb-6">
            <Info className="w-3.5 h-3.5" /> Our Mission
          </div>
          <h1 className="text-4xl md:text-5xl font-black tracking-tight text-white mb-6">
            Building a Sustainable Future, <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-emerald-600">Together.</span>
          </h1>
          <p className="text-neutral-400 text-lg leading-relaxed">
            Our mission is to revolutionize localized waste management by turning everyday refuse into a valuable, circular resource.
          </p>
        </div>

        {/* Hero Section */}
        <SpotlightCard spotlightColor="rgba(34, 197, 94, 0.1)" className="!p-8 bg-gradient-to-br from-[#0c0c0c] to-neutral-950 border border-neutral-900 rounded-3xl relative overflow-hidden">
          <div className="absolute top-0 right-0 p-12 opacity-5 pointer-events-none">
            <Leaf className="w-64 h-64 text-green-500" />
          </div>
          <div className="relative z-10 max-w-3xl">
            <h2 className="text-2xl font-bold text-white mb-4">The Goal of the Project</h2>
            <p className="text-neutral-300 leading-relaxed mb-6">
              GreenLoop was built with a single, clear objective: to construct a fully decentralized, transparent, and rewarding ecosystem for recycling. We noticed a severe disconnect between households throwing away valuable recyclable materials and local industries that desperately need those raw materials.
            </p>
            <p className="text-neutral-300 leading-relaxed">
              By introducing an intelligent AI-driven sorting system, dynamic local marketplaces, and real-world logistics tracking (like in Guntur), GreenLoop bridges this gap. We incentivize users with "Green Coins" for their eco-friendly actions, gamifying the entire experience so that saving the planet is not just the right thing to do, but the rewarding thing to do.
            </p>
          </div>
        </SpotlightCard>

        {/* Core Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <SpotlightCard spotlightColor="rgba(34, 197, 94, 0.15)" className="!p-6 bg-[#0c0c0c] border border-neutral-900 rounded-2xl flex flex-col items-start gap-4">
            <div className="w-12 h-12 bg-green-500/10 border border-green-500/20 rounded-xl flex items-center justify-center">
              <Target className="w-6 h-6 text-green-500" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-white mb-2">Circular Economy</h3>
              <p className="text-xs text-neutral-400 leading-relaxed">
                Keeping materials in use for as long as possible. We ensure plastic, glass, paper, and metal are re-introduced to local supply chains rather than ending up in landfills.
              </p>
            </div>
          </SpotlightCard>

          <SpotlightCard spotlightColor="rgba(59, 130, 246, 0.15)" className="!p-6 bg-[#0c0c0c] border border-neutral-900 rounded-2xl flex flex-col items-start gap-4">
            <div className="w-12 h-12 bg-blue-500/10 border border-blue-500/20 rounded-xl flex items-center justify-center">
              <Zap className="w-6 h-6 text-blue-500" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-white mb-2">AI Optimization</h3>
              <p className="text-xs text-neutral-400 leading-relaxed">
                Using TensorFlow and Generative AI, GreenLoop automatically identifies, categorizes, and prices waste items to guarantee fair market value instantly.
              </p>
            </div>
          </SpotlightCard>

          <SpotlightCard spotlightColor="rgba(245, 158, 11, 0.15)" className="!p-6 bg-[#0c0c0c] border border-neutral-900 rounded-2xl flex flex-col items-start gap-4">
            <div className="w-12 h-12 bg-yellow-500/10 border border-yellow-500/20 rounded-xl flex items-center justify-center">
              <HeartHandshake className="w-6 h-6 text-yellow-500" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-white mb-2">Community Driven</h3>
              <p className="text-xs text-neutral-400 leading-relaxed">
                From local collector agencies to household participants, the platform builds trust and encourages friendly competition through gamified community leaderboards.
              </p>
            </div>
          </SpotlightCard>

          <SpotlightCard spotlightColor="rgba(168, 85, 247, 0.15)" className="!p-6 bg-[#0c0c0c] border border-neutral-900 rounded-2xl flex flex-col items-start gap-4">
            <div className="w-12 h-12 bg-purple-500/10 border border-purple-500/20 rounded-xl flex items-center justify-center">
              <ShieldCheck className="w-6 h-6 text-purple-500" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-white mb-2">Verified ESG Impact</h3>
              <p className="text-xs text-neutral-400 leading-relaxed">
                We track every kilogram of offset carbon and every drop of conserved water with IPCC methodology, providing users with verifiable, reportable ESG metrics.
              </p>
            </div>
          </SpotlightCard>
        </div>

        {/* Footer Note */}
        <footer className="mt-16 text-center border-t border-neutral-900 pt-8 pb-12">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Image src="/greenloop-logo.webp" alt="" width={538} height={469} className="h-6 w-7 object-contain" />
            <span className="text-lg font-bold text-white tracking-tight">GreenLoop</span>
          </div>
          <p className="text-sm text-neutral-500 font-medium">
            Building a greener future, one loop at a time.
          </p>
          <p className="text-xs text-neutral-600 mt-2">
            © {new Date().getFullYear()} GreenLoop Inc. All rights reserved.
          </p>
        </footer>

      </main>
    </div>
  );
}
