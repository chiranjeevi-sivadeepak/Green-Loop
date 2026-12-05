import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { AppProvider } from "@/context/AppContext";
import ChatWidget from "@/components/ui/ChatWidget";
const geistSans = Geist({
    variable: "--font-geist-sans",
    subsets: ["latin"],
});
const geistMono = Geist_Mono({
    variable: "--font-geist-mono",
    subsets: ["latin"],
});
export const metadata = {
    title: "GreenLoop — Circular Waste & Recycling Ecosystem",
    description: "AI-powered waste scanning, circular feedstock marketplace, eco-logistics, and verified ESG analytics.",
};
export default function RootLayout({ children, }) {
    return (_jsx("html", { lang: "en", className: `${geistSans.variable} ${geistMono.variable} h-full antialiased`, children: _jsx("body", { className: "min-h-full flex flex-col", children: _jsx("div", { className: "relative z-10 flex min-h-screen flex-col flex-1", children: _jsxs(AppProvider, { children: [children, _jsx(ChatWidget, {})] }) }) }) }));
}
