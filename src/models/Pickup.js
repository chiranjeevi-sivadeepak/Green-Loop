import { Schema, model, models } from 'mongoose';
const PickupSchema = new Schema({
    category: { type: String, required: true },
    date: { type: String, required: true },
    time: { type: String, required: true },
    address: { type: String, required: true },
    status: { type: String, enum: ['Pending', 'Confirmed', 'Completed'], default: 'Confirmed' },
    marketplaceItemId: { type: Schema.Types.ObjectId, ref: 'MarketplaceItem', required: false },
    createdAt: { type: Date, default: Date.now }
});
const Pickup = models.Pickup || model('Pickup', PickupSchema);
export default Pickup;
