"use client";

import { useState, useEffect } from "react";
import Sidebar from "@/components/ui/Sidebar";
import SpotlightCard from "@/components/ui/SpotlightCard";
import { Calendar, Truck, Clock, MapPin, CheckCircle, Navigation } from "lucide-react";
import { useAppStore } from "@/context/AppContext";
import dynamic from "next/dynamic";

const Map = dynamic(() => import("@/components/ui/Map"), { ssr: false, loading: () => <div className="h-full w-full bg-neutral-900 animate-pulse flex items-center justify-center text-xs text-neutral-500">Loading Map...</div> });

export default function PickupPage() {
  const { pickups, addPickup, removePickup, updateWallet, addNotification } = useAppStore();
  const [scheduled, setScheduled] = useState(false);
  const [wasteType, setWasteType] = useState("Plastic Feedstock (PET/HDPE)");
  const [pickupDate, setPickupDate] = useState("");
  const [pickupTime, setPickupTime] = useState("09:00 - 12:00");
  const [address, setAddress] = useState("");
  const [routeData, setRouteData] = useState<{ distance: string, time: string } | null>(null);
  const [loadingRoute, setLoadingRoute] = useState(false);
  
  const [userLocation, setUserLocation] = useState<[number, number] | null>(null);
  const [hubLocation, setHubLocation] = useState<[number, number]>([16.3067, 80.4365]); // Guntur Central as default hub
  
  const AGENCIES: [number, number][] = [
    [16.3067, 80.4365], // Guntur Central
    [16.3005, 80.4427], // Arundelpet Agency
    [16.3073, 80.4410], // Brodipet Agency
    [16.3150, 80.4480], // Vidya Nagar Agency
    [16.3180, 80.4680], // Autonagar Agency
  ];
  const [routeGeoJSON, setRouteGeoJSON] = useState<any>(null);
  const [locating, setLocating] = useState(false);

  const apiKey = process.env.NEXT_PUBLIC_GEOAPIFY_API_KEY;

  const [marketplaceItemId, setMarketplaceItemId] = useState<string | null>(null);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const mat = params.get("material");
    const add = params.get("address");
    const id = params.get("itemId");
    
    if (id) {
      setMarketplaceItemId(id);
    }
    
    if (mat) {
      if (mat === "Plastics") setWasteType("Plastic Feedstock (PET/HDPE)");
      else if (mat === "Paper") setWasteType("Paper & Cardboard");
      else if (mat === "Metal") setWasteType("Metals scrap");
      else if (mat === "E-Waste") setWasteType("E-Waste");
      else if (mat === "Organic") setWasteType("Organic Compostable");
      else setWasteType(mat);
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
      } catch (err) {
        console.error("Reverse geocoding failed", err);
      } finally {
        setLocating(false);
      }
    }, () => {
      alert("Unable to retrieve your location");
      setLocating(false);
    });
  };

  useEffect(() => {
    if (!address || address.trim().length < 5) return;
    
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
          setUserLocation([finalUserLat!, finalUserLon!]);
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
        } else {
          setRouteData({ distance: "Route not found", time: "--" });
        }
      }
    } catch (e) {
      console.error(e);
      setRouteData({ distance: "Error calculating", time: "Error" });
    } finally {
      setLoadingRoute(false);
    }
  };

  const handleSchedule = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!pickupDate || !address) return;
    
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
            <Truck className="w-6 h-6 text-green-500" />
            Pickup Management
          </h1>
          <p className="text-xs text-neutral-400 mt-1">
            Book certified collector pickup units, arrange logistics schedule, and monitor transport carbon tracking.
          </p>
        </div>

        {/* Dynamic desktop grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
          
          {/* Scheduling form (Left, spans 2 cols) */}
          <div className="lg:col-span-2">
            {!scheduled ? (
              <SpotlightCard spotlightColor="rgba(34, 197, 94, 0.15)" className="!p-6 bg-[#0c0c0c] border border-neutral-900 rounded-2xl">
                <form onSubmit={handleSchedule} className="space-y-4">
                  
                  <div className="space-y-1">
                    <label className="text-[10px] font-semibold text-neutral-400 uppercase tracking-wider">Select Material Category</label>
                    <select 
                      value={wasteType}
                      onChange={(e) => setWasteType(e.target.value)}
                      className="w-full bg-neutral-950 border border-neutral-900 rounded-xl p-3 text-white text-xs focus:outline-none focus:border-green-500"
                    >
                      <option value="Plastic Feedstock (PET/HDPE)">Plastic Feedstock (PET/HDPE)</option>
                      <option value="Paper & Cardboard">Paper & Cardboard (Sorted sheets)</option>
                      <option value="Metals scrap">Metals scrap (Aluminum cans/copper wire)</option>
                      <option value="E-Waste">E-Waste (batteries, hardware parts)</option>
                      <option value="Organic Compostable">Organic Compostable materials</option>
                    </select>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-[10px] font-semibold text-neutral-400 uppercase tracking-wider">Appointment Date</label>
                      <input 
                        type="date"
                        required
                        value={pickupDate}
                        onChange={(e) => setPickupDate(e.target.value)}
                        className="w-full bg-neutral-950 border border-neutral-900 rounded-xl p-3 text-white text-xs focus:outline-none focus:border-green-500"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] font-semibold text-neutral-400 uppercase tracking-wider">Time Slot</label>
                      <select 
                        value={pickupTime}
                        onChange={(e) => setPickupTime(e.target.value)}
                        className="w-full bg-neutral-950 border border-neutral-900 rounded-xl p-3 text-white text-xs focus:outline-none focus:border-green-500"
                      >
                        <option value="09:00 - 12:00">Morning (9am - 12pm)</option>
                        <option value="12:00 - 15:00">Noon (12pm - 3pm)</option>
                        <option value="15:00 - 18:00">Evening (3pm - 6pm)</option>
                      </select>
                    </div>
                  </div>

                  <div className="space-y-1 relative">
                    <div className="flex justify-between items-center mb-1">
                      <label className="text-[10px] font-semibold text-neutral-400 uppercase tracking-wider">Pickup Address</label>
                      <button 
                        type="button" 
                        onClick={detectLocation}
                        className="text-[9px] text-green-500 hover:text-green-400 flex items-center gap-1 font-bold uppercase tracking-wide"
                        disabled={locating}
                      >
                        <Navigation className="w-3 h-3" />
                        {locating ? "Locating..." : "Use My Location"}
                      </button>
                    </div>
                    <textarea 
                      required
                      rows={3}
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      placeholder="Street name, landmark, City, Pincode"
                      className="w-full bg-neutral-950 border border-neutral-900 rounded-xl p-3 text-white text-xs focus:outline-none focus:border-green-500 resize-none"
                    />
                  </div>

                  {routeData && !scheduled && (
                    <div className="bg-green-950/30 border border-green-900/50 p-3 rounded-xl text-xs space-y-2 text-green-400 mt-2">
                      <p className="flex justify-between"><span>Route Distance:</span> <span className="font-semibold">{routeData.distance}</span></p>
                      <p className="flex justify-between"><span>Est. Travel Time:</span> <span className="font-semibold">{routeData.time}</span></p>
                    </div>
                  )}

                  <div className="bg-neutral-950 border border-neutral-900 p-4 rounded-xl flex items-center justify-between text-xs mt-2">
                    <span className="text-neutral-400">Logistics & Handling Fee:</span>
                    <span className="font-bold text-red-400">-25 Green Coins</span>
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-green-600 hover:bg-green-500 text-white font-bold py-3.5 rounded-xl text-xs transition-colors shadow-lg mt-2"
                  >
                    Confirm Appointment
                  </button>
                </form>
              </SpotlightCard>
            ) : (
              <div className="bg-[#0c0c0c] border border-neutral-900 rounded-2xl p-6 text-center space-y-4 shadow-lg">
                <div className="w-14 h-14 bg-green-500/10 border border-green-500/20 rounded-full flex items-center justify-center mx-auto">
                  <CheckCircle className="w-8 h-8 text-green-500" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-white">Collector Appointment Confirmed!</h3>
                  <p className="text-xs text-neutral-400 mt-1">Collector assigned: **EcoScrap Logistics Hub**</p>
                </div>

                <div className="bg-neutral-950 rounded-xl border border-neutral-900 p-4 text-xs space-y-2.5 text-left max-w-sm mx-auto">
                  <p className="flex justify-between"><span className="text-neutral-500">Category:</span> <span className="font-semibold text-white">{wasteType}</span></p>
                  <p className="flex justify-between"><span className="text-neutral-500">Date:</span> <span className="font-semibold text-white">{pickupDate}</span></p>
                  <p className="flex justify-between"><span className="text-neutral-500">Time Slot:</span> <span className="font-semibold text-white">{pickupTime}</span></p>
                  <p className="flex justify-between"><span className="text-neutral-500">Address:</span> <span className="font-semibold text-white text-right max-w-[150px] truncate">{address}</span></p>
                  
                  <div className="border-t border-neutral-900 pt-2.5 mt-2.5">
                    {loadingRoute ? (
                      <p className="text-center text-[10px] text-green-500 animate-pulse">Calculating optimal eco-route...</p>
                    ) : (
                      <>
                        <p className="flex justify-between"><span className="text-neutral-500">Transit Distance:</span> <span className="font-semibold text-green-400">{routeData?.distance || "--"}</span></p>
                        <p className="flex justify-between"><span className="text-neutral-500">Estimated Travel Time:</span> <span className="font-semibold text-green-400">{routeData?.time || "--"}</span></p>
                      </>
                    )}
                  </div>
                </div>

                <div className="pt-2">
                  <button 
                    onClick={() => {
                      setScheduled(false);
                      setPickupDate("");
                      setAddress("");
                      setRouteData(null);
                      setUserLocation(null);
                      setRouteGeoJSON(null);
                    }}
                    className="bg-[#121212] border border-neutral-900 hover:bg-[#181818] text-neutral-400 font-bold py-2.5 px-6 rounded-xl text-xs transition-colors"
                  >
                    Schedule Another Pickup
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Tracking panel (Right, spans 1 col) */}
          <div className="space-y-6">
            <div className="bg-[#0c0c0c] border border-neutral-900 rounded-2xl p-5 space-y-3 shadow-lg">
              <h4 className="text-xs font-bold text-neutral-400 uppercase tracking-wider">Live Collector Dispatch Tracking</h4>
              
              <div className="relative rounded-xl overflow-hidden border border-neutral-900 h-64 bg-neutral-950/80">
                <Map userLocation={userLocation} hubLocation={hubLocation} routeGeoJSON={routeGeoJSON} />
              </div>

              <div className="text-[10px] text-neutral-500 leading-relaxed pt-2">
                * Real-time GPS signals update collector coordinates. Route optimization minimizes municipal greenhouse emissions during transport.
              </div>
            </div>
          </div>

        </div>

        {/* Scheduled Pickups List */}
        {pickups.length > 0 && (
          <div className="mt-8 pt-8 border-t border-neutral-900">
            <h2 className="text-lg font-bold text-white flex items-center gap-2 mb-6">
              <Calendar className="w-5 h-5 text-green-500" />
              My Scheduled Pickups
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
              {pickups.map(pickup => (
                <div key={pickup.id} className="bg-[#0c0c0c] border border-neutral-800 rounded-2xl p-5 shadow-lg relative overflow-hidden group hover:border-green-500/50 transition-colors">
                  <div className="absolute top-0 right-0 p-3 flex gap-2 items-center">
                    <span className="bg-green-500/10 text-green-500 text-[10px] font-bold px-2.5 py-1 rounded-md uppercase tracking-wider border border-green-500/20">{pickup.status}</span>
                    <button onClick={() => removePickup(pickup.id || pickup._id || "")} className="text-neutral-500 hover:text-red-500 transition-colors bg-neutral-950 hover:bg-red-950/30 p-1.5 rounded-lg border border-neutral-800 hover:border-red-500/30" title="Delete Pickup">
                      <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 6h18"></path><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"></path><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"></path></svg>
                    </button>
                  </div>
                  
                  <div className="pr-16">
                    <h3 className="text-sm font-bold text-white">{pickup.category}</h3>
                    <p className="text-[11px] text-neutral-400 mt-1 line-clamp-1">{pickup.address}</p>
                  </div>
                  
                  <div className="mt-5 grid grid-cols-2 gap-3 text-xs">
                    <div className="bg-neutral-950 rounded-xl p-2.5 border border-neutral-900 flex items-center gap-2">
                      <Calendar className="w-4 h-4 text-neutral-500" />
                      <span className="font-semibold text-white">{pickup.date}</span>
                    </div>
                    <div className="bg-neutral-950 rounded-xl p-2.5 border border-neutral-900 flex items-center gap-2">
                      <Clock className="w-4 h-4 text-neutral-500" />
                      <span className="font-semibold text-white">{pickup.time}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

      </main>
    </div>
  );
}
