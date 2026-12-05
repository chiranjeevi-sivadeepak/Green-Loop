import { NextResponse } from "next/server";
import { createHuggingFaceCompletion, HuggingFaceError } from "@/lib/huggingface";
export const maxDuration = 60;
const SYSTEM_PROMPT = `You are GreenLoop's AI Eco Assistant. You help households, businesses, recyclers, and NGOs with:
- Waste sorting & categorization (Plastics #1-#7, Paper & Cardboard, Metals, E-Waste, Glass, Organic Compostable)
- Preparing materials for collection (cleaning, separating, contamination avoidance)
- Estimated recycling rates in India (INR/kg), Green Coins rewards, and CO2 offset calculations
- Navigating GreenLoop features: AI Scanner (/scan), Resource Marketplace (/marketplace), Pickup Logistics (/pickup), and ESG Analytics (/analytics)

Keep responses concise, practical, accurate, and formatted cleanly in plain text or simple bullet points.`;
export async function POST(req) {
    try {
        const body = await req.json();
        const message = typeof body.message === "string" ? body.message.trim() : "";
        if (!message) {
            return NextResponse.json({ error: "Message is required" }, { status: 400 });
        }
        if (message.length > 4000) {
            return NextResponse.json({ error: "Please keep messages under 4,000 characters." }, { status: 400 });
        }
        const history = Array.isArray(body.messages)
            ? body.messages
                .filter((entry) => typeof entry === "object" &&
                entry !== null &&
                "role" in entry &&
                "text" in entry &&
                (entry.role === "user" || entry.role === "assistant") &&
                typeof entry.text === "string")
                .slice(-10)
                .map((entry) => ({
                role: entry.role,
                content: entry.text.slice(0, 2000),
            }))
            : [];
        const reply = await createHuggingFaceCompletion({
            model: process.env.HF_CHAT_MODEL || "deepseek-ai/DeepSeek-V4.1-Flash",
            messages: [
                { role: "system", content: SYSTEM_PROMPT },
                ...history,
                { role: "user", content: message },
            ],
            maxTokens: 700,
            temperature: 0.4,
        });
        return NextResponse.json({
            success: true,
            reply,
            source: "huggingface",
        });
    }
    catch (error) {
        console.error("Chat API error:", error);
        if (error instanceof HuggingFaceError) {
            const status = error.status >= 400 && error.status < 500 ? error.status : 502;
            return NextResponse.json({ error: error.message }, { status });
        }
        return NextResponse.json({ error: "Failed to process chat message. Please try again." }, { status: 500 });
    }
}
