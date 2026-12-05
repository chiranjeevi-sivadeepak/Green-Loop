"use client";
import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { MessageSquare, Send, X } from "lucide-react";
export default function ChatWidget() {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState([
        { role: "assistant", text: "Hello! I am your AI Eco Assistant. Ask me anything about waste categorization, recycling value, carbon calculations, or eco-tips!" }
    ]);
    const [inputVal, setInputVal] = useState("");
    const [typing, setTyping] = useState(false);
    const bottomRef = useRef(null);
    useEffect(() => {
        if (isOpen) {
            bottomRef.current?.scrollIntoView({ behavior: "smooth" });
        }
    }, [messages, typing, isOpen]);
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
        catch {
            setMessages(prev => [
                ...prev,
                { role: "assistant", text: "Unable to reach Eco Assistant right now. Please try again shortly." }
            ]);
        }
        finally {
            setTyping(false);
        }
    };
    return (_jsxs(_Fragment, { children: [_jsx("button", { onClick: () => setIsOpen(true), className: `fixed bottom-6 right-6 w-14 h-14 bg-green-600 hover:bg-green-500 rounded-full flex items-center justify-center shadow-[0_0_20px_rgba(34,197,94,0.4)] transition-all z-50 ${isOpen ? 'scale-0 opacity-0' : 'scale-100 opacity-100'}`, children: _jsx(MessageSquare, { className: "w-6 h-6 text-white" }) }), _jsxs("div", { className: `fixed bottom-6 right-6 w-80 md:w-96 h-[500px] max-h-[80vh] bg-[#0c0c0c] border border-neutral-800 rounded-2xl shadow-2xl flex flex-col z-50 transition-all origin-bottom-right ${isOpen ? 'scale-100 opacity-100' : 'scale-0 opacity-0 pointer-events-none'}`, children: [_jsxs("div", { className: "bg-neutral-900 border-b border-neutral-800 p-4 rounded-t-2xl flex items-center justify-between flex-shrink-0", children: [_jsxs("div", { className: "flex items-center gap-2", children: [_jsx("div", { className: "w-8 h-8 rounded-full bg-green-500/10 border border-green-500/30 flex items-center justify-center", children: _jsx(Image, { src: "/greenloop-logo.webp", alt: "", width: 538, height: 469, className: "h-6 w-6 object-contain" }) }), _jsxs("div", { children: [_jsx("h3", { className: "text-sm font-bold text-white leading-none", children: "Eco Assistant" }), _jsxs("span", { className: "text-[9px] text-green-400 font-semibold tracking-wider uppercase flex items-center gap-1 mt-1", children: [_jsx("span", { className: "w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse" }), " Online"] })] })] }), _jsx("button", { onClick: () => setIsOpen(false), className: "text-neutral-400 hover:text-white bg-neutral-950 hover:bg-red-500/20 hover:border-red-500/50 p-1.5 rounded-lg border border-neutral-800 transition-colors", children: _jsx(X, { className: "w-4 h-4" }) })] }), _jsxs("div", { className: "flex-1 overflow-y-auto p-4 space-y-4", children: [messages.map((msg, i) => {
                                const isAssistant = msg.role === "assistant";
                                return (_jsxs("div", { className: `flex items-end gap-2 ${isAssistant ? "justify-start" : "justify-end"}`, children: [isAssistant && (_jsx("div", { className: "w-6 h-6 rounded-full bg-green-500/10 border border-green-500/20 flex items-center justify-center flex-shrink-0", children: _jsx(Image, { src: "/greenloop-logo.webp", alt: "", width: 538, height: 469, className: "h-5 w-5 object-contain" }) })), _jsx("div", { className: `p-3 rounded-2xl text-xs max-w-[80%] leading-relaxed ${isAssistant
                                                ? "bg-neutral-900 border border-neutral-800 text-neutral-200 rounded-bl-none"
                                                : "bg-green-600 text-white font-medium shadow-md rounded-br-none"}`, children: msg.text })] }, i));
                            }), typing && (_jsxs("div", { className: "flex items-end gap-2 justify-start", children: [_jsx("div", { className: "w-6 h-6 rounded-full bg-green-500/10 border border-green-500/20 flex items-center justify-center flex-shrink-0", children: _jsx(Image, { src: "/greenloop-logo.webp", alt: "", width: 538, height: 469, className: "h-5 w-5 object-contain" }) }), _jsxs("div", { className: "bg-neutral-900 border border-neutral-800 text-neutral-400 p-3 rounded-2xl rounded-bl-none text-xs flex gap-1 items-center", children: [_jsx("span", { className: "w-1.5 h-1.5 bg-neutral-500 rounded-full animate-bounce" }), _jsx("span", { className: "w-1.5 h-1.5 bg-neutral-500 rounded-full animate-bounce [animation-delay:0.2s]" }), _jsx("span", { className: "w-1.5 h-1.5 bg-neutral-500 rounded-full animate-bounce [animation-delay:0.4s]" })] })] })), _jsx("div", { ref: bottomRef })] }), _jsx("div", { className: "p-3 border-t border-neutral-800 bg-neutral-950 rounded-b-2xl flex-shrink-0", children: _jsxs("form", { onSubmit: handleSend, className: "flex gap-2", children: [_jsx("input", { type: "text", value: inputVal, onChange: (e) => setInputVal(e.target.value), placeholder: "Type a message...", className: "flex-1 bg-neutral-900 border border-neutral-800 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-green-500 transition-colors" }), _jsx("button", { type: "submit", className: "bg-green-600 hover:bg-green-500 w-10 h-10 rounded-xl flex items-center justify-center text-white transition-colors", children: _jsx(Send, { className: "w-4 h-4" }) })] }) })] })] }));
}
