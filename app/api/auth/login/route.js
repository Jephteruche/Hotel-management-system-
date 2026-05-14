import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { verifyPassword, signToken } from '@/lib/auth';
import { cookies } from 'next/headers';

export async function POST(request) {
  try {
    const { mode, staffId, email, name, password } = await request.json();

    if (!password) {
      return NextResponse.json({ error: 'Password is required' }, { status: 400 });
    }

    let user = null;

    if (mode === 'admin') {
      // Admin login: staffId + name + password
      if (!staffId || !name) {
        return NextResponse.json({ error: 'Staff ID and name are required' }, { status: 400 });
      }
      user = await prisma.user.findUnique({ where: { staffId } });

      if (!user) {
        return NextResponse.json({ error: 'Invalid Staff ID or credentials' }, { status: 401 });
      }

      // Name must match (case-insensitive)
      if (user.name.toLowerCase().trim() !== name.toLowerCase().trim()) {
        return NextResponse.json({ error: 'Name does not match Staff ID' }, { status: 401 });
      }

      if (!['ADMIN', 'MANAGER', 'RECEPTIONIST'].includes(user.role)) {
        return NextResponse.json({ error: 'Access denied. Staff account required.' }, { status: 403 });
      }
    } else {
      // Guest login: email + password
      if (!email) {
        return NextResponse.json({ error: 'Email is required' }, { status: 400 });
      }
      user = await prisma.user.findUnique({ where: { email } });

      if (!user) {
        return NextResponse.json({ error: 'Invalid email or password' }, { status: 401 });
      }

      if (user.role !== 'GUEST') {
        return NextResponse.json({ error: 'Please use the Staff login tab' }, { status: 403 });
      }
    }

    const isValid = await verifyPassword(password, user.password);
    if (!isValid) {
      return NextResponse.json({ error: 'Invalid credentials' }, { status: 401 });
    }

    const token = await signToken({
      id: user.id,
      email: user.email,
      role: user.role,
      name: user.name,
      staffId: user.staffId || null,
    });

    const cookieStore = await cookies();
    cookieStore.set({
      name: 'auth_token',
      value: token,
      httpOnly: true,
      path: '/',
      secure: process.env.NODE_ENV === 'production',
      maxAge: 60 * 60 * 24,
    });

    return NextResponse.json({
      success: true,
      user: { id: user.id, email: user.email, name: user.name, role: user.role, staffId: user.staffId },
    });
  } catch (error) {
    console.error('Login error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
