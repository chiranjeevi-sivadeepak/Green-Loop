import { Schema, model, models } from 'mongoose';
const UserSchema = new Schema({
    name: {
        type: String,
        required: [true, 'Name is required'],
    },
    email: {
        type: String,
        required: [true, 'Email is required'],
        unique: true,
    },
    password: {
        type: String,
        required: false, // Optional because of Google OAuth login
    },
    role: {
        type: String,
        enum: ['Household', 'Business', 'Recycler', 'NGO', 'Admin'],
        default: 'Household',
    },
    createdAt: {
        type: Date,
        default: Date.now,
    },
    walletBalance: {
        type: Number,
        default: 2450,
    },
    carbonOffset: {
        type: Number,
        default: 48.5,
    },
    status: {
        type: String,
        enum: ['Active', 'Pending Verification'],
        default: 'Active',
    },
    otpCode: {
        type: String,
        default: null,
    },
    otpExpires: {
        type: Date,
        default: null,
    }
});
const User = models.User || model('User', UserSchema);
export default User;
