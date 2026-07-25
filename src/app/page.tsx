"use client";

import Link from "next/link";
import { ArrowRight, Leaf, Shield, Globe, Award, Sparkles, Coins, MapPin } from "lucide-react";
import SpecularButton from "@/components/ui/SpecularButton";
import CardSwap, { Card } from "@/components/ui/CardSwap";
import AnimatedList from "@/components/ui/AnimatedList";
import DotField from "@/components/ui/DotField";

export default function LandingPage() {
  
  // Custom mock data for the AnimatedList feed
  const feedItems = [
    (
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-green-500/10 flex items-center justify-center border border-green-500/20">
            <Leaf className="w-4 h-4 text-green-400" />
          </div>
          <div>
            <p className="text-sm font-semibold text-white">Rahul S. <span className="text-neutral-500 font-normal">(Household)</span></p>
            <p className="text-xs text-neutral-400 flex items-center gap-1"><MapPin className="w-3.5 h-3.5 text-neutral-500" /> Recycled 1.2kg PET Bottles</p>
          </div>
        </div>
        <div className="text-right">
          <p className="text-xs font-bold text-green-400 flex items-center gap-1 justify-end"><Coins className="w-3.5 h-3.5" /> +24 Coins</p>
          <p className="text-[10px] text-neutral-500">2 mins ago</p>
        </div>
      </div>
    ),
    (
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-blue-500/10 flex items-center justify-center border border-blue-500/20">
            <Award className="w-4 h-4 text-blue-400" />
          </div>
          <div>
            <p className="text-sm font-semibold text-white">TechCorp Solutions <span className="text-neutral-500 font-normal">(Business)</span></p>
            <p className="text-xs text-neutral-400 flex items-center gap-1"><MapPin className="w-3.5 h-3.5 text-neutral-500" /> Recycled 45kg E-waste</p>
          </div>
        </div>
        <div className="text-right">
          <p className="text-xs font-bold text-green-400 flex items-center gap-1 justify-end"><Coins className="w-3.5 h-3.5" /> +900 Coins</p>
          <p className="text-[10px] text-neutral-500">12 mins ago</p>
        </div>
      </div>
    ),
    (
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-emerald-500/10 flex items-center justify-center border border-emerald-500/20">
            <Leaf className="w-4 h-4 text-emerald-400" />
          </div>
          <div>
            <p className="text-sm font-semibold text-white">EcoNGO Hub <span className="text-neutral-500 font-normal">(NGO)</span></p>
            <p className="text-xs text-neutral-400 flex items-center gap-1"><MapPin className="w-3.5 h-3.5 text-neutral-500" /> Donated 12kg Textiles</p>
          </div>
        </div>
        <div className="text-right">
          <p className="text-xs font-bold text-emerald-400 flex items-center gap-1 justify-end">Saved 120L Water</p>
          <p className="text-[10px] text-neutral-500">25 mins ago</p>
        </div>
      </div>
    ),
    (
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-green-500/10 flex items-center justify-center border border-green-500/20">
            <Leaf className="w-4 h-4 text-green-400" />
          </div>
          <div>
            <p className="text-sm font-semibold text-white">Priya Patel <span className="text-neutral-500 font-normal">(Household)</span></p>
            <p className="text-xs text-neutral-400 flex items-center gap-1"><MapPin className="w-3.5 h-3.5 text-neutral-500" /> Recycled 8.5kg Glass Bottles</p>
          </div>
        </div>
        <div className="text-right">
          <p className="text-xs font-bold text-green-400 flex items-center gap-1 justify-end"><Coins className="w-3.5 h-3.5" /> +170 Coins</p>
          <p className="text-[10px] text-neutral-500">1 hour ago</p>
        </div>
      </div>
    ),
    (
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-amber-500/10 flex items-center justify-center border border-amber-500/20">
            <Sparkles className="w-4 h-4 text-amber-400" />
          </div>
          <div>
            <p className="text-sm font-semibold text-white">GreenHotel Group <span className="text-neutral-500 font-normal">(Business)</span></p>
            <p className="text-xs text-neutral-400 flex items-center gap-1"><MapPin className="w-3.5 h-3.5 text-neutral-500" /> Recycled 120kg Organic Waste</p>
          </div>
        </div>
        <div className="text-right">
          <p className="text-xs font-bold text-green-400 flex items-center gap-1 justify-end">Saved 240kg CO₂</p>
          <p className="text-[10px] text-neutral-500">2 hours ago</p>
        </div>
      </div>
    )
  ];

  return (
    <div className="min-h-screen bg-[#050505] text-white flex flex-col relative overflow-hidden font-sans">
      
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

      {/* Nav */}
      <header className="p-6 flex justify-between items-center z-10 max-w-7xl mx-auto w-full">
        <div className="flex items-center gap-2">
           <Leaf className="w-6 h-6 text-green-500" />
           <span className="text-xl font-bold tracking-tight">GreenLoop</span>
        </div>
        <div className="flex gap-4 items-center">
          <Link href="/auth/login" className="px-4 py-2 text-sm font-semibold text-neutral-400 hover:text-green-400 transition-colors">
            Login
          </Link>
          <Link href="/auth/register">
            <SpecularButton
              size="sm"
              radius={10}
              lineColor="#22c55e"
              baseColor="#15803d"
              textColor="#ffffff"
              intensity={1.2}
              autoAnimate={true}
            >
              Get Started
            </SpecularButton>
          </Link>
        </div>
      </header>

      {/* Hero Content */}
      <main className="flex-1 flex flex-col lg:flex-row items-center justify-between max-w-7xl mx-auto w-full px-6 z-10 gap-16 mt-12 mb-20">
        
        {/* Left Side text */}
        <div className="flex-1 text-left flex flex-col items-start max-w-2xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-green-500/10 border border-green-500/20 text-green-400 text-xs font-semibold mb-8">
            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
            AI For a Sustainable Tomorrow
          </div>
          
          <h1 className="text-4xl md:text-6xl font-bold tracking-tighter leading-tight mb-6">
            Turn Waste Into <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-emerald-500">Value.</span><br/>
            Build a Greener Future.
          </h1>
          
          <p className="text-base md:text-lg text-neutral-400 mb-10 leading-relaxed">
            An AI-powered marketplace that identifies waste, estimates its value, connects you with buyers, and tracks real environmental impact.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
            <Link href="/auth/register" className="px-8 py-4 bg-[#121212]/80 border border-neutral-800 hover:bg-[#181818] rounded-xl text-sm font-semibold transition-all flex items-center justify-center gap-2 hover:border-neutral-700">
              Join the Movement <ArrowRight className="w-4 h-4 text-green-500" />
            </Link>
          </div>
        </div>

        {/* Right Side - Card Swap Animations */}
        <div className="flex-1 relative flex items-center justify-center h-[450px] w-full max-w-[450px] lg:max-w-none">
          <CardSwap
            width={340}
            height={260}
            cardDistance={20}
            verticalDistance={20}
            delay={3500}
            pauseOnHover={true}
            skewAmount={3}
            easing="elastic"
          >
            <Card className="p-6 border border-neutral-800 bg-[#0d0d0d] flex flex-col justify-between shadow-2xl">
              <div>
                <span className="text-xs font-semibold text-green-500 tracking-wider uppercase">AI Scanner Result</span>
                <h3 className="text-xl font-bold mt-2 text-white">PET Plastic Bottle</h3>
                <p className="text-sm text-green-400 mt-1">♻️ 98% Recyclable</p>
                <div className="mt-4 grid grid-cols-2 gap-2 text-xs">
                  <div className="bg-[#121212] p-2.5 rounded-lg border border-neutral-800">
                    <p className="text-neutral-500 mb-0.5">Est. Price</p>
                    <p className="font-semibold text-white">₹12 - ₹18</p>
                  </div>
                  <div className="bg-[#121212] p-2.5 rounded-lg border border-neutral-800">
                    <p className="text-neutral-500 mb-0.5">CO₂ Saved</p>
                    <p className="font-semibold text-green-400">2.4 kg</p>
                  </div>
                </div>
              </div>
              <p className="text-xs text-neutral-500">Scan & value estimation is instant.</p>
            </Card>

            <Card className="p-6 border border-neutral-800 bg-[#0d0d0d] flex flex-col justify-between shadow-2xl">
              <div>
                <span className="text-xs font-semibold text-green-500 tracking-wider uppercase">Environmental Impact</span>
                <h3 className="text-xl font-bold mt-2 text-white">28.4 kg CO₂ Saved</h3>
                <p className="text-sm text-neutral-400 mt-1">Your contribution this month</p>
                <div className="mt-4 grid grid-cols-2 gap-2 text-xs">
                  <div className="bg-[#121212] p-2.5 rounded-lg border border-neutral-800">
                    <p className="text-neutral-500 mb-0.5">Energy Saved</p>
                    <p className="font-semibold text-yellow-500">110 kWh</p>
                  </div>
                  <div className="bg-[#121212] p-2.5 rounded-lg border border-neutral-800">
                    <p className="text-neutral-500 mb-0.5">Trees Saved</p>
                    <p className="font-semibold text-green-500">5 Trees</p>
                  </div>
                </div>
              </div>
              <p className="text-xs text-neutral-500">Auto calculated on every successful sale.</p>
            </Card>

            <Card className="p-6 border border-neutral-800 bg-[#0d0d0d] flex flex-col justify-between shadow-2xl">
              <div>
                <span className="text-xs font-semibold text-green-500 tracking-wider uppercase">Active Marketplace</span>
                <h3 className="text-xl font-bold mt-2 text-white">Connect with Buyers</h3>
                <p className="text-sm text-neutral-400 mt-1">Instant matches within your area</p>
                <div className="mt-4 space-y-2 text-xs">
                  <div className="flex justify-between items-center bg-[#121212] p-2.5 rounded-lg border border-neutral-800">
                    <span className="text-white">Green Planet Recyclers</span>
                    <span className="font-bold text-green-400">₹16/kg</span>
                  </div>
                  <div className="flex justify-between items-center bg-[#121212] p-2.5 rounded-lg border border-neutral-800">
                    <span className="text-white">Eco Scrap Hub</span>
                    <span className="font-bold text-green-400">₹15/kg</span>
                  </div>
                </div>
              </div>
              <p className="text-xs text-neutral-500">Compare rates & book pickups instantly.</p>
            </Card>
          </CardSwap>
        </div>

      </main>

      {/* Feature Grid */}
      <section className="border-t border-neutral-900 bg-[#070707] py-20 px-6 z-10">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full">
            <div className="p-8 rounded-2xl bg-[#0c0c0c] border border-neutral-900 hover:border-neutral-800 transition-colors">
              <div className="w-12 h-12 rounded-xl bg-green-500/10 flex items-center justify-center mb-6">
                <Globe className="w-6 h-6 text-green-500" />
              </div>
              <h3 className="text-xl font-bold mb-3">AI Waste Identification</h3>
              <p className="text-neutral-400 text-sm leading-relaxed">
                Simply upload or snap a photo of any waste item. Our advanced Gemini Vision models identify material composition, recyclability, and calculate exact weights and CO2 equivalence.
              </p>
            </div>
            <div className="p-8 rounded-2xl bg-[#0c0c0c] border border-neutral-900 hover:border-neutral-800 transition-colors">
              <div className="w-12 h-12 rounded-xl bg-green-500/10 flex items-center justify-center mb-6">
                <Shield className="w-6 h-6 text-green-500" />
              </div>
              <h3 className="text-xl font-bold mb-3">Smart Marketplace</h3>
              <p className="text-neutral-400 text-sm leading-relaxed">
                Connect directly with verified localized buyers, corporate recyclers, and community-driven NGOs. Sell materials transparently or donate items directly to cause hubs.
              </p>
            </div>
            <div className="p-8 rounded-2xl bg-[#0c0c0c] border border-neutral-900 hover:border-neutral-800 transition-colors">
              <div className="w-12 h-12 rounded-xl bg-green-500/10 flex items-center justify-center mb-6">
                <Leaf className="w-6 h-6 text-green-500" />
              </div>
              <h3 className="text-xl font-bold mb-3">Impact Tracking</h3>
              <p className="text-neutral-400 text-sm leading-relaxed">
                Keep tabs on your exact environmental impact. Real-time updates show total carbon footprint offsets, tree count equivalence, water preserved, and energy saved on each cycle.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Real-time Activity Feed section with AnimatedList */}
      <section className="border-t border-neutral-900 bg-[#050505] py-20 px-6 z-10 flex flex-col items-center">
        <div className="max-w-3xl w-full text-center mb-12">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-green-500/10 border border-green-500/20 text-green-400 text-xs font-semibold mb-4">
            <Sparkles className="w-3.5 h-3.5" /> Live Activity Feed
          </div>
          <h2 className="text-3xl font-bold tracking-tight mb-4">
            Real-time Sustainable Impacts
          </h2>
          <p className="text-neutral-400 text-sm max-w-xl mx-auto">
            See how households, businesses, and NGOs are connecting to recycle waste materials and offset environmental footprints.
          </p>
        </div>

        <div className="w-full max-w-lg">
          <AnimatedList
            items={feedItems}
            onItemSelect={(item: any, index: number) => console.log('Selected item at index:', index)}
            showGradients={true}
            enableArrowNavigation={true}
            displayScrollbar={false}
          />
        </div>
      </section>
      
      {/* Footer */}
      <footer className="py-10 border-t border-neutral-950 text-center text-xs text-neutral-600 z-10 bg-[#050505]">
        <p className="font-semibold text-neutral-500">Recycle Today, For a Better Tomorrow.</p>
        <p className="mt-2 text-neutral-600">#Reduce #Reuse #Recycle #AIForGood #GreenLoop</p>
      </footer>
    </div>
  );
}
