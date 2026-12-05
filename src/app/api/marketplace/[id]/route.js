import { NextResponse } from "next/server";
import connectToDatabase from "@/lib/db";
import MarketplaceItem from "@/models/MarketplaceItem";
export async function PATCH(request, { params }) {
    try {
        await connectToDatabase();
        const { id } = await params;
        const body = await request.json();
        const updatedItem = await MarketplaceItem.findByIdAndUpdate(id, body, { new: true });
        if (!updatedItem) {
            return NextResponse.json({ success: false, error: "Item not found" }, { status: 404 });
        }
        return NextResponse.json({ success: true, data: updatedItem });
    }
    catch (error) {
        return NextResponse.json({ success: false, error: error.message }, { status: 500 });
    }
}
export async function DELETE(request, { params }) {
    try {
        await connectToDatabase();
        const { id } = await params;
        const deletedItem = await MarketplaceItem.findByIdAndDelete(id);
        if (!deletedItem) {
            return NextResponse.json({ success: false, error: "Item not found" }, { status: 404 });
        }
        return NextResponse.json({ success: true, data: {} });
    }
    catch (error) {
        return NextResponse.json({ success: false, error: error.message }, { status: 500 });
    }
}
