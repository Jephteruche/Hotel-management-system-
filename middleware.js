import { NextResponse } from 'next/server';
import { jwtVerify } from 'jose';

const secretKey = process.env.JWT_SECRET || 'fallback-secret-key-for-dev';
const key = new TextEncoder().encode(secretKey);

const ADMIN_ROLES = ['ADMIN', 'MANAGER', 'RECEPTIONIST'];

export async function middleware(request) {
  const { pathname } = request.nextUrl;
  const token = request.cookies.get('auth_token')?.value;

  // Static / public assets
  if (
    pathname.startsWith('/_next') ||
    pathname.startsWith('/favicon.ico') ||
    pathname.startsWith('/api/auth')   // all auth API routes are public
  ) {
    return NextResponse.next();
  }

  const isAuthPage = pathname === '/login' || pathname === '/register' ||
    pathname === '/forgot-password' || pathname === '/reset-password';

  // No token → send to login (unless already on auth page)
  if (!token) {
    if (isAuthPage) return NextResponse.next();
    return NextResponse.redirect(new URL('/login', request.url));
  }

  // Verify token
  let payload;
  try {
    const result = await jwtVerify(token, key, { algorithms: ['HS256'] });
    payload = result.payload;
  } catch {
    const res = NextResponse.redirect(new URL('/login', request.url));
    res.cookies.delete('auth_token');
    return res;
  }

  const isAdmin = ADMIN_ROLES.includes(payload.role);
  const isGuest = payload.role === 'GUEST';

  // Logged-in users on auth pages → redirect to their dashboard
  if (isAuthPage) {
    if (isAdmin) return NextResponse.redirect(new URL('/admin', request.url));
    if (isGuest) return NextResponse.redirect(new URL('/dashboard', request.url));
  }

  // Guests trying to access admin area → redirect to guest dashboard
  if (isGuest && pathname.startsWith('/admin')) {
    return NextResponse.redirect(new URL('/dashboard', request.url));
  }

  // Admins trying to access guest dashboard → redirect to admin
  if (isAdmin && pathname.startsWith('/dashboard')) {
    return NextResponse.redirect(new URL('/admin', request.url));
  }

  // Redirect root to appropriate dashboard
  if (pathname === '/') {
    if (isAdmin) return NextResponse.redirect(new URL('/admin', request.url));
    if (isGuest) return NextResponse.redirect(new URL('/dashboard', request.url));
  }

  // Pass user info to downstream via headers
  const requestHeaders = new Headers(request.headers);
  requestHeaders.set('x-user-id', String(payload.id));
  requestHeaders.set('x-user-role', payload.role);
  requestHeaders.set('x-user-name', payload.name);
  if (payload.staffId) requestHeaders.set('x-user-staffid', payload.staffId);

  return NextResponse.next({ request: { headers: requestHeaders } });
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico).*)'],
};
