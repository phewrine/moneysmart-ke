import { NextResponse } from 'next/server';

// Simple password authentication (for production, use proper auth like NextAuth)
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || 'admin123';

export async function POST(request) {
  try {
    const { password } = await request.json();
    
    if (password === ADMIN_PASSWORD) {
      return NextResponse.json({
        success: true,
        message: 'Login successful',
        token: 'admin-authenticated', // In production, use JWT
      });
    } else {
      return NextResponse.json(
        { success: false, error: 'Invalid password' },
        { status: 401 }
      );
    }
  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'Login failed' },
      { status: 500 }
    );
  }
}