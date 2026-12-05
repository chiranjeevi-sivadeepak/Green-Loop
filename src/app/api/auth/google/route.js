import { NextResponse } from 'next/server';
import { OAuth2Client } from 'google-auth-library';
import connectToDatabase from '@/lib/db';
import User from '@/models/User';
const googleClient = new OAuth2Client();
const allowedRoles = ['Household', 'Business', 'Recycler', 'NGO'];
export async function POST(req) {
    try {
        const body = await req.json();
        const clientId = process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID;
        const credential = body.credential;
        if (!clientId) {
            return NextResponse.json({ error: 'Google sign-in is not configured' }, { status: 503 });
        }
        if (typeof credential !== 'string' || !credential) {
            return NextResponse.json({ error: 'Google credential is required' }, { status: 400 });
        }
        let payload;
        try {
            const ticket = await googleClient.verifyIdToken({ idToken: credential, audience: clientId });
            payload = ticket.getPayload();
        }
        catch (error) {
            console.error('Google ID token verification failed:', error);
            return NextResponse.json({ error: 'Google credential is invalid or expired' }, { status: 401 });
        }
        if (!payload?.email || payload.email_verified !== true) {
            return NextResponse.json({ error: 'A verified Google email is required' }, { status: 401 });
        }
        await connectToDatabase();
        const email = payload.email;
        const name = payload.name || payload.given_name || 'Google User';
        const imageUrl = payload.picture || '';
        const requestedRole = body.role;
        const role = allowedRoles.find((allowedRole) => allowedRole === requestedRole) || 'Household';
        let user = await User.findOne({ email });
        if (!user) {
            user = new User({
                email,
                name,
                role
            });
            await user.save();
        }
        else if (name && user.name !== name && name !== "Google User") {
            user.name = name;
            await user.save();
        }
        const sessionUser = {
            id: user._id,
            name: user.name || name,
            email: user.email,
            role: user.role,
            imageUrl
        };
        const response = NextResponse.json({
            success: true,
            message: 'Google login successful!',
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
        console.error('Google login error:', error);
        const message = error instanceof Error ? error.message : 'Google sign-in failed';
        return NextResponse.json({ error: message }, { status: 500 });
    }
}
