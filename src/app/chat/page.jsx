"use client";
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Sidebar from "@/components/ui/Sidebar";
import { MessageSquare, Send, User } from "lucide-react";
export default function ChatPage() {
    const [messages, setMessages] = useState([
        { role: "assistant", text: "Hello! I am your AI Eco Assistant. Ask me anything about waste categorization, recycling value, carbon calculations, or eco-tips!" }
    ]);
    const [inputVal, setInputVal] = useState("");
    const [typing, setTyping] = useState(false);
    const bottomRef = useRef(null);
    useEffect(() => {
        bottomRef.current?.scrollIntoView({ behavior: "smooth" });
    }, [messages, typing]);
    const handleSend = async (e) => {
        e.preventDefault();
        if (!inputVal.trim() || typing)
            return;
        const userMsg = inputVal.trim();
        const historySnapshot = messages;
        setMessages(prev => [...prev, { role: "user", text: userMsg }]);
        setInputVal("");
        setTyping(true);
        try {
            const res = await fetch("/api/chat", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    message: userMsg,
                    messages: historySnapshot,
                }),
            });
            const data = await res.json();
            if (!res.ok) {
                throw new Error(data.error || "Failed to get response");
            }
            setMessages(prev => [...prev, { role: "assistant", text: data.reply }]);
        }
        catch (err) {
            const errorMessage = err instanceof Error
                ? err.message
                : "Please check your connection and try again.";
            setMessages(prev => [
                ...prev,
                { role: "assistant", text: `I couldn't get an AI response. ${errorMessage}` }
            ]);
        }
        finally {
            setTyping(false);
        }
    };
    return (_jsxs("div", { className: "min-h-screen bg-[#050505] text-white flex flex-col md:flex-row font-sans relative", children: [_jsx(Sidebar, {}), _jsxs("div", { className: "absolute inset-0 z-0 overflow-hidden pointer-events-none", children: [_jsx("div", { className: "absolute top-[20%] right-[10%] w-[500px] h-[500px] bg-green-500/5 rounded-full blur-[140px]" }), _jsx("div", { className: "absolute bottom-[20%] left-[20%] w-[450px] h-[450px] bg-emerald-600/5 rounded-full blur-[130px]" })] }), _jsxs("main", { className: "flex-1 md:pl-64 md:pt-16 p-6 space-y-6 max-w-7xl w-full mx-auto z-10 relative flex flex-col h-screen overflow-hidden", children: [_jsxs("div", { className: "pb-4 border-b border-neutral-900 mt-4 md:mt-0 flex-shrink-0", children: [_jsxs("h1", { className: "text-2xl font-bold tracking-tight text-white flex items-center gap-2", children: [_jsx(MessageSquare, { className: "w-6 h-6 text-green-500" }), "AI Chat Assistant"] }), _jsx("p", { className: "text-xs text-neutral-400 mt-1", children: "Get practical recycling guidance from GreenLoop's Hugging Face AI assistant." })] }), _jsxs("div", { className: "flex-1 flex flex-col bg-[#0c0c0c] border border-neutral-900 rounded-2xl overflow-hidden mb-4 relative", children: [_jsxs("div", { className: "flex-1 overflow-y-auto p-6 space-y-4", children: [messages.map((msg, i) => {
                                        const isAssistant = msg.role === "assistant";
                                        return (_jsxs("div", { className: `flex items-start gap-3 ${isAssistant ? "justify-start" : "justify-end"}`, children: [isAssistant && (_jsx("div", { className: "w-9 h-9 rounded-full bg-green-500/10 border border-green-500/20 flex items-center justify-center flex-shrink-0", children: _jsx(Image, { src: "/greenloop-logo.webp", alt: "", width: 538, height: 469, className: "h-6 w-6 object-contain" }) })), _jsx("div", { className: `p-4 rounded-2xl text-xs max-w-[70%] leading-relaxed ${isAssistant
                                                        ? "bg-neutral-950 border border-neutral-900 text-neutral-200"
                                                        : "bg-green-600 text-white font-medium shadow-[0_0_15px_rgba(34,197,94,0.15)]"}`, children: msg.text }), !isAssistant && (_jsx("div", { className: "w-9 h-9 rounded-full bg-neutral-800 flex items-center justify-center flex-shrink-0 border border-neutral-700", children: _jsx(User, { className: "w-4 h-4 text-neutral-300" }) }))] }, i));
                                    }), typing && (_jsxs("div", { className: "flex items-start gap-3 justify-start", children: [_jsx("div", { className: "w-9 h-9 rounded-full bg-green-500/10 border border-green-500/20 flex items-center justify-center", children: _jsx(Image, { src: "/greenloop-logo.webp", alt: "", width: 538, height: 469, className: "h-6 w-6 object-contain" }) }), _jsxs("div", { className: "bg-neutral-950 border border-neutral-900 text-neutral-400 p-4 rounded-2xl text-xs flex gap-1 items-center", children: [_jsx("span", { className: "w-1.5 h-1.5 bg-neutral-500 rounded-full animate-bounce" }), _jsx("span", { className: "w-1.5 h-1.5 bg-neutral-500 rounded-full animate-bounce [animation-delay:0.2s]" }), _jsx("span", { className: "w-1.5 h-1.5 bg-neutral-500 rounded-full animate-bounce [animation-delay:0.4s]" })] })] })), _jsx("div", { ref: bottomRef })] }), _jsx("div", { className: "bg-neutral-950/80 border-t border-neutral-900 p-4", children: _jsxs("form", { onSubmit: handleSend, className: "flex gap-2", children: [_jsx("input", { type: "text", value: inputVal, onChange: (e) => setInputVal(e.target.value), placeholder: "Ask your Eco Assistant anything...", className: "flex-1 bg-[#0c0c0c] border border-neutral-900 rounded-xl px-4 py-3 text-xs text-white focus:outline-none focus:border-green-500" }), _jsxs("button", { type: "submit", className: "bg-green-600 hover:bg-green-500 px-5 rounded-xl text-white font-bold text-xs shadow-lg transition-colors flex items-center justify-center gap-1", children: ["Send ", _jsx(Send, { className: "w-3.5 h-3.5" })] })] }) })] })] })] }));
}
