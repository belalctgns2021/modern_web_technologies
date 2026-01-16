import { NextResponse } from 'next/server';

export function middleware(request) {
  const { pathname } = request.nextUrl;

  // Public routes that don't require authentication
  const publicRoutes = ['/', '/login', '/products'];
  const isPublicRoute = publicRoutes.some(route => pathname === route || pathname.startsWith('/products/'));

  // For now, allow all routes (Firebase auth is handled client-side)
  // In production, you'd verify Firebase tokens server-side
  return NextResponse.next();
}

export const config = {
  matcher: ['/((?!api|_next/static|_next/image|favicon.ico).*)']
};
