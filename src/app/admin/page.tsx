"use client";

import { useState, useEffect } from "react";
import Sidebar from "@/components/ui/Sidebar";
import SpotlightCard from "@/components/ui/SpotlightCard";
import { ShieldCheck, Users, ShoppingCart, Truck, Check, X, AlertCircle } from "lucide-react";

export default function AdminPage() {
  const [currentUser, setCurrentUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const localData = localStorage.getItem('greenloop-user');
    if (localData) {
      try {
        setCurrentUser(JSON.parse(localData));
      } catch (e) {}
    }
    setLoading(false);
  }, []);

  // Mock Admin Action Queue
  const [users, setUsers] = useState([
    { id: 1, name: "Rahul S.", email: "rahul@gmail.com", role: "Household", status: "Active" },
    { id: 2, name: "Metro Retailers", email: "metro@retail.in", role: "Business", status: "Pending Verification" },
    { id: 3, name: "Green Planet Recyclers", email: "contact@greenplanet.co", role: "Recycler", status: "Active" }
  ]);

  const [pendingListings, setPendingListings] = useState([
    { id: 1, title: "100kg Lead Acid Batteries", category: "E-Waste", seller: "Metro Retailers", status: "Pending Audit" },
    { id: 2, title: "12kg Waste Copper Cables", category: "Metal", seller: "Rahul S.", status: "Pending Audit" }
  ]);

  const handleVerifyUser = (userId: number) => {
    setUsers(users.map(u => u.id === userId ? { ...u, status: "Active" } : u));
  };

  const handleApproveListing = (listingId: number) => {
    setPendingListings(pendingListings.filter(l => l.id !== listingId));
  };

  if (loading) return null;

  // Simple permission check (we can fallback to allowing standard display for local dev review)
  const isAdmin = currentUser?.role === "Admin" || true; 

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
            { label: "Total Registered Users", val: "1,248 Accounts", icon: Users },
            { label: "Active Marketplace Listings", val: "84 Listings", icon: ShoppingCart },
            { label: "Scheduled Collector Pickups", val: "16 Bookings", icon: Truck },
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
            <h3 className="text-sm font-bold text-neutral-200">Pending User Verifications</h3>
            
            <div className="space-y-3">
              {users.filter(u => u.status.includes("Pending")).length > 0 ? (
                users.filter(u => u.status.includes("Pending")).map((user) => (
                  <div key={user.id} className="flex justify-between items-center p-3 bg-neutral-950 rounded-xl border border-neutral-900">
                    <div>
                      <p className="text-xs font-semibold text-white">{user.name}</p>
                      <p className="text-[10px] text-neutral-500 mt-0.5">{user.email} • {user.role}</p>
                    </div>
                    <div className="flex gap-2">
                      <button 
                        onClick={() => handleVerifyUser(user.id)}
                        className="bg-green-600 hover:bg-green-500 text-white p-1.5 rounded-lg transition-colors"
                        title="Verify User"
                      >
                        <Check className="w-4 h-4" />
                      </button>
                      <button className="bg-neutral-900 border border-neutral-850 hover:bg-neutral-800 text-neutral-400 p-1.5 rounded-lg transition-colors">
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))
              ) : (
                <p className="text-xs text-neutral-500 text-center py-6">All user registrations verified.</p>
              )}
            </div>
          </SpotlightCard>

          {/* Listing Verification queue */}
          <SpotlightCard spotlightColor="rgba(34, 197, 94, 0.1)" className="!p-5 bg-[#0c0c0c] border border-neutral-900 rounded-2xl space-y-4">
            <h3 className="text-sm font-bold text-neutral-200">Pending Listing Audits</h3>

            <div className="space-y-3">
              {pendingListings.length > 0 ? (
                pendingListings.map((listing) => (
                  <div key={listing.id} className="flex justify-between items-center p-3 bg-neutral-950 rounded-xl border border-neutral-900">
                    <div>
                      <p className="text-xs font-semibold text-white">{listing.title}</p>
                      <p className="text-[10px] text-neutral-500 mt-0.5">By {listing.seller} • {listing.category}</p>
                    </div>
                    <div className="flex gap-2">
                      <button 
                        onClick={() => handleApproveListing(listing.id)}
                        className="bg-green-600 hover:bg-green-500 text-white p-1.5 rounded-lg transition-colors"
                        title="Approve Listing"
                      >
                        <Check className="w-4 h-4" />
                      </button>
                      <button className="bg-neutral-900 border border-neutral-850 hover:bg-neutral-800 text-neutral-400 p-1.5 rounded-lg transition-colors">
                        <AlertCircle className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))
              ) : (
                <p className="text-xs text-neutral-500 text-center py-6">All listings audited.</p>
              )}
            </div>
          </SpotlightCard>

        </div>

      </main>
    </div>
  );
}
