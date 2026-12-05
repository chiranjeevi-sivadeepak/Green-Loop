"use client";
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from "react";
import Sidebar from "@/components/ui/Sidebar";
import SpotlightCard from "@/components/ui/SpotlightCard";
import { Filter, Search, ShoppingCart, Info, MapPin, Truck } from "lucide-react";
import { useAppStore } from "@/context/AppContext";
import { useRouter } from "next/navigation";
export default function MarketplacePage() {
    const { marketplaceItems, updateWallet, updateMarketplaceItemStatus, removeMarketplaceItem, addNotification, addMarketplaceItem } = useAppStore();
    const router = useRouter();
    const [activeTab, setActiveTab] = useState("Sell");
    const [searchQuery, setSearchQuery] = useState("");
    const [selectedCategory, setSelectedCategory] = useState("All");
    const [showFilters, setShowFilters] = useState(false);
    const [selectedItem, setSelectedItem] = useState(null);
    const [showAddModal, setShowAddModal] = useState(false);
    const [newItemParams, setNewItemParams] = useState({
        name: "",
        category: "Plastics",
        weight: "",
        location: "",
        price: "",
        type: "Sell"
    });
    const CATEGORIES = ["All", "Plastics", "Paper", "Metal", "E-Waste", "Glass", "Organic"];
    const CATEGORY_IMAGE_MAP = {
        Plastics: "/plastic_drums.png",
        Paper: "/cardboard_scraps.png",
        Metal: "/items/copper.jpg",
        "E-Waste": "/items/ewaste.jpg",
        Glass: "/items/glass.jpg",
        Organic: "/items/compost.jpg",
    };
    const filteredItems = marketplaceItems.filter(item => {
        if (item.type !== activeTab)
            return false;
        if (selectedCategory !== "All" && item.category !== selectedCategory)
            return false;
        if (searchQuery.trim()) {
            const q = searchQuery.toLowerCase();
            return (item.name.toLowerCase().includes(q) ||
                item.category.toLowerCase().includes(q) ||
                item.seller.toLowerCase().includes(q) ||
                item.location.toLowerCase().includes(q));
        }
        return true;
    });
    const handleCreateListing = (e) => {
        e.preventDefault();
        let sellerName = "GreenLoop Member";
        try {
            const rawUser = localStorage.getItem("greenloop-user");
            if (rawUser) {
                const parsed = JSON.parse(rawUser);
                if (parsed?.name)
                    sellerName = parsed.name;
            }
        }
        catch { }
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
        if (!selectedItem)
            return;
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
    return (_jsxs("div", { className: "min-h-screen bg-[#050505] text-white flex flex-col md:flex-row font-sans relative", children: [_jsx(Sidebar, {}), _jsxs("main", { className: "flex-1 md:pl-64 md:pt-16 p-6 space-y-6 max-w-7xl w-full mx-auto z-10 relative", children: [_jsxs("div", { className: "pb-4 border-b border-neutral-900 mt-4 md:mt-0 flex flex-col md:flex-row md:items-end justify-between gap-4", children: [_jsxs("div", { children: [_jsxs("h1", { className: "text-2xl font-bold tracking-tight text-white flex items-center gap-2", children: [_jsx(ShoppingCart, { className: "w-6 h-6 text-green-500" }), "Resource Marketplace"] }), _jsx("p", { className: "text-xs text-neutral-400 mt-1", children: "Procure certified sustainable feedstocks or donate clean materials directly to local NGOs." })] }), _jsxs("div", { className: "flex bg-neutral-950 p-1 rounded-xl border border-neutral-850", children: [_jsx("button", { onClick: () => setActiveTab("Sell"), className: `px-6 py-2 rounded-lg text-xs font-bold transition-all ${activeTab === "Sell" ? "bg-green-600 text-white shadow-lg" : "text-neutral-400 hover:text-white"}`, children: "Buy Feedstock" }), _jsx("button", { onClick: () => setActiveTab("Donate"), className: `px-6 py-2 rounded-lg text-xs font-bold transition-all ${activeTab === "Donate" ? "bg-blue-600 text-white shadow-lg" : "text-neutral-400 hover:text-white"}`, children: "NGO Donations" })] }), _jsxs("button", { onClick: () => setShowAddModal(true), className: "bg-white hover:bg-neutral-200 text-black font-bold py-2.5 px-6 rounded-xl text-xs transition-colors flex items-center gap-2 shadow-lg w-full md:w-auto justify-center", children: [_jsx("span", { className: "text-lg leading-none", children: "+" }), " Create Listing"] })] }), _jsxs("div", { className: "space-y-3", children: [_jsxs("div", { className: "flex flex-col sm:flex-row gap-4", children: [_jsxs("div", { className: "relative flex-1", children: [_jsx(Search, { className: "w-4 h-4 absolute left-4 top-1/2 -translate-y-1/2 text-neutral-500" }), _jsx("input", { type: "text", value: searchQuery, onChange: (e) => setSearchQuery(e.target.value), placeholder: `Search ${activeTab === "Sell" ? "materials, sellers, locations..." : "donations, NGOs, locations..."}`, className: "w-full bg-[#0c0c0c] border border-neutral-900 rounded-xl pl-11 pr-4 py-3.5 text-xs text-white focus:outline-none focus:border-green-500" })] }), _jsxs("button", { type: "button", onClick: () => setShowFilters(!showFilters), className: `border font-bold py-3.5 px-6 rounded-xl text-xs transition-colors flex items-center justify-center gap-2 sm:w-auto ${showFilters || selectedCategory !== "All"
                                            ? "bg-green-600/15 border-green-500/40 text-green-400"
                                            : "bg-[#0c0c0c] border-neutral-900 hover:bg-neutral-900 text-neutral-300"}`, children: [_jsx(Filter, { className: "w-4 h-4" }), " Filters ", selectedCategory !== "All" ? `(${selectedCategory})` : ""] })] }), showFilters && (_jsx("div", { className: "flex flex-wrap gap-2 p-3 bg-[#0c0c0c] border border-neutral-900 rounded-xl", children: CATEGORIES.map((cat) => (_jsx("button", { type: "button", onClick: () => setSelectedCategory(cat), className: `px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${selectedCategory === cat
                                        ? "bg-green-600 text-white"
                                        : "bg-neutral-950 text-neutral-400 hover:text-white border border-neutral-800"}`, children: cat }, cat))) }))] }), filteredItems.length === 0 ? (_jsxs("div", { className: "text-center py-20 bg-[#0c0c0c] rounded-2xl border border-neutral-900", children: [_jsx(Info, { className: "w-8 h-8 text-neutral-600 mx-auto mb-3" }), _jsx("p", { className: "text-neutral-400 text-sm", children: "No items found in this section." })] })) : (_jsx("div", { className: "grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6", children: filteredItems.map(item => (_jsxs(SpotlightCard, { spotlightColor: "rgba(34, 197, 94, 0.1)", className: "!p-0 bg-[#0c0c0c] border border-neutral-900 rounded-2xl overflow-hidden flex flex-col group", children: [_jsxs("div", { className: "h-48 bg-neutral-900 relative overflow-hidden", children: [_jsx("img", { src: item.image, alt: item.name, className: `w-full h-full object-cover transition-transform duration-500 group-hover:scale-110 ${item.status === "Unavailable" ? "grayscale opacity-40" : ""}` }), _jsxs("div", { className: "absolute top-3 left-3 bg-black/60 backdrop-blur-md px-3 py-1 rounded-lg border border-white/10 flex items-center gap-1.5", children: [_jsx("span", { className: `w-2 h-2 rounded-full ${item.status === "Unavailable" ? "bg-red-500" : "bg-green-500 animate-pulse"}` }), _jsx("span", { className: "text-[10px] font-bold text-white uppercase tracking-wider", children: item.category })] }), _jsx("button", { onClick: (e) => { e.stopPropagation(); removeMarketplaceItem(item.id || item._id || ""); }, className: "absolute top-3 right-3 bg-black/60 hover:bg-red-600 backdrop-blur-md p-2 rounded-lg border border-white/10 text-neutral-400 hover:text-white transition-colors z-20", title: "Remove item", children: _jsxs("svg", { xmlns: "http://www.w3.org/2000/svg", width: "14", height: "14", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", children: [_jsx("path", { d: "M3 6h18" }), _jsx("path", { d: "M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6" }), _jsx("path", { d: "M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2" })] }) }), item.status === "Unavailable" && (_jsx("div", { className: "absolute inset-0 flex items-center justify-center bg-black/40 backdrop-blur-[1px] z-10 pointer-events-none", children: _jsx("span", { className: "bg-[#050505] text-red-500 font-bold px-4 py-1.5 border border-red-500/50 rounded-lg transform -rotate-12 tracking-widest uppercase shadow-2xl", children: "Unavailable" }) }))] }), _jsxs("div", { className: "p-5 space-y-4 flex-1 flex flex-col", children: [_jsxs("div", { children: [_jsx("h3", { className: "text-sm font-bold text-white line-clamp-1", children: item.name }), _jsxs("p", { className: "text-[11px] text-neutral-400 mt-1 line-clamp-1", children: ["Seller: ", item.seller] })] }), _jsxs("div", { className: "grid grid-cols-2 gap-2 mt-auto", children: [_jsxs("div", { className: "bg-neutral-950 rounded-xl border border-neutral-900 p-2.5 text-center", children: [_jsx("p", { className: "text-[9px] text-neutral-500 uppercase font-semibold", children: "Weight" }), _jsx("p", { className: "text-xs font-bold text-white mt-0.5", children: item.weight })] }), _jsxs("div", { className: "bg-neutral-950 rounded-xl border border-neutral-900 p-2.5 text-center", children: [_jsx("p", { className: "text-[9px] text-neutral-500 uppercase font-semibold", children: "Location" }), _jsx("p", { className: "text-[10px] font-bold text-white mt-0.5 truncate px-1", children: item.location })] })] }), _jsxs("div", { className: "flex items-center justify-between pt-2", children: [_jsx("span", { className: `text-lg font-black ${item.type === "Donate" ? "text-blue-400" : "text-green-400"}`, children: item.price }), _jsx("button", { disabled: item.status === "Unavailable", onClick: () => setSelectedItem(item), className: `${item.status === "Unavailable" ? "bg-neutral-800 text-neutral-500 cursor-not-allowed" : item.type === "Donate" ? "bg-blue-600 hover:bg-blue-500 text-white" : "bg-white hover:bg-neutral-200 text-black"} font-bold py-2 px-5 rounded-xl text-xs transition-colors shadow-lg`, children: item.status === "Unavailable" ? "Unavailable" : item.type === "Donate" ? "Claim Donation" : "Purchase" })] })] })] }, item.id))) }))] }), selectedItem && (_jsx("div", { className: "fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4", children: _jsxs("div", { className: "bg-[#0c0c0c] border border-neutral-800 rounded-2xl w-full max-w-md overflow-hidden shadow-2xl animate-in fade-in zoom-in duration-200", children: [_jsxs("div", { className: "h-32 relative", children: [_jsx("img", { src: selectedItem.image, alt: "Preview", className: "w-full h-full object-cover opacity-50" }), _jsx("div", { className: "absolute inset-0 bg-gradient-to-t from-[#0c0c0c] to-transparent" }), _jsxs("div", { className: "absolute bottom-4 left-5 right-5", children: [_jsx("h2", { className: "text-xl font-bold text-white truncate", children: selectedItem.name }), _jsxs("p", { className: "text-xs text-neutral-400", children: [selectedItem.weight, " \u2022 ", selectedItem.price] })] })] }), _jsxs("div", { className: "p-5 space-y-4", children: [_jsxs("div", { className: "bg-neutral-950 border border-neutral-900 rounded-xl p-4 flex gap-3 items-start", children: [_jsx(MapPin, { className: "w-5 h-5 text-neutral-500 shrink-0 mt-0.5" }), _jsxs("div", { children: [_jsx("p", { className: "text-[10px] text-neutral-500 font-bold uppercase tracking-wider mb-1", children: "Pickup Location" }), _jsx("p", { className: "text-sm text-white font-medium", children: selectedItem.location }), _jsxs("p", { className: "text-xs text-neutral-400 mt-1", children: ["Seller: ", selectedItem.seller] })] })] }), _jsxs("div", { className: "bg-green-500/10 border border-green-500/20 rounded-xl p-4 flex gap-3 items-center", children: [_jsx(Truck, { className: "w-5 h-5 text-green-500 shrink-0" }), _jsx("p", { className: "text-xs text-green-100 leading-relaxed", children: "Logistics required. Click confirm to securely schedule a certified eco-pickup from this location." })] }), _jsxs("div", { className: "flex gap-3 pt-2", children: [_jsx("button", { onClick: () => setSelectedItem(null), className: "flex-1 bg-neutral-900 hover:bg-neutral-800 text-white font-bold py-3 rounded-xl text-xs transition-colors", children: "Cancel" }), _jsx("button", { onClick: handleConfirmPurchase, className: "flex-[2] bg-white hover:bg-neutral-200 text-black font-bold py-3 rounded-xl text-xs transition-colors flex justify-center items-center gap-2 shadow-lg", children: "Confirm & Schedule" })] })] })] }) })), showAddModal && (_jsx("div", { className: "fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4", children: _jsxs("div", { className: "bg-[#0c0c0c] border border-neutral-800 rounded-2xl w-full max-w-md p-6 shadow-2xl animate-in fade-in zoom-in duration-200", children: [_jsx("h2", { className: "text-xl font-bold text-white mb-1", children: "Create New Listing" }), _jsx("p", { className: "text-xs text-neutral-400 mb-6", children: "List materials for sale or donate to local NGOs." }), _jsxs("form", { onSubmit: handleCreateListing, className: "space-y-4", children: [_jsxs("div", { className: "space-y-1", children: [_jsx("label", { className: "text-[10px] font-semibold text-neutral-400 uppercase tracking-wider", children: "Listing Type" }), _jsxs("select", { value: newItemParams.type, onChange: (e) => setNewItemParams({ ...newItemParams, type: e.target.value }), className: "w-full bg-neutral-950 border border-neutral-900 rounded-xl p-3 text-white text-xs focus:outline-none focus:border-green-500", children: [_jsx("option", { value: "Sell", children: "Sell for Cash" }), _jsx("option", { value: "Donate", children: "Donate to NGO" })] })] }), _jsxs("div", { className: "space-y-1", children: [_jsx("label", { className: "text-[10px] font-semibold text-neutral-400 uppercase tracking-wider", children: "Material Title" }), _jsx("input", { type: "text", required: true, placeholder: "e.g. Sorted Cardboard Scraps", value: newItemParams.name, onChange: (e) => setNewItemParams({ ...newItemParams, name: e.target.value }), className: "w-full bg-neutral-950 border border-neutral-900 rounded-xl p-3 text-white text-xs focus:outline-none focus:border-green-500" })] }), _jsxs("div", { className: "grid grid-cols-2 gap-4", children: [_jsxs("div", { className: "space-y-1", children: [_jsx("label", { className: "text-[10px] font-semibold text-neutral-400 uppercase tracking-wider", children: "Category" }), _jsxs("select", { value: newItemParams.category, onChange: (e) => setNewItemParams({ ...newItemParams, category: e.target.value }), className: "w-full bg-neutral-950 border border-neutral-900 rounded-xl p-3 text-white text-xs focus:outline-none focus:border-green-500", children: [_jsx("option", { value: "Plastics", children: "Plastics" }), _jsx("option", { value: "Paper", children: "Paper" }), _jsx("option", { value: "Metal", children: "Metal" }), _jsx("option", { value: "E-Waste", children: "E-Waste" }), _jsx("option", { value: "Glass", children: "Glass" }), _jsx("option", { value: "Organic", children: "Organic" })] })] }), _jsxs("div", { className: "space-y-1", children: [_jsx("label", { className: "text-[10px] font-semibold text-neutral-400 uppercase tracking-wider", children: "Weight (kg)" }), _jsx("input", { type: "number", required: true, min: "1", placeholder: "100", value: newItemParams.weight, onChange: (e) => setNewItemParams({ ...newItemParams, weight: e.target.value }), className: "w-full bg-neutral-950 border border-neutral-900 rounded-xl p-3 text-white text-xs focus:outline-none focus:border-green-500" })] })] }), _jsxs("div", { className: "space-y-1", children: [_jsx("label", { className: "text-[10px] font-semibold text-neutral-400 uppercase tracking-wider", children: "Pickup Location" }), _jsx("input", { type: "text", required: true, placeholder: "Street, District", value: newItemParams.location, onChange: (e) => setNewItemParams({ ...newItemParams, location: e.target.value }), className: "w-full bg-neutral-950 border border-neutral-900 rounded-xl p-3 text-white text-xs focus:outline-none focus:border-green-500" })] }), newItemParams.type === "Sell" && (_jsxs("div", { className: "space-y-1", children: [_jsx("label", { className: "text-[10px] font-semibold text-neutral-400 uppercase tracking-wider", children: "Price (\u20B9)" }), _jsx("input", { type: "number", required: true, min: "0", placeholder: "1500", value: newItemParams.price, onChange: (e) => setNewItemParams({ ...newItemParams, price: e.target.value }), className: "w-full bg-neutral-950 border border-neutral-900 rounded-xl p-3 text-white text-xs focus:outline-none focus:border-green-500" })] })), _jsxs("div", { className: "flex gap-3 pt-4", children: [_jsx("button", { type: "button", onClick: () => setShowAddModal(false), className: "flex-1 bg-neutral-900 hover:bg-neutral-800 text-white font-bold py-3 rounded-xl text-xs transition-colors", children: "Cancel" }), _jsx("button", { type: "submit", className: "flex-[2] bg-green-600 hover:bg-green-500 text-white font-bold py-3 rounded-xl text-xs transition-colors shadow-lg", children: "Post Listing" })] })] })] }) }))] }));
}
