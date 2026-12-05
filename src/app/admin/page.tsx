"use client";

import { useState, useEffect } from "react";
import Sidebar from "@/components/ui/Sidebar";
import SpotlightCard from "@/components/ui/SpotlightCard";
import { ShieldCheck, Users, ShoppingCart, Truck, Check, X, AlertCircle } from "lucide-react";

type AdminUser = {
  _id: string;
  name: string;
  email: string;
  role: string;
  status?: "Active" | "Pending Verification";
};

type AdminListing = {
  _id: string;
  name: string;
  category: string;
  seller: string;
  status?: "Available" | "Unavailable";
};

export default function AdminPage() {
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({ totalUsers: 0, totalListings: 0, totalPickups: 0 });
  const [users, setUsers] = useState<AdminUser[]>([]);
  const [listings, setListings] = useState<AdminListing[]>([]);

  const fetchAdminData = async () => {
    try {
      const res = await fetch("/api/admin");
      const data = await res.json();
      if (data.success) {
        setStats(data.stats);
        setUsers(data.users || []);
        setListings(data.listings || []);
      }
    } catch (err) {
      console.error("Failed to load admin data:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAdminData();
  }, []);

  const handleVerifyUser = async (userId: string, status: "Active" | "Pending Verification") => {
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

  const handleToggleListing = async (listingId: string, nextStatus: "Available" | "Unavailable") => {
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

  if (loading) return null;

  return (
    <div className="min-h-screen bg-[#050505] text-white flex flex-col md:flex-row font-sans">
      <Sidebar />
      
      {/* Background Gradients */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[20%] right-[10%] w-[500px] h-[500px] bg-green-500/5 rounded-full blur-[140px]"></div>
        <div className="absolute bottom-[20%] left-[20%] w-[450px] h-[450px] bg-emerald-600/5 rounded-full blur-[130px]"></div>
      </div>

      <main className="flex-1 md:pl-64 md:pt-16 p-6 space-y-6 max-w-7xl w-full z-10 relative">
        
        {/* Page title */}
        <div className="pb-4 border-b border-neutral-900 mt-4 md:mt-0">
          <h1 className="text-2xl font-bold tracking-tight text-white flex items-center gap-2">
            <ShieldCheck className="w-6 h-6 text-green-500" />
            Admin Panel
          </h1>
          <p className="text-xs text-neutral-400 mt-1">Platform management, audit listings, verify recycling partners and users.</p>
        </div>

        {/* Dashboard overview counters */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            { label: "Total Registered Users", val: `${stats.totalUsers} Accounts`, icon: Users },
            { label: "Active Marketplace Listings", val: `${stats.totalListings} Listings`, icon: ShoppingCart },
            { label: "Scheduled Collector Pickups", val: `${stats.totalPickups} Bookings`, icon: Truck },
          ].map((item, i) => {
            const Icon = item.icon;
            return (
              <div key={i} className="bg-[#0c0c0c] border border-neutral-900 rounded-2xl p-5 flex items-center justify-between shadow-lg">
                <div>
                  <p className="text-xs text-neutral-500 font-semibold">{item.label}</p>
                  <h3 className="text-lg font-bold text-white mt-2">{item.val}</h3>
                </div>
                <div className="w-10 h-10 rounded-xl bg-neutral-950 flex items-center justify-center border border-neutral-900">
                  <Icon className="w-5 h-5 text-green-500" />
                </div>
              </div>
            );
          })}
        </div>

        {/* Dynamic Actionable Audit Queues */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          
          {/* User Verification queue */}
          <SpotlightCard spotlightColor="rgba(34, 197, 94, 0.12)" className="!p-5 bg-[#0c0c0c] border border-neutral-900 rounded-2xl space-y-4">
            <h3 className="text-sm font-bold text-neutral-200">Registered Users & Verification</h3>
            
            <div className="space-y-3 max-h-80 overflow-y-auto">
              {users.length > 0 ? (
                users.map((user) => (
                  <div key={user._id} className="flex justify-between items-center p-3 bg-neutral-950 rounded-xl border border-neutral-900">
                    <div>
                      <p className="text-xs font-semibold text-white">{user.name}</p>
                      <p className="text-[10px] text-neutral-500 mt-0.5">{user.email} • {user.role} • {user.status || "Active"}</p>
                    </div>
                    <div className="flex gap-2">
                      <button 
                        onClick={() => handleVerifyUser(user._id, "Active")}
                        className="bg-green-600 hover:bg-green-500 text-white p-1.5 rounded-lg transition-colors"
                        title="Mark Active"
                      >
                        <Check className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleVerifyUser(user._id, "Pending Verification")}
                        className="bg-neutral-900 border border-neutral-850 hover:bg-neutral-800 text-neutral-400 p-1.5 rounded-lg transition-colors"
                        title="Flag Pending"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))
              ) : (
                <p className="text-xs text-neutral-500 text-center py-6">No registered users yet.</p>
              )}
            </div>
          </SpotlightCard>

          {/* Listing Verification queue */}
          <SpotlightCard spotlightColor="rgba(34, 197, 94, 0.1)" className="!p-5 bg-[#0c0c0c] border border-neutral-900 rounded-2xl space-y-4">
            <h3 className="text-sm font-bold text-neutral-200">Marketplace Listing Audits</h3>

            <div className="space-y-3 max-h-80 overflow-y-auto">
              {listings.length > 0 ? (
                listings.map((listing) => (
                  <div key={listing._id} className="flex justify-between items-center p-3 bg-neutral-950 rounded-xl border border-neutral-900">
                    <div>
                      <p className="text-xs font-semibold text-white">{listing.name}</p>
                      <p className="text-[10px] text-neutral-500 mt-0.5">By {listing.seller} • {listing.category} • {listing.status || "Available"}</p>
                    </div>
                    <div className="flex gap-2">
                      <button 
                        onClick={() => handleToggleListing(listing._id, "Available")}
                        className="bg-green-600 hover:bg-green-500 text-white p-1.5 rounded-lg transition-colors"
                        title="Approve / Mark Available"
                      >
                        <Check className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleToggleListing(listing._id, "Unavailable")}
                        className="bg-neutral-900 border border-neutral-850 hover:bg-neutral-800 text-neutral-400 p-1.5 rounded-lg transition-colors"
                        title="Mark Unavailable"
                      >
                        <AlertCircle className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))
              ) : (
                <p className="text-xs text-neutral-500 text-center py-6">No marketplace listings found.</p>
              )}
            </div>
          </SpotlightCard>

        </div>

      </main>
    </div>
  );
}
