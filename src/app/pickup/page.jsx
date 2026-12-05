"use client";
import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { useState, useEffect } from "react";
import Sidebar from "@/components/ui/Sidebar";
import SpotlightCard from "@/components/ui/SpotlightCard";
import { Calendar, Truck, Clock, CheckCircle, Navigation } from "lucide-react";
import { useAppStore } from "@/context/AppContext";
import dynamic from "next/dynamic";
const Map = dynamic(() => import("@/components/ui/Map"), { ssr: false, loading: () => _jsx("div", { className: "h-full w-full bg-neutral-900 animate-pulse flex items-center justify-center text-xs text-neutral-500", children: "Loading Map..." }) });
export default function PickupPage() {
    const { pickups, addPickup, removePickup, updateWallet, addNotification } = useAppStore();
    const [scheduled, setScheduled] = useState(false);
    const [wasteType, setWasteType] = useState("Plastic Feedstock (PET/HDPE)");
    const [pickupDate, setPickupDate] = useState("");
    const [pickupTime, setPickupTime] = useState("09:00 - 12:00");
    const [address, setAddress] = useState("");
    const [routeData, setRouteData] = useState(null);
    const [loadingRoute, setLoadingRoute] = useState(false);
    const [userLocation, setUserLocation] = useState(null);
    const [hubLocation, setHubLocation] = useState([16.3067, 80.4365]); // Guntur Central as default hub
    const AGENCIES = [
        [16.3067, 80.4365], // Guntur Central
        [16.3005, 80.4427], // Arundelpet Agency
        [16.3073, 80.4410], // Brodipet Agency
        [16.3150, 80.4480], // Vidya Nagar Agency
        [16.3180, 80.4680], // Autonagar Agency
    ];
    const [routeGeoJSON, setRouteGeoJSON] = useState(null);
    const [locating, setLocating] = useState(false);
    const apiKey = process.env.NEXT_PUBLIC_GEOAPIFY_API_KEY;
    const [marketplaceItemId, setMarketplaceItemId] = useState(null);
    useEffect(() => {
        const params = new URLSearchParams(window.location.search);
        const mat = params.get("material");
        const add = params.get("address");
        const id = params.get("itemId");
        if (id) {
            setMarketplaceItemId(id);
        }
        if (mat) {
            if (mat === "Plastics")
                setWasteType("Plastic Feedstock (PET/HDPE)");
            else if (mat === "Paper")
                setWasteType("Paper & Cardboard");
            else if (mat === "Metal")
                setWasteType("Metals scrap");
            else if (mat === "E-Waste")
                setWasteType("E-Waste");
            else if (mat === "Organic")
                setWasteType("Organic Compostable");
            else
                setWasteType(mat);
        }
        if (add) {
            setAddress(add);
        }
    }, []);
    const detectLocation = () => {
        if (!apiKey) {
            alert("Map service is not configured");
            return;
        }
        if (!navigator.geolocation) {
            alert("Geolocation is not supported by your browser");
            return;
        }
        setLocating(true);
        navigator.geolocation.getCurrentPosition(async (position) => {
            const lat = position.coords.latitude;
            const lon = position.coords.longitude;
            setUserLocation([lat, lon]);
            try {
                const res = await fetch(`https://api.geoapify.com/v1/geocode/reverse?lat=${lat}&lon=${lon}&apiKey=${apiKey}`);
                const data = await res.json();
                if (data.features && data.features.length > 0) {
                    setAddress(data.features[0].properties.formatted);
                }
            }
            catch (err) {
                console.error("Reverse geocoding failed", err);
            }
            finally {
                setLocating(false);
            }
        }, () => {
            alert("Unable to retrieve your location");
            setLocating(false);
        });
    };
    useEffect(() => {
        if (!address || address.trim().length < 5)
            return;
        const timeoutId = setTimeout(() => {
            fetchRoute();
        }, 1500);
        return () => clearTimeout(timeoutId);
    }, [address]);
    const fetchRoute = async () => {
        if (!apiKey) {
            setRouteData({ distance: "Map service is not configured", time: "--" });
            return;
        }
        setLoadingRoute(true);
        try {
            let finalUserLat = userLocation?.[0];
            let finalUserLon = userLocation?.[1];
            // Geocode the address if userLocation is null or doesn't match
            if (!userLocation || address.trim() !== "") {
                const geoRes = await fetch(`https://api.geoapify.com/v1/geocode/search?text=${encodeURIComponent(address)}&apiKey=${apiKey}`);
                const geoData = await geoRes.json();
                if (geoData.features && geoData.features.length > 0) {
                    finalUserLon = geoData.features[0].geometry.coordinates[0];
                    finalUserLat = geoData.features[0].geometry.coordinates[1];
                    setUserLocation([finalUserLat, finalUserLon]);
                }
            }
            if (finalUserLat && finalUserLon) {
                // Multi-agency calculation: Find closest agency
                let closest = AGENCIES[0];
                let minD = Infinity;
                for (const a of AGENCIES) {
                    const d = Math.sqrt(Math.pow(finalUserLat - a[0], 2) + Math.pow(finalUserLon - a[1], 2));
                    if (d < minD) {
                        minD = d;
                        closest = a;
                    }
                }
                setHubLocation(closest);
                // Routing API call
                const routeRes = await fetch(`https://api.geoapify.com/v1/routing?waypoints=${closest[0]},${closest[1]}|${finalUserLat},${finalUserLon}&mode=drive&apiKey=${apiKey}`);
                const routeJSON = await routeRes.json();
                if (routeJSON.features && routeJSON.features.length > 0) {
                    const properties = routeJSON.features[0].properties;
                    setRouteGeoJSON(routeJSON.features[0].geometry);
                    const distKm = (properties.distance / 1000).toFixed(1);
                    const timeMins = Math.round(properties.time / 60);
                    let timeStr = `${timeMins} mins`;
                    if (timeMins > 60) {
                        timeStr = `${Math.floor(timeMins / 60)}h ${timeMins % 60}m`;
                    }
                    setRouteData({ distance: `${distKm} km`, time: timeStr });
                }
                else {
                    setRouteData({ distance: "Route not found", time: "--" });
                }
            }
        }
        catch (e) {
            console.error(e);
            setRouteData({ distance: "Error calculating", time: "Error" });
        }
        finally {
            setLoadingRoute(false);
        }
    };
    const handleSchedule = async (e) => {
        e.preventDefault();
        if (!pickupDate || !address)
            return;
        // Save to global state context
        addPickup({
            category: wasteType,
            date: pickupDate,
            time: pickupTime,
            address: address,
            ...(marketplaceItemId ? { marketplaceItemId } : {})
        });
        updateWallet(-25);
        setScheduled(true);
        addNotification("Pickup Scheduled", `Logistics arranged for ${wasteType} on ${pickupDate}.`);
        await fetchRoute();
    };
    return (_jsxs("div", { className: "min-h-screen bg-[#050505] text-white flex flex-col md:flex-row font-sans relative", children: [_jsx(Sidebar, {}), _jsxs("div", { className: "absolute inset-0 z-0 overflow-hidden pointer-events-none", children: [_jsx("div", { className: "absolute top-[20%] right-[10%] w-[500px] h-[500px] bg-green-500/5 rounded-full blur-[140px]" }), _jsx("div", { className: "absolute bottom-[20%] left-[20%] w-[450px] h-[450px] bg-emerald-600/5 rounded-full blur-[130px]" })] }), _jsxs("main", { className: "flex-1 md:pl-64 md:pt-16 p-6 space-y-6 max-w-7xl w-full mx-auto z-10 relative", children: [_jsxs("div", { className: "pb-4 border-b border-neutral-900 mt-4 md:mt-0", children: [_jsxs("h1", { className: "text-2xl font-bold tracking-tight text-white flex items-center gap-2", children: [_jsx(Truck, { className: "w-6 h-6 text-green-500" }), "Pickup Management"] }), _jsx("p", { className: "text-xs text-neutral-400 mt-1", children: "Book certified collector pickup units, arrange logistics schedule, and monitor transport carbon tracking." })] }), _jsxs("div", { className: "grid grid-cols-1 lg:grid-cols-3 gap-6 items-start", children: [_jsx("div", { className: "lg:col-span-2", children: !scheduled ? (_jsx(SpotlightCard, { spotlightColor: "rgba(34, 197, 94, 0.15)", className: "!p-6 bg-[#0c0c0c] border border-neutral-900 rounded-2xl", children: _jsxs("form", { onSubmit: handleSchedule, className: "space-y-4", children: [_jsxs("div", { className: "space-y-1", children: [_jsx("label", { className: "text-[10px] font-semibold text-neutral-400 uppercase tracking-wider", children: "Select Material Category" }), _jsxs("select", { value: wasteType, onChange: (e) => setWasteType(e.target.value), className: "w-full bg-neutral-950 border border-neutral-900 rounded-xl p-3 text-white text-xs focus:outline-none focus:border-green-500", children: [_jsx("option", { value: "Plastic Feedstock (PET/HDPE)", children: "Plastic Feedstock (PET/HDPE)" }), _jsx("option", { value: "Paper & Cardboard", children: "Paper & Cardboard (Sorted sheets)" }), _jsx("option", { value: "Metals scrap", children: "Metals scrap (Aluminum cans/copper wire)" }), _jsx("option", { value: "E-Waste", children: "E-Waste (batteries, hardware parts)" }), _jsx("option", { value: "Organic Compostable", children: "Organic Compostable materials" })] })] }), _jsxs("div", { className: "grid grid-cols-2 gap-4", children: [_jsxs("div", { className: "space-y-1", children: [_jsx("label", { className: "text-[10px] font-semibold text-neutral-400 uppercase tracking-wider", children: "Appointment Date" }), _jsx("input", { type: "date", required: true, value: pickupDate, onChange: (e) => setPickupDate(e.target.value), className: "w-full bg-neutral-950 border border-neutral-900 rounded-xl p-3 text-white text-xs focus:outline-none focus:border-green-500" })] }), _jsxs("div", { className: "space-y-1", children: [_jsx("label", { className: "text-[10px] font-semibold text-neutral-400 uppercase tracking-wider", children: "Time Slot" }), _jsxs("select", { value: pickupTime, onChange: (e) => setPickupTime(e.target.value), className: "w-full bg-neutral-950 border border-neutral-900 rounded-xl p-3 text-white text-xs focus:outline-none focus:border-green-500", children: [_jsx("option", { value: "09:00 - 12:00", children: "Morning (9am - 12pm)" }), _jsx("option", { value: "12:00 - 15:00", children: "Noon (12pm - 3pm)" }), _jsx("option", { value: "15:00 - 18:00", children: "Evening (3pm - 6pm)" })] })] })] }), _jsxs("div", { className: "space-y-1 relative", children: [_jsxs("div", { className: "flex justify-between items-center mb-1", children: [_jsx("label", { className: "text-[10px] font-semibold text-neutral-400 uppercase tracking-wider", children: "Pickup Address" }), _jsxs("button", { type: "button", onClick: detectLocation, className: "text-[9px] text-green-500 hover:text-green-400 flex items-center gap-1 font-bold uppercase tracking-wide", disabled: locating, children: [_jsx(Navigation, { className: "w-3 h-3" }), locating ? "Locating..." : "Use My Location"] })] }), _jsx("textarea", { required: true, rows: 3, value: address, onChange: (e) => setAddress(e.target.value), placeholder: "Street name, landmark, City, Pincode", className: "w-full bg-neutral-950 border border-neutral-900 rounded-xl p-3 text-white text-xs focus:outline-none focus:border-green-500 resize-none" })] }), routeData && !scheduled && (_jsxs("div", { className: "bg-green-950/30 border border-green-900/50 p-3 rounded-xl text-xs space-y-2 text-green-400 mt-2", children: [_jsxs("p", { className: "flex justify-between", children: [_jsx("span", { children: "Route Distance:" }), " ", _jsx("span", { className: "font-semibold", children: routeData.distance })] }), _jsxs("p", { className: "flex justify-between", children: [_jsx("span", { children: "Est. Travel Time:" }), " ", _jsx("span", { className: "font-semibold", children: routeData.time })] })] })), _jsxs("div", { className: "bg-neutral-950 border border-neutral-900 p-4 rounded-xl flex items-center justify-between text-xs mt-2", children: [_jsx("span", { className: "text-neutral-400", children: "Logistics & Handling Fee:" }), _jsx("span", { className: "font-bold text-red-400", children: "-25 Green Coins" })] }), _jsx("button", { type: "submit", className: "w-full bg-green-600 hover:bg-green-500 text-white font-bold py-3.5 rounded-xl text-xs transition-colors shadow-lg mt-2", children: "Confirm Appointment" })] }) })) : (_jsxs("div", { className: "bg-[#0c0c0c] border border-neutral-900 rounded-2xl p-6 text-center space-y-4 shadow-lg", children: [_jsx("div", { className: "w-14 h-14 bg-green-500/10 border border-green-500/20 rounded-full flex items-center justify-center mx-auto", children: _jsx(CheckCircle, { className: "w-8 h-8 text-green-500" }) }), _jsxs("div", { children: [_jsx("h3", { className: "text-base font-bold text-white", children: "Collector Appointment Confirmed!" }), _jsx("p", { className: "text-xs text-neutral-400 mt-1", children: "Collector assigned: **EcoScrap Logistics Hub**" })] }), _jsxs("div", { className: "bg-neutral-950 rounded-xl border border-neutral-900 p-4 text-xs space-y-2.5 text-left max-w-sm mx-auto", children: [_jsxs("p", { className: "flex justify-between", children: [_jsx("span", { className: "text-neutral-500", children: "Category:" }), " ", _jsx("span", { className: "font-semibold text-white", children: wasteType })] }), _jsxs("p", { className: "flex justify-between", children: [_jsx("span", { className: "text-neutral-500", children: "Date:" }), " ", _jsx("span", { className: "font-semibold text-white", children: pickupDate })] }), _jsxs("p", { className: "flex justify-between", children: [_jsx("span", { className: "text-neutral-500", children: "Time Slot:" }), " ", _jsx("span", { className: "font-semibold text-white", children: pickupTime })] }), _jsxs("p", { className: "flex justify-between", children: [_jsx("span", { className: "text-neutral-500", children: "Address:" }), " ", _jsx("span", { className: "font-semibold text-white text-right max-w-[150px] truncate", children: address })] }), _jsx("div", { className: "border-t border-neutral-900 pt-2.5 mt-2.5", children: loadingRoute ? (_jsx("p", { className: "text-center text-[10px] text-green-500 animate-pulse", children: "Calculating optimal eco-route..." })) : (_jsxs(_Fragment, { children: [_jsxs("p", { className: "flex justify-between", children: [_jsx("span", { className: "text-neutral-500", children: "Transit Distance:" }), " ", _jsx("span", { className: "font-semibold text-green-400", children: routeData?.distance || "--" })] }), _jsxs("p", { className: "flex justify-between", children: [_jsx("span", { className: "text-neutral-500", children: "Estimated Travel Time:" }), " ", _jsx("span", { className: "font-semibold text-green-400", children: routeData?.time || "--" })] })] })) })] }), _jsx("div", { className: "pt-2", children: _jsx("button", { onClick: () => {
                                                    setScheduled(false);
                                                    setPickupDate("");
                                                    setAddress("");
                                                    setRouteData(null);
                                                    setUserLocation(null);
                                                    setRouteGeoJSON(null);
                                                }, className: "bg-[#121212] border border-neutral-900 hover:bg-[#181818] text-neutral-400 font-bold py-2.5 px-6 rounded-xl text-xs transition-colors", children: "Schedule Another Pickup" }) })] })) }), _jsx("div", { className: "space-y-6", children: _jsxs("div", { className: "bg-[#0c0c0c] border border-neutral-900 rounded-2xl p-5 space-y-3 shadow-lg", children: [_jsx("h4", { className: "text-xs font-bold text-neutral-400 uppercase tracking-wider", children: "Live Collector Dispatch Tracking" }), _jsx("div", { className: "relative rounded-xl overflow-hidden border border-neutral-900 h-64 bg-neutral-950/80", children: _jsx(Map, { userLocation: userLocation, hubLocation: hubLocation, routeGeoJSON: routeGeoJSON }) }), _jsx("div", { className: "text-[10px] text-neutral-500 leading-relaxed pt-2", children: "* Real-time GPS signals update collector coordinates. Route optimization minimizes municipal greenhouse emissions during transport." })] }) })] }), pickups.length > 0 && (_jsxs("div", { className: "mt-8 pt-8 border-t border-neutral-900", children: [_jsxs("h2", { className: "text-lg font-bold text-white flex items-center gap-2 mb-6", children: [_jsx(Calendar, { className: "w-5 h-5 text-green-500" }), "My Scheduled Pickups"] }), _jsx("div", { className: "grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5", children: pickups.map(pickup => (_jsxs("div", { className: "bg-[#0c0c0c] border border-neutral-800 rounded-2xl p-5 shadow-lg relative overflow-hidden group hover:border-green-500/50 transition-colors", children: [_jsxs("div", { className: "absolute top-0 right-0 p-3 flex gap-2 items-center", children: [_jsx("span", { className: "bg-green-500/10 text-green-500 text-[10px] font-bold px-2.5 py-1 rounded-md uppercase tracking-wider border border-green-500/20", children: pickup.status }), _jsx("button", { onClick: () => removePickup(pickup.id || pickup._id || ""), className: "text-neutral-500 hover:text-red-500 transition-colors bg-neutral-950 hover:bg-red-950/30 p-1.5 rounded-lg border border-neutral-800 hover:border-red-500/30", title: "Delete Pickup", children: _jsxs("svg", { xmlns: "http://www.w3.org/2000/svg", width: "14", height: "14", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", children: [_jsx("path", { d: "M3 6h18" }), _jsx("path", { d: "M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6" }), _jsx("path", { d: "M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2" })] }) })] }), _jsxs("div", { className: "pr-16", children: [_jsx("h3", { className: "text-sm font-bold text-white", children: pickup.category }), _jsx("p", { className: "text-[11px] text-neutral-400 mt-1 line-clamp-1", children: pickup.address })] }), _jsxs("div", { className: "mt-5 grid grid-cols-2 gap-3 text-xs", children: [_jsxs("div", { className: "bg-neutral-950 rounded-xl p-2.5 border border-neutral-900 flex items-center gap-2", children: [_jsx(Calendar, { className: "w-4 h-4 text-neutral-500" }), _jsx("span", { className: "font-semibold text-white", children: pickup.date })] }), _jsxs("div", { className: "bg-neutral-950 rounded-xl p-2.5 border border-neutral-900 flex items-center gap-2", children: [_jsx(Clock, { className: "w-4 h-4 text-neutral-500" }), _jsx("span", { className: "font-semibold text-white", children: pickup.time })] })] })] }, pickup.id))) })] }))] })] }));
}
