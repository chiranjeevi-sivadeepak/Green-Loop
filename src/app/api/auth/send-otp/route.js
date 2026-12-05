import { NextResponse } from 'next/server';
import connectToDatabase from '@/lib/db';
import User from '@/models/User';
export async function POST(req) {
    try {
        await connectToDatabase();
        const { email, name, role, isRegister } = await req.json();
        if (!email) {
            return NextResponse.json({ error: 'Email is required' }, { status: 400 });
        }
        let user = await User.findOne({ email });
        if (isRegister) {
            if (user) {
                return NextResponse.json({ error: 'User already exists. Please login instead.' }, { status: 400 });
            }
            if (!name || !role) {
                return NextResponse.json({ error: 'Name and Role are required for registration' }, { status: 400 });
            }
            user = new User({ email, name, role });
        }
        else {
            if (!user) {
                return NextResponse.json({ error: 'User not found. Please register first.' }, { status: 404 });
            }
        }
        // Generate 6-digit OTP code
        const otp = Math.floor(100000 + Math.random() * 900000).toString();
        const otpExpires = new Date(Date.now() + 10 * 60 * 1000); // 10 minutes from now
        user.otpCode = otp;
        user.otpExpires = otpExpires;
        await user.save();
        // In a real application, you would send this OTP via NodeMailer, Twilio, SendGrid, etc.
        // For local development, we print it to the console and return it in the response so the user can easily see/copy it.
        console.log(`[GreenLoop AUTH] OTP for ${email}: ${otp}`);
        return NextResponse.json({
            success: true,
            message: 'OTP sent successfully!',
            // Exposing OTP for easy testing on localhost development
            otp: otp
        });
    }
    catch (error) {
        console.error('Error sending OTP:', error);
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}
