import { NextResponse } from 'next/server';
import connectToDatabase from '@/lib/db';
import User from '@/models/User';
import bcrypt from 'bcryptjs';
export async function POST(req) {
    try {
        await connectToDatabase();
        const { email, password } = await req.json();
        if (!email || !password) {
            return NextResponse.json({ error: 'Email and password are required' }, { status: 400 });
        }
        const user = await User.findOne({ email });
        if (!user) {
            return NextResponse.json({ error: 'User not found. Please register first.' }, { status: 404 });
        }
        // Google logins don't have passwords set
        if (!user.password) {
            return NextResponse.json({ error: 'Please sign in with Google' }, { status: 400 });
        }
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return NextResponse.json({ error: 'Invalid credentials' }, { status: 400 });
        }
        const sessionUser = {
            id: user._id,
            name: user.name,
            email: user.email,
            role: user.role
        };
        const response = NextResponse.json({
            success: true,
            message: 'Logged in successfully!',
            user: sessionUser
        });
        response.cookies.set('greenloop-user', JSON.stringify(sessionUser), {
            path: '/',
            maxAge: 60 * 60 * 24 * 7, // 1 week
            httpOnly: false,
        });
        return response;
    }
    catch (error) {
        console.error('Login error:', error);
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}
