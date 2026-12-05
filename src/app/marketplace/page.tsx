"use client";

import { useState } from "react";
import Sidebar from "@/components/ui/Sidebar";
import SpotlightCard from "@/components/ui/SpotlightCard";
import { Filter, Search, ShoppingCart, Info, CheckCircle2, MapPin, Truck } from "lucide-react";
import { useAppStore, MarketplaceItem } from "@/context/AppContext";
import { useRouter } from "next/navigation";

export default function MarketplacePage() {
  const { marketplaceItems, updateWallet, updateMarketplaceItemStatus, removeMarketplaceItem, addNotification, addMarketplaceItem } = useAppStore();
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<"Sell" | "Donate">("Sell");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [showFilters, setShowFilters] = useState(false);
  const [selectedItem, setSelectedItem] = useState<MarketplaceItem | null>(null);
  const [showAddModal, setShowAddModal] = useState(false);
  const [newItemParams, setNewItemParams] = useState({
    name: "",
    category: "Plastics",
    weight: "",
    location: "",
    price: "",
    type: "Sell" as "Sell" | "Donate"
  });

  const CATEGORIES = ["All", "Plastics", "Paper", "Metal", "E-Waste", "Glass", "Organic"];

  const CATEGORY_IMAGE_MAP: Record<string, string> = {
    Plastics: "/plastic_drums.png",
    Paper: "/cardboard_scraps.png",
    Metal: "/items/copper.jpg",
    "E-Waste": "/items/ewaste.jpg",
    Glass: "/items/glass.jpg",
    Organic: "/items/compost.jpg",
  };

  const filteredItems = marketplaceItems.filter(item => {
    if (item.type !== activeTab) return false;
    if (selectedCategory !== "All" && item.category !== selectedCategory) return false;
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      return (
        item.name.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.seller.toLowerCase().includes(q) ||
        item.location.toLowerCase().includes(q)
      );
    }
    return true;
  });

  const handleCreateListing = (e: React.FormEvent) => {
    e.preventDefault();
    let sellerName = "GreenLoop Member";
    try {
      const rawUser = localStorage.getItem("greenloop-user");
      if (rawUser) {
        const parsed = JSON.parse(rawUser);
        if (parsed?.name) sellerName = parsed.name;
      }
    } catch {}

    addMarketplaceItem({
      name: newItemParams.name,
      category: newItemParams.category,
      weight: newItemParams.weight + " kg",
      location: newItemParams.location,
      price: newItemParams.type === "Donate" ? "Free (Donation)" : `₹${newItemParams.price}`,
      image: CATEGORY_IMAGE_MAP[newItemParams.category] || "/plastic_drums.png",
      seller: sellerName,
      type: newItemParams.type,
      status: "Available"
    });
    addNotification("Listing Created", `Your ${newItemParams.type === 'Sell' ? 'sell listing' : 'donation'} for ${newItemParams.name} is now live.`);
    setShowAddModal(false);
    setNewItemParams({ name: "", category: "Plastics", weight: "", location: "", price: "", type: "Sell" });
  };

  const handleConfirmPurchase = () => {
    if (!selectedItem) return;
    
    // Add points for purchasing/collecting items
    updateWallet(50);
    
    // Mark item as unavailable
    updateMarketplaceItemStatus(selectedItem.id || selectedItem._id || "", "Unavailable");
    
    // Add Notification
    addNotification("Purchase Confirmed", `You have successfully purchased ${selectedItem.name}. Please schedule a pickup.`);
    
    const params = new URLSearchParams({
      material: selectedItem.category,
      address: selectedItem.location,
      itemId: selectedItem.id || selectedItem._id || ""
    });
    router.push(`/pickup?${params.toString()}`);
  };

  return (
    <div className="min-h-screen bg-[#050505] text-white flex flex-col md:flex-row font-sans relative">
      <Sidebar />

      <main className="flex-1 md:pl-64 md:pt-16 p-6 space-y-6 max-w-7xl w-full mx-auto z-10 relative">
        
        {/* Header */}
        <div className="pb-4 border-b border-neutral-900 mt-4 md:mt-0 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-white flex items-center gap-2">
              <ShoppingCart className="w-6 h-6 text-green-500" />
              Resource Marketplace
            </h1>
            <p className="text-xs text-neutral-400 mt-1">
              Procure certified sustainable feedstocks or donate clean materials directly to local NGOs.
            </p>
          </div>

          <div className="flex bg-neutral-950 p-1 rounded-xl border border-neutral-850">
            <button 
              onClick={() => setActiveTab("Sell")}
              className={`px-6 py-2 rounded-lg text-xs font-bold transition-all ${activeTab === "Sell" ? "bg-green-600 text-white shadow-lg" : "text-neutral-400 hover:text-white"}`}
            >
              Buy Feedstock
            </button>
            <button 
              onClick={() => setActiveTab("Donate")}
              className={`px-6 py-2 rounded-lg text-xs font-bold transition-all ${activeTab === "Donate" ? "bg-blue-600 text-white shadow-lg" : "text-neutral-400 hover:text-white"}`}
            >
              NGO Donations
            </button>
          </div>

          <button 
            onClick={() => setShowAddModal(true)}
            className="bg-white hover:bg-neutral-200 text-black font-bold py-2.5 px-6 rounded-xl text-xs transition-colors flex items-center gap-2 shadow-lg w-full md:w-auto justify-center"
          >
            <span className="text-lg leading-none">+</span> Create Listing
          </button>
        </div>

        {/* Toolbar */}
        <div className="space-y-3">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="w-4 h-4 absolute left-4 top-1/2 -translate-y-1/2 text-neutral-500" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={`Search ${activeTab === "Sell" ? "materials, sellers, locations..." : "donations, NGOs, locations..."}`}
                className="w-full bg-[#0c0c0c] border border-neutral-900 rounded-xl pl-11 pr-4 py-3.5 text-xs text-white focus:outline-none focus:border-green-500"
              />
            </div>
            <button
              type="button"
              onClick={() => setShowFilters(!showFilters)}
              className={`border font-bold py-3.5 px-6 rounded-xl text-xs transition-colors flex items-center justify-center gap-2 sm:w-auto ${
                showFilters || selectedCategory !== "All"
                  ? "bg-green-600/15 border-green-500/40 text-green-400"
                  : "bg-[#0c0c0c] border-neutral-900 hover:bg-neutral-900 text-neutral-300"
              }`}
            >
              <Filter className="w-4 h-4" /> Filters {selectedCategory !== "All" ? `(${selectedCategory})` : ""}
            </button>
          </div>

          {showFilters && (
            <div className="flex flex-wrap gap-2 p-3 bg-[#0c0c0c] border border-neutral-900 rounded-xl">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                    selectedCategory === cat
                      ? "bg-green-600 text-white"
                      : "bg-neutral-950 text-neutral-400 hover:text-white border border-neutral-800"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Dynamic Items Grid */}
        {filteredItems.length === 0 ? (
          <div className="text-center py-20 bg-[#0c0c0c] rounded-2xl border border-neutral-900">
            <Info className="w-8 h-8 text-neutral-600 mx-auto mb-3" />
            <p className="text-neutral-400 text-sm">No items found in this section.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            {filteredItems.map(item => (
              <SpotlightCard key={item.id} spotlightColor="rgba(34, 197, 94, 0.1)" className="!p-0 bg-[#0c0c0c] border border-neutral-900 rounded-2xl overflow-hidden flex flex-col group">
                <div className="h-48 bg-neutral-900 relative overflow-hidden">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={item.image} alt={item.name} className={`w-full h-full object-cover transition-transform duration-500 group-hover:scale-110 ${item.status === "Unavailable" ? "grayscale opacity-40" : ""}`} />
                  <div className="absolute top-3 left-3 bg-black/60 backdrop-blur-md px-3 py-1 rounded-lg border border-white/10 flex items-center gap-1.5">
                    <span className={`w-2 h-2 rounded-full ${item.status === "Unavailable" ? "bg-red-500" : "bg-green-500 animate-pulse"}`}></span>
                    <span className="text-[10px] font-bold text-white uppercase tracking-wider">{item.category}</span>
                  </div>
                  
                  <button 
                    onClick={(e) => { e.stopPropagation(); removeMarketplaceItem(item.id || item._id || ""); }}
                    className="absolute top-3 right-3 bg-black/60 hover:bg-red-600 backdrop-blur-md p-2 rounded-lg border border-white/10 text-neutral-400 hover:text-white transition-colors z-20"
                    title="Remove item"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 6h18"></path><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"></path><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"></path></svg>
                  </button>

                  {item.status === "Unavailable" && (
                    <div className="absolute inset-0 flex items-center justify-center bg-black/40 backdrop-blur-[1px] z-10 pointer-events-none">
                       <span className="bg-[#050505] text-red-500 font-bold px-4 py-1.5 border border-red-500/50 rounded-lg transform -rotate-12 tracking-widest uppercase shadow-2xl">Unavailable</span>
                    </div>
                  )}
                </div>
                
                <div className="p-5 space-y-4 flex-1 flex flex-col">
                  <div>
                    <h3 className="text-sm font-bold text-white line-clamp-1">{item.name}</h3>
                    <p className="text-[11px] text-neutral-400 mt-1 line-clamp-1">Seller: {item.seller}</p>
                  </div>

                  <div className="grid grid-cols-2 gap-2 mt-auto">
                    <div className="bg-neutral-950 rounded-xl border border-neutral-900 p-2.5 text-center">
                      <p className="text-[9px] text-neutral-500 uppercase font-semibold">Weight</p>
                      <p className="text-xs font-bold text-white mt-0.5">{item.weight}</p>
                    </div>
                    <div className="bg-neutral-950 rounded-xl border border-neutral-900 p-2.5 text-center">
                      <p className="text-[9px] text-neutral-500 uppercase font-semibold">Location</p>
                      <p className="text-[10px] font-bold text-white mt-0.5 truncate px-1">{item.location}</p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-2">
                    <span className={`text-lg font-black ${item.type === "Donate" ? "text-blue-400" : "text-green-400"}`}>
                      {item.price}
                    </span>
                    
                    <button 
                      disabled={item.status === "Unavailable"}
                      onClick={() => setSelectedItem(item)}
                      className={`${item.status === "Unavailable" ? "bg-neutral-800 text-neutral-500 cursor-not-allowed" : item.type === "Donate" ? "bg-blue-600 hover:bg-blue-500 text-white" : "bg-white hover:bg-neutral-200 text-black"} font-bold py-2 px-5 rounded-xl text-xs transition-colors shadow-lg`}
                    >
                      {item.status === "Unavailable" ? "Unavailable" : item.type === "Donate" ? "Claim Donation" : "Purchase"}
                    </button>
                  </div>
                </div>
              </SpotlightCard>
            ))}
          </div>
        )}

      </main>

      {/* Purchase Modal */}
      {selectedItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
          <div className="bg-[#0c0c0c] border border-neutral-800 rounded-2xl w-full max-w-md overflow-hidden shadow-2xl animate-in fade-in zoom-in duration-200">
            <div className="h-32 relative">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={selectedItem.image} alt="Preview" className="w-full h-full object-cover opacity-50" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0c0c0c] to-transparent"></div>
              <div className="absolute bottom-4 left-5 right-5">
                <h2 className="text-xl font-bold text-white truncate">{selectedItem.name}</h2>
                <p className="text-xs text-neutral-400">{selectedItem.weight} • {selectedItem.price}</p>
              </div>
            </div>
            
            <div className="p-5 space-y-4">
              <div className="bg-neutral-950 border border-neutral-900 rounded-xl p-4 flex gap-3 items-start">
                <MapPin className="w-5 h-5 text-neutral-500 shrink-0 mt-0.5" />
                <div>
                  <p className="text-[10px] text-neutral-500 font-bold uppercase tracking-wider mb-1">Pickup Location</p>
                  <p className="text-sm text-white font-medium">{selectedItem.location}</p>
                  <p className="text-xs text-neutral-400 mt-1">Seller: {selectedItem.seller}</p>
                </div>
              </div>

              <div className="bg-green-500/10 border border-green-500/20 rounded-xl p-4 flex gap-3 items-center">
                <Truck className="w-5 h-5 text-green-500 shrink-0" />
                <p className="text-xs text-green-100 leading-relaxed">
                  Logistics required. Click confirm to securely schedule a certified eco-pickup from this location.
                </p>
              </div>

              <div className="flex gap-3 pt-2">
                <button 
                  onClick={() => setSelectedItem(null)}
                  className="flex-1 bg-neutral-900 hover:bg-neutral-800 text-white font-bold py-3 rounded-xl text-xs transition-colors"
                >
                  Cancel
                </button>
                <button 
                  onClick={handleConfirmPurchase}
                  className="flex-[2] bg-white hover:bg-neutral-200 text-black font-bold py-3 rounded-xl text-xs transition-colors flex justify-center items-center gap-2 shadow-lg"
                >
                  Confirm & Schedule
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Add New Listing Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
          <div className="bg-[#0c0c0c] border border-neutral-800 rounded-2xl w-full max-w-md p-6 shadow-2xl animate-in fade-in zoom-in duration-200">
            <h2 className="text-xl font-bold text-white mb-1">Create New Listing</h2>
            <p className="text-xs text-neutral-400 mb-6">List materials for sale or donate to local NGOs.</p>
            
            <form onSubmit={handleCreateListing} className="space-y-4">
              <div className="space-y-1">
                <label className="text-[10px] font-semibold text-neutral-400 uppercase tracking-wider">Listing Type</label>
                <select 
                  value={newItemParams.type}
                  onChange={(e) => setNewItemParams({...newItemParams, type: e.target.value as "Sell" | "Donate"})}
                  className="w-full bg-neutral-950 border border-neutral-900 rounded-xl p-3 text-white text-xs focus:outline-none focus:border-green-500"
                >
                  <option value="Sell">Sell for Cash</option>
                  <option value="Donate">Donate to NGO</option>
                </select>
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-semibold text-neutral-400 uppercase tracking-wider">Material Title</label>
                <input 
                  type="text" required
                  placeholder="e.g. Sorted Cardboard Scraps"
                  value={newItemParams.name}
                  onChange={(e) => setNewItemParams({...newItemParams, name: e.target.value})}
                  className="w-full bg-neutral-950 border border-neutral-900 rounded-xl p-3 text-white text-xs focus:outline-none focus:border-green-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-[10px] font-semibold text-neutral-400 uppercase tracking-wider">Category</label>
                  <select 
                    value={newItemParams.category}
                    onChange={(e) => setNewItemParams({...newItemParams, category: e.target.value})}
                    className="w-full bg-neutral-950 border border-neutral-900 rounded-xl p-3 text-white text-xs focus:outline-none focus:border-green-500"
                  >
                    <option value="Plastics">Plastics</option>
                    <option value="Paper">Paper</option>
                    <option value="Metal">Metal</option>
                    <option value="E-Waste">E-Waste</option>
                    <option value="Glass">Glass</option>
                    <option value="Organic">Organic</option>
                  </select>
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-semibold text-neutral-400 uppercase tracking-wider">Weight (kg)</label>
                  <input 
                    type="number" required min="1"
                    placeholder="100"
                    value={newItemParams.weight}
                    onChange={(e) => setNewItemParams({...newItemParams, weight: e.target.value})}
                    className="w-full bg-neutral-950 border border-neutral-900 rounded-xl p-3 text-white text-xs focus:outline-none focus:border-green-500"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-semibold text-neutral-400 uppercase tracking-wider">Pickup Location</label>
                <input 
                  type="text" required
                  placeholder="Street, District"
                  value={newItemParams.location}
                  onChange={(e) => setNewItemParams({...newItemParams, location: e.target.value})}
                  className="w-full bg-neutral-950 border border-neutral-900 rounded-xl p-3 text-white text-xs focus:outline-none focus:border-green-500"
                />
              </div>

              {newItemParams.type === "Sell" && (
                <div className="space-y-1">
                  <label className="text-[10px] font-semibold text-neutral-400 uppercase tracking-wider">Price (₹)</label>
                  <input 
                    type="number" required min="0"
                    placeholder="1500"
                    value={newItemParams.price}
                    onChange={(e) => setNewItemParams({...newItemParams, price: e.target.value})}
                    className="w-full bg-neutral-950 border border-neutral-900 rounded-xl p-3 text-white text-xs focus:outline-none focus:border-green-500"
                  />
                </div>
              )}

              <div className="flex gap-3 pt-4">
                <button 
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="flex-1 bg-neutral-900 hover:bg-neutral-800 text-white font-bold py-3 rounded-xl text-xs transition-colors"
                >
                  Cancel
                </button>
                <button 
                  type="submit"
                  className="flex-[2] bg-green-600 hover:bg-green-500 text-white font-bold py-3 rounded-xl text-xs transition-colors shadow-lg"
                >
                  Post Listing
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
