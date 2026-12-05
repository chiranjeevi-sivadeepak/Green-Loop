import { NextResponse } from "next/server";
import connectToDatabase from "@/lib/db";
import mongoose from "mongoose";
export async function GET() {
    try {
        await connectToDatabase();
        // Check connection state
        const state = mongoose.connection.readyState;
        const stateMap = {
            0: "disconnected",
            1: "connected",
            2: "connecting",
            3: "disconnecting"
        };
        return NextResponse.json({
            status: "success",
            message: "Successfully connected to MongoDB!",
            connectionState: stateMap[state]
        });
    }
    catch (error) {
        console.error("Database connection failed:", error);
        return NextResponse.json({
            status: "error",
            message: "Failed to connect to MongoDB",
            error: error.message
        }, { status: 500 });
    }
}
