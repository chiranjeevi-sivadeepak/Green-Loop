import { NextResponse } from "next/server";
import connectToDatabase from "@/lib/db";
import MarketplaceItem from "@/models/MarketplaceItem";
const LEGACY_IMAGE_MAP = {
    "/office_paper.png": "/items/office_paper.jpg",
    "/ewaste.png": "/items/ewaste.jpg",
    "/glass_bottles.png": "/items/glass.jpg",
    "/scrap_metal.png": "/items/steel.jpg",
    "/copper_wire.png": "/items/copper.jpg",
    "/organic_compost.png": "/items/compost.jpg",
    "/mixed_textiles.png": "/items/plastics.jpg",
};
export async function GET() {
    try {
        await connectToDatabase();
        // Auto-seed if empty
        const count = await MarketplaceItem.countDocuments();
        if (count === 0) {
            const defaultItems = [
                {
                    name: "HDPE Plastic Drums",
                    category: "Plastics",
                    weight: "150 kg",
                    location: "Industrial Park, Block A",
                    price: "₹4,500",
                    image: "/plastic_drums.png",
                    seller: "EcoTech Manufacturing",
                    type: "Sell"
                },
                {
                    name: "Sorted Cardboard Scraps",
                    category: "Paper",
                    weight: "85 kg",
                    location: "Downtown Market Hub",
                    price: "₹850",
                    image: "/cardboard_scraps.png",
                    seller: "Retail Mall Mgmt",
                    type: "Sell"
                },
                {
                    name: "Mixed Office Paper Waste",
                    category: "Paper",
                    weight: "30 kg",
                    location: "Tech Park, Tower 2",
                    price: "Free (Donation)",
                    image: "/items/office_paper.jpg",
                    seller: "Startup Inc",
                    type: "Donate"
                },
                {
                    name: "Assorted E-Waste Components",
                    category: "E-Waste",
                    weight: "210 kg",
                    location: "Tech Park, Tower 5",
                    price: "₹18,000",
                    image: "/items/ewaste.jpg",
                    seller: "Global Tech Solutions",
                    type: "Sell"
                },
                {
                    name: "Sorted Glass Bottles (Clear & Green)",
                    category: "Glass",
                    weight: "450 kg",
                    location: "Brewery District, Zone 3",
                    price: "₹3,200",
                    image: "/items/glass.jpg",
                    seller: "City Beverages",
                    type: "Sell"
                },
                {
                    name: "Heavy Scrap Metal Parts",
                    category: "Metal",
                    weight: "800 kg",
                    location: "Industrial Estate, Sector 9",
                    price: "₹35,000",
                    image: "/items/steel.jpg",
                    seller: "Ironworks Ltd.",
                    type: "Sell"
                },
                {
                    name: "Clean Copper Wire Scrap",
                    category: "Metal",
                    weight: "45 kg",
                    location: "Electronic City, Phase 1",
                    price: "₹22,500",
                    image: "/items/copper.jpg",
                    seller: "Circuit Assemblers",
                    type: "Sell"
                },
                {
                    name: "Surplus Organic Compost",
                    category: "Organic",
                    weight: "150 kg",
                    location: "Greenbelt Farms",
                    price: "Free (Donation)",
                    image: "/items/compost.jpg",
                    seller: "Community Gardens",
                    type: "Donate"
                }
            ];
            await MarketplaceItem.insertMany(defaultItems);
        }
        const items = await MarketplaceItem.find({}).sort({ createdAt: -1 }).lean();
        const normalizedItems = items.map((item) => ({
            ...item,
            image: LEGACY_IMAGE_MAP[item.image] || item.image,
        }));
        return NextResponse.json({ success: true, data: normalizedItems });
    }
    catch (error) {
        return NextResponse.json({ success: false, error: error.message }, { status: 500 });
    }
}
export async function POST(request) {
    try {
        await connectToDatabase();
        const body = await request.json();
        const newItem = await MarketplaceItem.create(body);
        return NextResponse.json({ success: true, data: newItem }, { status: 201 });
    }
    catch (error) {
        return NextResponse.json({ success: false, error: error.message }, { status: 500 });
    }
}
