import { Schema, model, models } from 'mongoose';
const MarketplaceItemSchema = new Schema({
    name: { type: String, required: true },
    category: { type: String, required: true },
    weight: { type: String, required: true },
    location: { type: String, required: true },
    price: { type: String, required: true },
    image: { type: String, required: true },
    seller: { type: String, required: true },
    type: { type: String, enum: ['Sell', 'Donate'], required: true },
    status: { type: String, enum: ['Available', 'Unavailable'], default: 'Available' },
    createdAt: { type: Date, default: Date.now }
});
// Since Next.js API routes may rebuild often in dev, we use models.MarketplaceItem || model(...)
const MarketplaceItem = models.MarketplaceItem || model('MarketplaceItem', MarketplaceItemSchema);
export default MarketplaceItem;
