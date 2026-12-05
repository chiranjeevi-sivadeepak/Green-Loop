"use client";

import { useState, useRef } from "react";
import Sidebar from "@/components/ui/Sidebar";
import SpotlightCard from "@/components/ui/SpotlightCard";
import { Upload, ArrowRight, Leaf, Sparkles, RefreshCw, AlertCircle, X, MapPin } from "lucide-react";
import { useRouter } from "next/navigation";
import { useAppStore } from "@/context/AppContext";

const MAX_UPLOAD_BYTES = 8 * 1024 * 1024;
const MAX_COMPRESSED_BYTES = 2.5 * 1024 * 1024;

type ScanResult = {
  name: string;
  material: string;
  recyclability: string;
  weight: string;
  offset: string;
  coins: string;
  advice: string;
  parsedCoins: number;
  parsedOffset: number;
};

function compressImage(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    createImageBitmap(file).then((bitmap) => {
      const canvas = document.createElement("canvas");
      let scale = Math.min(1, 1280 / Math.max(bitmap.width, bitmap.height));
      let quality = 0.82;

      const createBlob = (): Promise<Blob | null> => {
        canvas.width = Math.max(1, Math.round(bitmap.width * scale));
        canvas.height = Math.max(1, Math.round(bitmap.height * scale));
        const context = canvas.getContext("2d");
        if (!context) return Promise.reject(new Error("Your browser could not prepare this image."));
        context.fillStyle = "#ffffff";
        context.fillRect(0, 0, canvas.width, canvas.height);
        context.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
        return new Promise((blobResolve) => canvas.toBlob(blobResolve, "image/jpeg", quality));
      };

      const compress = async () => {
        try {
          let blob = await createBlob();
          for (let attempt = 0; blob && blob.size > MAX_COMPRESSED_BYTES && attempt < 5; attempt++) {
            quality = Math.max(0.5, quality - 0.08);
            scale *= 0.8;
            blob = await createBlob();
          }
          bitmap.close();
          if (!blob || blob.size > MAX_COMPRESSED_BYTES) {
            reject(new Error("This image is too large to prepare. Please choose a smaller image."));
            return;
          }
          const reader = new FileReader();
          reader.onload = () => typeof reader.result === "string"
            ? resolve(reader.result)
            : reject(new Error("Could not read the selected image."));
          reader.onerror = () => reject(new Error("Could not read the selected image."));
          reader.readAsDataURL(blob);
        } catch (error) {
          bitmap.close();
          reject(error);
        }
      };

      void compress();
    }).catch(() => reject(new Error("Could not open this image. Please choose a JPG, PNG, or WebP file.")));
  });
}

