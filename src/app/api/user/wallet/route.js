import { NextResponse } from "next/server";
import connectToDatabase from "@/lib/db";
import User from "@/models/User";
export async function GET(request) {
    try {
        const { searchParams } = new URL(request.url);
        const userId = searchParams.get("userId");
        if (!userId)
            return NextResponse.json({ success: false, error: "Missing userId" }, { status: 400 });
        await connectToDatabase();
        const user = await User.findById(userId);
        if (!user)
            return NextResponse.json({ success: false, error: "User not found" }, { status: 404 });
        return NextResponse.json({
            success: true,
            walletBalance: user.walletBalance,
            carbonOffset: user.carbonOffset
        });
    }
    catch (error) {
        return NextResponse.json({ success: false, error: error.message }, { status: 500 });
    }
}
export async function PATCH(request) {
    try {
        await connectToDatabase();
        const { userId, amount, offsetAmount } = await request.json();
        if (!userId)
            return NextResponse.json({ success: false, error: "Missing userId" }, { status: 400 });
        const update = {};
        if (amount !== undefined)
            update.$inc = { ...update.$inc, walletBalance: amount };
        if (offsetAmount !== undefined)
            update.$inc = { ...update.$inc, carbonOffset: offsetAmount };
        const user = await User.findByIdAndUpdate(userId, update, { new: true });
        if (!user)
            return NextResponse.json({ success: false, error: "User not found" }, { status: 404 });
        return NextResponse.json({
            success: true,
            walletBalance: user.walletBalance,
            carbonOffset: user.carbonOffset
        });
    }
    catch (error) {
        return NextResponse.json({ success: false, error: error.message }, { status: 500 });
    }
}
