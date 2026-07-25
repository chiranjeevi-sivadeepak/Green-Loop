"use client";

import { useState, useEffect, useRef } from "react";
import Sidebar from "@/components/ui/Sidebar";
import { MessageSquare, Send, Sparkles, User, Leaf } from "lucide-react";

export default function ChatPage() {
  const [messages, setMessages] = useState([
    { role: "assistant", text: "Hello! I am your AI Eco Assistant. Ask me anything about waste categorization, recycling value, carbon calculations, or eco-tips!" }
  ]);
  const [inputVal, setInputVal] = useState("");
  const [typing, setTyping] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, typing]);

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputVal.trim()) return;

    const userMsg = inputVal.trim();
    setMessages(prev => [...prev, { role: "user", text: userMsg }]);
    setInputVal("");
    setTyping(true);

    // Simulate smart reply
    setTimeout(() => {
      setTyping(false);
      let reply = "I can help with that! In general, recycling plastics saves up to 88% of the energy required to make them from raw materials. What specific material do you have?";
      
      if (userMsg.toLowerCase().includes("plastic")) {
        reply = "Plastics with recycling symbols #1 (PET) and #2 (HDPE) are the most highly valued and widely accepted. You can check rates in the Marketplace tab!";
      } else if (userMsg.toLowerCase().includes("metal") || userMsg.toLowerCase().includes("iron") || userMsg.toLowerCase().includes("aluminum")) {
        reply = "Aluminum cans have one of the highest recovery values. Recycling aluminum saves 95% of the energy compared to refining raw bauxite!";
      } else if (userMsg.toLowerCase().includes("paper") || userMsg.toLowerCase().includes("cardboard")) {
        reply = "Clean corrugated cardboard has strong local scrap value. Avoid recycling cardboard contaminated with oil or food residue (like pizza boxes), as they weaken paper fibers during processing.";
      }

      setMessages(prev => [...prev, { role: "assistant", text: reply }]);
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-[#050505] text-white flex flex-col md:flex-row font-sans relative">
      <Sidebar />

      {/* Background Gradients */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[20%] right-[10%] w-[500px] h-[500px] bg-green-500/5 rounded-full blur-[140px]"></div>
        <div className="absolute bottom-[20%] left-[20%] w-[450px] h-[450px] bg-emerald-600/5 rounded-full blur-[130px]"></div>
      </div>

      <main className="flex-1 md:pl-64 md:pt-16 p-6 space-y-6 max-w-7xl w-full mx-auto z-10 relative flex flex-col h-screen overflow-hidden">
        
        {/* Header Title */}
        <div className="pb-4 border-b border-neutral-900 mt-4 md:mt-0 flex-shrink-0">
          <h1 className="text-2xl font-bold tracking-tight text-white flex items-center gap-2">
            <MessageSquare className="w-6 h-6 text-green-500" />
            AI Chat Assistant
          </h1>
          <p className="text-xs text-neutral-400 mt-1">
            Converse with our Gemini Generative AI Assistant regarding sustainable waste disposal advice, ESG metrics or carbon calculations.
          </p>
        </div>

        {/* Messaging Box Panel */}
        <div className="flex-1 flex flex-col bg-[#0c0c0c] border border-neutral-900 rounded-2xl overflow-hidden mb-4 relative">
          
          {/* Messages list area */}
          <div className="flex-1 overflow-y-auto p-6 space-y-4">
            {messages.map((msg, i) => {
              const isAssistant = msg.role === "assistant";
              return (
                <div key={i} className={`flex items-start gap-3 ${isAssistant ? "justify-start" : "justify-end"}`}>
                  {isAssistant && (
                    <div className="w-9 h-9 rounded-full bg-green-500/10 border border-green-500/20 flex items-center justify-center flex-shrink-0">
                      <Leaf className="w-4 h-4 text-green-500" />
                    </div>
                  )}
                  <div className={`p-4 rounded-2xl text-xs max-w-[70%] leading-relaxed ${
                    isAssistant 
                      ? "bg-neutral-950 border border-neutral-900 text-neutral-200" 
                      : "bg-green-600 text-white font-medium shadow-[0_0_15px_rgba(34,197,94,0.15)]"
                  }`}>
                    {msg.text}
                  </div>
                  {!isAssistant && (
                    <div className="w-9 h-9 rounded-full bg-neutral-800 flex items-center justify-center flex-shrink-0 border border-neutral-700">
                      <User className="w-4 h-4 text-neutral-300" />
                    </div>
                  )}
                </div>
              );
            })}

            {typing && (
              <div className="flex items-start gap-3 justify-start">
                <div className="w-9 h-9 rounded-full bg-green-500/10 border border-green-500/20 flex items-center justify-center">
                  <Leaf className="w-4 h-4 text-green-500" />
                </div>
                <div className="bg-neutral-950 border border-neutral-900 text-neutral-400 p-4 rounded-2xl text-xs flex gap-1 items-center">
                  <span className="w-1.5 h-1.5 bg-neutral-500 rounded-full animate-bounce"></span>
                  <span className="w-1.5 h-1.5 bg-neutral-500 rounded-full animate-bounce [animation-delay:0.2s]"></span>
                  <span className="w-1.5 h-1.5 bg-neutral-500 rounded-full animate-bounce [animation-delay:0.4s]"></span>
                </div>
              </div>
            )}
            <div ref={bottomRef}></div>
          </div>

          {/* Form input bar inside content box */}
          <div className="bg-neutral-950/80 border-t border-neutral-900 p-4">
            <form onSubmit={handleSend} className="flex gap-2">
              <input 
                type="text"
                value={inputVal}
                onChange={(e) => setInputVal(e.target.value)}
                placeholder="Ask your Eco Assistant anything..."
                className="flex-1 bg-[#0c0c0c] border border-neutral-900 rounded-xl px-4 py-3 text-xs text-white focus:outline-none focus:border-green-500"
              />
              <button 
                type="submit"
                className="bg-green-600 hover:bg-green-500 px-5 rounded-xl text-white font-bold text-xs shadow-lg transition-colors flex items-center justify-center gap-1"
              >
                Send <Send className="w-3.5 h-3.5" />
              </button>
            </form>
          </div>

        </div>

      </main>
    </div>
  );
}
