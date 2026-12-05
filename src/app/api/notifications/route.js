import { NextResponse } from "next/server";
import connectToDatabase from "@/lib/db";
import NotificationModel from "@/models/Notification";
export async function GET() {
    try {
        await connectToDatabase();
        const items = await NotificationModel.find({}).sort({ date: -1 }).limit(20);
        return NextResponse.json({ success: true, data: items });
    }
    catch (error) {
        return NextResponse.json({ success: false, error: error.message }, { status: 500 });
    }
}
export async function POST(request) {
    try {
        await connectToDatabase();
        const body = await request.json();
        const newItem = await NotificationModel.create(body);
        return NextResponse.json({ success: true, data: newItem }, { status: 201 });
    }
    catch (error) {
        return NextResponse.json({ success: false, error: error.message }, { status: 500 });
    }
}