export default function ScanPage() {
  const { addPickup, addOffset, updateWallet } = useAppStore();
  const router = useRouter();

  const [scanning, setScanning] = useState(false);
  const [previewImage, setPreviewImage] = useState<string | null>(null);
  const [fileName, setFileName] = useState<string>("");
  const [result, setResult] = useState<ScanResult | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [address, setAddress] = useState("");

  const imgRef = useRef<HTMLImageElement>(null);

  const handleImageChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (file) {
      setErrorMsg(null);
      if (!["image/jpeg", "image/png", "image/webp"].includes(file.type)) {
        setErrorMsg("Please choose a JPG, PNG, or WebP image.");
        return;
      }
      if (file.size > MAX_UPLOAD_BYTES) {
        setErrorMsg("Image must be 8 MB or smaller.");
        return;
      }
      try {
        const compressedImage = await compressImage(file);
        setFileName(file.name);
        setPreviewImage(compressedImage);
        setResult(null);
      } catch (error: unknown) {
        setPreviewImage(null);
        setFileName("");
        setErrorMsg(error instanceof Error ? error.message : "Could not prepare this image.");
      }
    }
  };

  const handleStartScan = async () => {
    if (!previewImage) return;
    setScanning(true);
    setResult(null);
    setErrorMsg(null);

    try {
      const res = await fetch("/api/scan", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          image: previewImage,
          fileName: fileName
        })
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Failed to analyze image");
      }

      if (data.isWaste === false) {
        setErrorMsg(data.errorMsg || "We couldn't identify this as a recyclable waste item.");
      } else {
        // Parse coins value if it's a string like "+15 Green Coins"
        let coinsVal = 15;
        if (typeof data.coins === "string") {
          const match = data.coins.match(/\d+/);
          if (match) coinsVal = parseInt(match[0]);
        } else if (typeof data.coins === "number") {
          coinsVal = data.coins;
        }

        // Parse offset value if it's a string
        let offsetVal = 0.5;
        if (typeof data.offset === "string") {
          const match = data.offset.match(/[\d.]+/);
          if (match) offsetVal = parseFloat(match[0]);
        } else if (typeof data.offset === "number") {
          offsetVal = data.offset;
        }

        setResult({ ...data, parsedCoins: coinsVal, parsedOffset: offsetVal });
      }
    } catch (err: unknown) {
      setErrorMsg(err instanceof Error ? err.message : "Something went wrong during AI analysis.");
    } finally {
      setScanning(false);
    }
  };

  const handleClearAll = () => {
    setPreviewImage(null);
    setFileName("");
    setResult(null);
    setErrorMsg(null);
    setAddress("");
  };

  const handleSchedulePickup = () => {
    if (!result || !address.trim()) return;
    
    // Add to Pickups list (Logistics)
    addPickup({
      category: result.name || result.material,
      date: new Date().toISOString().split('T')[0],
      time: "Flexible",
      address: address
    });
    
    // Add rewards to wallet immediately
    addOffset(result.parsedOffset);
    updateWallet(result.parsedCoins);
    
    router.push("/pickup");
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
        <div className="pb-4 border-b border-neutral-900 mt-4 md:mt-0 flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-white flex items-center gap-2">
              <Sparkles className="w-6 h-6 text-green-500" />
              Cloud AI Waste Scanner
            </h1>
            <p className="text-xs text-neutral-400 mt-1">
              Powered by advanced Vision models (HuggingFace / Gemini) to detect and classify your recyclables.
            </p>
          </div>
          
          {previewImage && !scanning && (
            <button 
              onClick={handleClearAll}
              className="bg-red-950/20 border border-red-500/25 hover:bg-red-950/40 text-red-400 py-2 px-4 rounded-xl text-xs font-semibold transition-colors"
            >
              Clear Image
            </button>
          )}
        </div>

        {/* Dynamic split panel for scanning and output */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
          
          {/* Upload panel (Left) */}
          <SpotlightCard spotlightColor="rgba(34, 197, 94, 0.12)" className="!p-6 bg-[#0c0c0c] border border-neutral-900 rounded-2xl space-y-4 relative">
            <div className="flex justify-between items-center">
              <h3 className="text-sm font-bold text-neutral-200">Capture or Upload Asset</h3>
            </div>
            
            <div className="w-full relative">
              {!previewImage ? (
                <label className="border-2 border-dashed border-neutral-850 hover:border-green-500/50 bg-[#060606] rounded-xl p-8 flex flex-col items-center justify-center cursor-pointer transition-all h-64">
                  <Upload className="w-8 h-8 text-neutral-500 mb-3" />
                  <p className="text-xs font-semibold text-neutral-300">Drag image here or click to browse</p>
                  <p className="text-[10px] text-neutral-500 mt-1">PNG, JPG, WEBP up to 8MB</p>
                  <input 
                    type="file" 
                    accept="image/*"
                    onChange={handleImageChange}
                    className="hidden" 
                  />
                </label>
              ) : (
                <div className="relative rounded-xl overflow-hidden border border-neutral-850 h-64 bg-neutral-950 flex items-center justify-center">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img ref={imgRef} src={previewImage} alt="Preview" className="w-full h-full object-cover" />
                  
                  {/* Floating Top-Right Delete Button */}
                  {!scanning && (
                    <button 
                      onClick={handleClearAll}
                      className="absolute top-3.5 right-3.5 bg-red-650 hover:bg-red-600 text-white p-2 rounded-full border border-red-500/35 shadow-2xl z-20 transition-all"
                      title="Delete Image"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  )}

                  {/* Laser line scan effect */}
                  {scanning && (
                    <div className="absolute inset-0 bg-green-500/10">
                      <div className="h-0.5 bg-green-400 w-full shadow-[0_0_12px_rgba(74,222,128,1)] animate-[bounce_2s_infinite]"></div>
                    </div>
                  )}
                  
                  {!scanning && !result && !errorMsg && (
                    <div className="absolute inset-0 bg-black/40 flex items-center justify-center gap-3">
                      <button 
                        onClick={handleStartScan}
                        className={`font-bold py-2.5 px-6 rounded-xl text-xs transition-colors shadow-lg flex items-center gap-2 bg-green-600 hover:bg-green-500 text-white`}
                      >
                        <RefreshCw className={`w-4 h-4 ${scanning ? 'animate-spin' : ''}`} /> 
                        Start Cloud AI Scan
                      </button>
                    </div>
                  )}
                </div>
              )}
            </div>
          </SpotlightCard>

          {/* Results panel (Right) */}
          <div className="space-y-6">
            {scanning && (
              <div className="bg-[#0c0c0c] border border-neutral-900 rounded-2xl p-8 flex flex-col items-center justify-center text-center space-y-4 h-64 shadow-lg">
                <RefreshCw className="w-8 h-8 text-green-500 animate-spin" />
                <div>
                  <h4 className="text-sm font-bold text-white">Analyzing via Cloud AI...</h4>
                  <p className="text-[11px] text-neutral-500 mt-1">This might take a moment if the model is waking up.</p>
                </div>
              </div>
            )}

            {!scanning && !result && !errorMsg && (
              <div className="bg-[#0c0c0c] border border-neutral-900 rounded-2xl p-8 flex flex-col items-center justify-center text-center space-y-3 h-64 shadow-lg text-neutral-500">
                <Leaf className="w-8 h-8 text-neutral-700" />
                <p className="text-xs">Upload an asset picture to see instant classification breakdown using advanced AI.</p>
              </div>
            )}

            {errorMsg && (
              <SpotlightCard spotlightColor="rgba(239, 68, 68, 0.15)" className="!p-5 bg-[#0c0c0c] border border-red-950/20 rounded-2xl space-y-4 shadow-lg">
                <div>
                  <div className="flex items-center gap-2 text-red-400 mb-1">
                    <AlertCircle className="w-5 h-5 text-red-500" />
                    <p className="text-[10px] font-bold tracking-wider uppercase">AI Audit Blocked</p>
                  </div>
                  <h3 className="text-base font-bold text-white">Invalid Recyclable Item</h3>
                  <p className="text-xs text-neutral-400 mt-2 leading-relaxed">{errorMsg}</p>
                </div>
                
                <div className="pt-2 border-t border-neutral-900">
                  <button 
                    onClick={handleClearAll}
                    className="w-full bg-[#121212] border border-neutral-900 hover:bg-[#181818] text-neutral-300 font-bold py-2.5 rounded-xl text-xs transition-colors"
                  >
                    Scan Another Image
                  </button>
                </div>
              </SpotlightCard>
            )}

            {result && (
              <SpotlightCard spotlightColor="rgba(34, 197, 94, 0.15)" className="!p-5 bg-[#0c0c0c] border border-neutral-900 rounded-2xl space-y-4">
                <div>
                  <p className="text-[10px] text-green-500 font-bold tracking-wider uppercase mb-1">Cloud AI Match Found</p>
                  <h3 className="text-lg font-bold text-white">{result.name}</h3>
                  <p className="text-xs text-green-400 mt-0.5 font-semibold">Estimated recyclability: {result.recyclability} ♻️</p>
                </div>

                <div className="grid grid-cols-2 gap-3 text-xs">
                  <div className="bg-neutral-950 p-2.5 rounded-xl border border-neutral-900">
                    <p className="text-neutral-500 text-[10px]">Material Grade</p>
                    <p className="font-bold text-white mt-0.5">{result.material}</p>
                  </div>
                  <div className="bg-neutral-950 p-2.5 rounded-xl border border-neutral-900">
                    <p className="text-neutral-500 text-[10px]">Estimated mass</p>
                    <p className="font-bold text-white mt-0.5">{result.weight}</p>
                  </div>
                  <div className="bg-neutral-950 p-2.5 rounded-xl border border-neutral-900">
                    <p className="text-neutral-500 text-[10px]">Estimated carbon offset</p>
                    <p className="font-bold text-green-400 mt-0.5">{result.offset}</p>
                  </div>
                  <div className="bg-neutral-950 p-2.5 rounded-xl border border-neutral-900">
                    <p className="text-neutral-500 text-[10px]">Green Coins Reward</p>
                    <p className="font-bold text-green-400 mt-0.5">+{result.parsedCoins} Coins</p>
                  </div>
                </div>

                <div className="rounded-xl border border-neutral-900 bg-neutral-950 p-3">
                  <p className="text-[10px] font-bold uppercase tracking-wider text-neutral-500">Preparation advice</p>
                  <p className="mt-1 text-xs leading-relaxed text-neutral-300">{result.advice}</p>
                  <p className="mt-2 text-[10px] text-neutral-500">Weight, recyclability, offset, and rewards are AI estimates. Weigh the item for an accurate measurement.</p>
                </div>

                {/* Provide Address to Schedule Pickup */}
                <div className="bg-neutral-950 p-4 rounded-xl border border-neutral-900 text-xs mt-2 space-y-3">
                  <p className="font-bold text-white flex items-center gap-1.5"><MapPin className="w-4 h-4 text-green-500" /> Enter address to schedule pickup & claim rewards!</p>
                  <textarea 
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder="E.g., 123 Green Street, District 4"
                    rows={2}
                    className="w-full bg-[#0c0c0c] border border-neutral-800 rounded-lg p-3 text-white focus:outline-none focus:border-green-500 resize-none"
                  />
                  
                  <div className="flex gap-3 pt-1">
                    <button 
                      onClick={handleClearAll}
                      className="w-1/3 bg-[#121212] border border-neutral-900 hover:bg-[#181818] text-neutral-400 font-bold py-3 rounded-xl text-xs transition-colors"
                    >
                      Clear
                    </button>
                    <button 
                      onClick={handleSchedulePickup}
                      disabled={!address.trim()}
                      className={`w-2/3 font-bold py-3 rounded-xl text-xs transition-colors shadow-lg flex items-center justify-center gap-1.5 ${!address.trim() ? 'bg-neutral-800 text-neutral-500 cursor-not-allowed' : 'bg-green-600 hover:bg-green-500 text-white'}`}
                    >
                      Schedule Pickup <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>

              </SpotlightCard>
            )}
          </div>

        </div>

      </main>
    </div>
  );
}
