"use client";

import { useState, useEffect, useRef } from "react";
import { MessageSquare, Send, User, Leaf, X } from "lucide-react";

export default function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { role: "assistant", text: "Hello! I am your AI Eco Assistant. Ask me anything about waste categorization, recycling value, carbon calculations, or eco-tips!" }
  ]);
  const [inputVal, setInputVal] = useState("");
  const [typing, setTyping] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen) {
      bottomRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, typing, isOpen]);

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
    <>
      {/* Floating Chat Button */}
      <button 
        onClick={() => setIsOpen(true)}
        className={`fixed bottom-6 right-6 w-14 h-14 bg-green-600 hover:bg-green-500 rounded-full flex items-center justify-center shadow-[0_0_20px_rgba(34,197,94,0.4)] transition-all z-50 ${isOpen ? 'scale-0 opacity-0' : 'scale-100 opacity-100'}`}
      >
        <MessageSquare className="w-6 h-6 text-white" />
      </button>

      {/* Chat Window Popup */}
      <div className={`fixed bottom-6 right-6 w-80 md:w-96 h-[500px] max-h-[80vh] bg-[#0c0c0c] border border-neutral-800 rounded-2xl shadow-2xl flex flex-col z-50 transition-all origin-bottom-right ${isOpen ? 'scale-100 opacity-100' : 'scale-0 opacity-0 pointer-events-none'}`}>
        
        {/* Header */}
        <div className="bg-neutral-900 border-b border-neutral-800 p-4 rounded-t-2xl flex items-center justify-between flex-shrink-0">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-green-500/10 border border-green-500/30 flex items-center justify-center">
              <Leaf className="w-4 h-4 text-green-500" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-white leading-none">Eco Assistant</h3>
              <span className="text-[9px] text-green-400 font-semibold tracking-wider uppercase flex items-center gap-1 mt-1">
                <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse"></span> Online
              </span>
            </div>
          </div>
          <button 
            onClick={() => setIsOpen(false)}
            className="text-neutral-400 hover:text-white bg-neutral-950 hover:bg-red-500/20 hover:border-red-500/50 p-1.5 rounded-lg border border-neutral-800 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {messages.map((msg, i) => {
            const isAssistant = msg.role === "assistant";
            return (
              <div key={i} className={`flex items-end gap-2 ${isAssistant ? "justify-start" : "justify-end"}`}>
                {isAssistant && (
                  <div className="w-6 h-6 rounded-full bg-green-500/10 border border-green-500/20 flex items-center justify-center flex-shrink-0">
                    <Leaf className="w-3 h-3 text-green-500" />
                  </div>
                )}
                <div className={`p-3 rounded-2xl text-xs max-w-[80%] leading-relaxed ${
                  isAssistant 
                    ? "bg-neutral-900 border border-neutral-800 text-neutral-200 rounded-bl-none" 
                    : "bg-green-600 text-white font-medium shadow-md rounded-br-none"
                }`}>
                  {msg.text}
                </div>
              </div>
            );
          })}

          {typing && (
            <div className="flex items-end gap-2 justify-start">
              <div className="w-6 h-6 rounded-full bg-green-500/10 border border-green-500/20 flex items-center justify-center flex-shrink-0">
                <Leaf className="w-3 h-3 text-green-500" />
              </div>
              <div className="bg-neutral-900 border border-neutral-800 text-neutral-400 p-3 rounded-2xl rounded-bl-none text-xs flex gap-1 items-center">
                <span className="w-1.5 h-1.5 bg-neutral-500 rounded-full animate-bounce"></span>
                <span className="w-1.5 h-1.5 bg-neutral-500 rounded-full animate-bounce [animation-delay:0.2s]"></span>
                <span className="w-1.5 h-1.5 bg-neutral-500 rounded-full animate-bounce [animation-delay:0.4s]"></span>
              </div>
            </div>
          )}
          <div ref={bottomRef}></div>
        </div>

        {/* Input */}
        <div className="p-3 border-t border-neutral-800 bg-neutral-950 rounded-b-2xl flex-shrink-0">
          <form onSubmit={handleSend} className="flex gap-2">
            <input 
              type="text"
              value={inputVal}
              onChange={(e) => setInputVal(e.target.value)}
              placeholder="Type a message..."
              className="flex-1 bg-neutral-900 border border-neutral-800 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-green-500 transition-colors"
            />
            <button 
              type="submit"
              className="bg-green-600 hover:bg-green-500 w-10 h-10 rounded-xl flex items-center justify-center text-white transition-colors"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      </div>
    </>
  );
}
