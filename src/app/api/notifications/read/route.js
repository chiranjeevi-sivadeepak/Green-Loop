import { NextResponse } from "next/server";
import connectToDatabase from "@/lib/db";
import NotificationModel from "@/models/Notification";
export async function PATCH() {
    try {
        await connectToDatabase();
        await NotificationModel.updateMany({ read: false }, { read: true });
        return NextResponse.json({ success: true });
    }
    catch (error) {
        return NextResponse.json({ success: false, error: error.message }, { status: 500 });
    }
}
