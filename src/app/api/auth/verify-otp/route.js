import { NextResponse } from 'next/server';
import connectToDatabase from '@/lib/db';
import User from '@/models/User';
export async function POST(req) {
    try {
        await connectToDatabase();
        const { email, otp } = await req.json();
        if (!email || !otp) {
            return NextResponse.json({ error: 'Email and OTP are required' }, { status: 400 });
        }
        const user = await User.findOne({ email });
        if (!user) {
            return NextResponse.json({ error: 'User not found' }, { status: 404 });
        }
        // Check if OTP is correct and not expired
        if (user.otpCode !== otp) {
            return NextResponse.json({ error: 'Invalid OTP code' }, { status: 400 });
        }
        if (new Date() > new Date(user.otpExpires)) {
            return NextResponse.json({ error: 'OTP has expired' }, { status: 400 });
        }
        // Clear OTP fields upon successful verification
        user.otpCode = null;
        user.otpExpires = null;
        await user.save();
        // Create a mock token or response session
        const sessionUser = {
            id: user._id,
            name: user.name,
            email: user.email,
            role: user.role,
        };
        const response = NextResponse.json({
            success: true,
            message: 'Login successful!',
            user: sessionUser
        });
        // In Next.js, we can set a cookie to persist auth
        response.cookies.set('greenloop-user', JSON.stringify(sessionUser), {
            path: '/',
            maxAge: 60 * 60 * 24 * 7, // 1 week
            httpOnly: false, // accessible by client side to check login
        });
        return response;
    }
    catch (error) {
        console.error('Error verifying OTP:', error);
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}
