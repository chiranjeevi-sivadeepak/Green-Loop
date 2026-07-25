import { NextResponse } from 'next/server';
import connectToDatabase from '@/lib/db';
import User from '@/models/User';

// Helper to decode JWT payload without external library for simplicity and robustness
function decodeJWT(token: string) {
  try {
    const base64Url = token.split('.')[1];
    const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
    const jsonPayload = decodeURIComponent(
      atob(base64)
        .split('')
        .map((c) => '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2))
        .join('')
    );
    return JSON.parse(jsonPayload);
  } catch (e) {
    return null;
  }
}

export async function POST(req: Request) {
  try {
    await connectToDatabase();
    const body = await req.json();
    
    let email = "";
    let name = "";
    let imageUrl = "";

    // If it's a real Google ID Token (credential JWT)
    if (body.credential) {
      const payload = decodeJWT(body.credential);
      if (payload) {
        email = payload.email;
        name = payload.name || payload.given_name || "Google User";
        imageUrl = payload.picture || "";
      } else {
        return NextResponse.json({ error: 'Invalid Google credential token' }, { status: 400 });
      }
    } else {
      // Fallback/mock support for development/testing
      email = body.email;
      name = body.name || "Google User";
      imageUrl = body.imageUrl || "https://i.pravatar.cc/100?img=11";
    }

    if (!email) {
      return NextResponse.json({ error: 'Email is required' }, { status: 400 });
    }

    let user = await User.findOne({ email });

    // Auto register if user doesn't exist yet
    if (!user) {
      user = new User({
        email,
        name,
        role: 'Household' // Default role
      });
      await user.save();
    } else if (name && user.name !== name && name !== "Google User") {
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
  } catch (error: any) {
    console.error('Google login error:', error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
