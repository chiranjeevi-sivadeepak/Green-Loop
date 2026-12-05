import { NextResponse } from 'next/server';
import connectToDatabase from '@/lib/db';
import User from '@/models/User';
import bcrypt from 'bcryptjs';
export async function POST(req) {
    try {
        await connectToDatabase();
        const { name, email, password, role } = await req.json();
        if (!name || !email || !password || !role) {
            return NextResponse.json({ error: 'All fields are required' }, { status: 400 });
        }
        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return NextResponse.json({ error: 'Email already registered' }, { status: 400 });
        }
        const hashedPassword = await bcrypt.hash(password, 10);
        const newUser = new User({
            name,
            email,
            password: hashedPassword,
            role
        });
        await newUser.save();
        const sessionUser = {
            id: newUser._id,
            name: newUser.name,
            email: newUser.email,
            role: newUser.role
        };
        const response = NextResponse.json({
            success: true,
            message: 'Account created successfully!',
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
        console.error('Registration error:', error);
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}
