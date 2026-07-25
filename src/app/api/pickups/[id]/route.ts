import { NextResponse } from "next/server";
import connectToDatabase from "@/lib/db";
import Pickup from "@/models/Pickup";

export async function DELETE(request: Request, { params }: { params: { id: string } }) {
  try {
    await connectToDatabase();
    const deletedItem = await Pickup.findByIdAndDelete(params.id);
    if (!deletedItem) {
      return NextResponse.json({ success: false, error: "Pickup not found" }, { status: 404 });
    }
    return NextResponse.json({ success: true, data: deletedItem });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
