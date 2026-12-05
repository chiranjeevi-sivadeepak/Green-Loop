import { NextResponse } from "next/server";
import connectToDatabase from "@/lib/db";
import User from "@/models/User";
import MarketplaceItem from "@/models/MarketplaceItem";
import Pickup from "@/models/Pickup";
export async function GET() {
    try {
        await connectToDatabase();
        const [users, listings, pickupCount] = await Promise.all([
            User.find({}, { password: 0, otpCode: 0, otpExpires: 0 }).sort({ createdAt: -1 }).limit(50).lean(),
            MarketplaceItem.find({}).sort({ createdAt: -1 }).limit(50).lean(),
            Pickup.countDocuments(),
        ]);
        return NextResponse.json({
            success: true,
            stats: {
                totalUsers: await User.countDocuments(),
                totalListings: await MarketplaceItem.countDocuments(),
                totalPickups: pickupCount,
            },
            users,
            listings,
        });
    }
    catch (error) {
        return NextResponse.json({ success: false, error: error.message }, { status: 500 });
    }
}
export async function PATCH(request) {
    try {
        await connectToDatabase();
        const { action, id, status } = await request.json();
        if (action === "verifyUser") {
            const updated = await User.findByIdAndUpdate(id, { status: status || "Active" }, { new: true, projection: { password: 0, otpCode: 0, otpExpires: 0 } });
            if (!updated) {
                return NextResponse.json({ success: false, error: "User not found" }, { status: 404 });
            }
            return NextResponse.json({ success: true, data: updated });
        }
        if (action === "updateListing") {
            const updated = await MarketplaceItem.findByIdAndUpdate(id, { status: status || "Available" }, { new: true });
            if (!updated) {
                return NextResponse.json({ success: false, error: "Listing not found" }, { status: 404 });
            }
            return NextResponse.json({ success: true, data: updated });
        }
        return NextResponse.json({ success: false, error: "Invalid action" }, { status: 400 });
    }
    catch (error) {
        return NextResponse.json({ success: false, error: error.message }, { status: 500 });
    }
}
