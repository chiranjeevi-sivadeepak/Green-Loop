import { NextResponse } from "next/server";
import { createHuggingFaceCompletion, HuggingFaceError, } from "@/lib/huggingface";
export const maxDuration = 60;
const SCAN_PROMPT = `You are a careful recycling-material vision assistant. Inspect the image itself, not its filename.
If there is no clearly identifiable recyclable or compostable waste item, return {"isWaste":false,"errorMsg":"Describe briefly why no recyclable waste item could be identified."}.
For a clearly identifiable item, return one JSON object with exactly these fields:
{
  "isWaste": true,
  "name": "Specific visible item",
  "material": "Likely material, including resin code when identifiable",
  "recyclabilityPercent": 0,
  "estimatedWeightGrams": 0,
  "estimatedOffsetKg": 0,
  "estimatedCoins": 0,
  "advice": "Practical preparation advice in 1-2 sentences"
}
Use numeric values for the four estimates. Estimate weight only from visible scale and state uncertainty in the advice; never imply an image can measure weight exactly. Do not invent details that cannot be seen. Use conservative estimates, recyclability from 0 to 100, weight in grams, offset in kg, and coins from 0 to 1000.`;
function parseJsonResponse(text) {
    const cleaned = text
        .replace(/^```(?:json)?\s*/i, "")
        .replace(/\s*```$/, "")
        .trim();
    const start = cleaned.indexOf("{");
    const end = cleaned.lastIndexOf("}");
    if (start < 0 || end < start) {
        throw new Error("The AI returned an unreadable result. Please try another image.");
    }
    try {
        return JSON.parse(cleaned.slice(start, end + 1));
    }
    catch {
        throw new Error("The AI returned an unreadable result. Please try another image.");
    }
}
function isRecord(value) {
    return typeof value === "object" && value !== null && !Array.isArray(value);
}
function getTextField(value, key, maxLength) {
    if (!isRecord(value) || !(key in value))
        return null;
    const field = value[key];
    return typeof field === "string" && field.trim()
        ? field.trim().slice(0, maxLength)
        : null;
}
function getEstimate(value, key, min, max) {
    if (!isRecord(value) || !(key in value))
        return null;
    const estimate = value[key];
    return typeof estimate === "number" && Number.isFinite(estimate) && estimate >= min && estimate <= max
        ? estimate
        : null;
}
function normalizeScanResult(value) {
    if (!isRecord(value) || typeof value.isWaste !== "boolean") {
        throw new Error("The AI returned an invalid result. Please try another image.");
    }
    if (!value.isWaste) {
        return {
            isWaste: false,
            errorMsg: getTextField(value, "errorMsg", 300) || "No recyclable waste item could be identified in this image.",
        };
    }
    const name = getTextField(value, "name", 100);
    const material = getTextField(value, "material", 100);
    const advice = getTextField(value, "advice", 500);
    const recyclability = getEstimate(value, "recyclabilityPercent", 0, 100);
    const weightGrams = getEstimate(value, "estimatedWeightGrams", 1, 1000000);
    const offsetKg = getEstimate(value, "estimatedOffsetKg", 0, 1000);
    const coins = getEstimate(value, "estimatedCoins", 0, 1000);
    if (!name ||
        !material ||
        !advice ||
        recyclability === null ||
        weightGrams === null ||
        offsetKg === null ||
        coins === null) {
        throw new Error("The AI returned incomplete estimates. Please try another image.");
    }
    const weight = weightGrams >= 1000
        ? `${(weightGrams / 1000).toFixed(2)} kg`
        : `${Math.round(weightGrams)} g`;
    return {
        isWaste: true,
        name,
        material,
        recyclability: `${Math.round(recyclability)}%`,
        weight,
        offset: `${offsetKg.toFixed(2)} kg CO₂`,
        coins: `+${Math.round(coins)} Green Coins`,
        advice,
    };
}
export async function POST(req) {
    try {
        const body = await req.json();
        if (typeof body !== "object" || body === null || !("image" in body) || typeof body.image !== "string") {
            return NextResponse.json({ error: "No image data provided." }, { status: 400 });
        }
        const image = body.image;
        if (image.length > 4000000) {
            return NextResponse.json({ error: "Image is too large to analyze. Please upload a smaller image." }, { status: 413 });
        }
        const imageMatch = image.match(/^data:(image\/(?:jpeg|png|webp));base64,([A-Za-z0-9+/]+={0,2})$/i);
        if (!imageMatch) {
            return NextResponse.json({ error: "Please upload a valid JPG, PNG, or WebP image." }, { status: 400 });
        }
        const userContent = [
            { type: "text", text: SCAN_PROMPT },
            { type: "image_url", image_url: { url: image } },
        ];
        const response = await createHuggingFaceCompletion({
            model: process.env.HF_VISION_MODEL || "Qwen/Qwen3-VL-8B-Instruct",
            messages: [{ role: "user", content: userContent }],
            maxTokens: 500,
            temperature: 0.1,
            jsonMode: true,
        });
        return NextResponse.json(normalizeScanResult(parseJsonResponse(response)));
    }
    catch (error) {
        console.error("Scan API error:", error);
        if (error instanceof HuggingFaceError) {
            const status = error.status >= 400 && error.status < 500 ? error.status : 502;
            return NextResponse.json({ error: error.message }, { status });
        }
        const message = error instanceof Error ? error.message : "Image analysis failed. Please try again.";
        return NextResponse.json({ error: message }, { status: 502 });
    }
}
