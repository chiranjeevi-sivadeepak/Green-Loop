import mongoose from "mongoose";
const MONGODB_URI = process.env.MONGODB_URI;
if (!MONGODB_URI) {
    throw new Error("Please define the MONGODB_URI environment variable inside .env.local");
}
/**
 * Global is used here to maintain a cached connection across hot reloads
 * in development. This prevents connections growing exponentially
 * during API Route usage.
 */
let cached = global.mongoose;
if (!cached) {
    cached = global.mongoose = { conn: null, promise: null };
}
async function connectToDatabase() {
    if (cached.conn) {
        console.log("Using cached MongoDB connection");
        return cached.conn;
    }
    if (!cached.promise) {
        const opts = {
            bufferCommands: false,
            serverSelectionTimeoutMS: 10000,
        };
        console.log("Creating new MongoDB connection...");
        cached.promise = mongoose.connect(MONGODB_URI, opts).catch(async (err) => {
            console.warn("Initial MongoDB connection attempt failed, retrying once...", err?.message || err);
            return mongoose.connect(MONGODB_URI, opts);
        }).then((mongooseInstance) => {
            console.log("Successfully connected to MongoDB");
            return mongooseInstance;
        });
    }
    try {
        cached.conn = await cached.promise;
    }
    catch (e) {
        cached.promise = null;
        throw e;
    }
    return cached.conn;
}
export default connectToDatabase;
