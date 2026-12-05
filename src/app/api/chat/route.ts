import { NextResponse } from "next/server";
import { GoogleGenerativeAI } from "@google/generative-ai";

type ChatMessage = {
  role: "user" | "assistant";
  text: string;
};

const SYSTEM_PROMPT = `You are GreenLoop's AI Eco Assistant. You help households, businesses, recyclers, and NGOs with:
- Waste sorting & categorization (Plastics #1-#7, Paper & Cardboard, Metals, E-Waste, Glass, Organic Compostable)
- Preparing materials for collection (cleaning, separating, contamination avoidance)
- Estimated recycling rates in India (INR/kg), Green Coins rewards, and CO2 offset calculations
- Navigating GreenLoop features: AI Scanner (/scan), Resource Marketplace (/marketplace), Pickup Logistics (/pickup), and ESG Analytics (/analytics)

Keep responses concise, practical, accurate, and formatted cleanly in plain text or simple bullet points.`;

function getFallbackReply(userMessage: string): string {
  const msg = userMessage.toLowerCase();
  if (msg.includes("plastic") || msg.includes("pet") || msg.includes("hdpe")) {
    return "Plastics #1 (PET bottles) and #2 (HDPE jugs/drums) have the highest demand on GreenLoop (~₹21.5/kg average). Rinse containers, remove caps if different resin, and flatten them before scheduling a pickup.";
  }
  if (msg.includes("metal") || msg.includes("aluminum") || msg.includes("copper") || msg.includes("iron") || msg.includes("steel")) {
    return "Clean metals yield strong returns (average ~₹67.5/kg; copper wire and aluminum cans are highest). Recycling aluminum saves ~95% of the energy needed for virgin production.";
  }
  if (msg.includes("paper") || msg.includes("cardboard")) {
    return "Clean corrugated cardboard and office paper average ~₹12/kg. Keep paper dry and free of grease/food residue (avoid oily pizza boxes), as contamination weakens recycled fibers.";
  }
  if (msg.includes("e-waste") || msg.includes("ewaste") || msg.includes("battery") || msg.includes("laptop") || msg.includes("phone")) {
    return "E-waste averages ~₹115/kg and requires certified handling to prevent heavy metal leaching. List bulk electronics on the GreenLoop Marketplace or scan individual items on the AI Scanner page.";
  }
  if (msg.includes("glass")) {
    return "Clear and green glass bottles are 100% endlessly recyclable (~₹6.5/kg). Rinse jars and separate broken glass safely in a labeled box before pickup.";
  }
  if (msg.includes("coin") || msg.includes("reward") || msg.includes("redeem")) {
    return "You earn Green Coins (GC) whenever you scan items, schedule pickups, or claim/sell feedstock on the Marketplace. Redeem your GC balance on the Profile & Rewards page for gift vouchers or cash transfers.";
  }
  if (msg.includes("pickup") || msg.includes("schedule") || msg.includes("track")) {
    return "You can book a collector pickup on the Pickups page (/pickup). Enter or auto-detect your location to match with the nearest regional agency and calculate the route.";
  }
  return "I can help with waste sorting, recyclability prep, Indian scrap rates, CO2 savings estimates, and GreenLoop pickups. Tell me what material you're recycling and its approximate weight!";
}

async function callGemini(apiKey: string, history: ChatMessage[], latestUserMessage: string): Promise<string | null> {
  const genAI = new GoogleGenerativeAI(apiKey);
  const modelsToTry = ["gemini-3.8-flash", "gemini-flash-latest", "gemini-flash-lite-latest", "gemini-3.5-flash"];

  const recentHistory = history
    .slice(-8)
    .map((m) => `${m.role === "user" ? "User" : "Assistant"}: ${m.text}`)
    .join("\n");

  const fullPrompt = `${SYSTEM_PROMPT}\n\nConversation so far:\n${recentHistory}\n\nUser: ${latestUserMessage}\nAssistant:`;

  for (const modelName of modelsToTry) {
    try {
      const model = genAI.getGenerativeModel({ model: modelName });
      const result = await model.generateContent(fullPrompt);
      const text = result.response.text()?.trim();
      if (text) return text;
    } catch (err) {
      console.error(`Gemini chat failed for ${modelName}:`, err);
    }
  }
  return null;
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const message: string = (body.message || "").trim();
    const history: ChatMessage[] = Array.isArray(body.messages) ? body.messages : [];

    if (!message) {
      return NextResponse.json({ error: "Message is required" }, { status: 400 });
    }

    const geminiKey = process.env.GEMINI_API_KEY;
    if (geminiKey && geminiKey !== "YOUR_GEMINI_API_KEY") {
      const aiReply = await callGemini(geminiKey, history, message);
      if (aiReply) {
        return NextResponse.json({ success: true, reply: aiReply, source: "gemini" });
      }
    }

    return NextResponse.json({
      success: true,
      reply: getFallbackReply(message),
      source: "fallback",
    });
  } catch (error: any) {
    console.error("Chat API error:", error);
    return NextResponse.json({ error: error.message || "Failed to process chat message" }, { status: 500 });
  }
}
