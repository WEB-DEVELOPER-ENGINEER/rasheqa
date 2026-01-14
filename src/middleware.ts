import { auth } from '@/lib/auth';
import { NextResponse } from 'next/server';

export default auth((req) => {
  const isAdminRoute = req.nextUrl.pathname.startsWith('/admin');
  const isLoginPage = req.nextUrl.pathname === '/admin/login';
  const isApiAdminRoute = req.nextUrl.pathname.startsWith('/api/admin');
  
  // Skip auth check for login page and non-admin routes
  if (!isAdminRoute && !isApiAdminRoute) {
    return NextResponse.next();
  }

  // Allow access to login page
  if (isLoginPage) {
    // If already logged in, redirect to dashboard
    if (req.auth) {
      return NextResponse.redirect(new URL('/admin/dashboard', req.url));
    }
    return NextResponse.next();
  }

  // Protect admin routes
  if (isAdminRoute || isApiAdminRoute) {
    if (!req.auth) {
      if (isApiAdminRoute) {
        return NextResponse.json({ error: 'غير مصرح' }, { status: 401 });
      }
      return NextResponse.redirect(new URL('/admin/login', req.url));
    }
  }

  return NextResponse.next();
});

export const config = {
  matcher: [
    '/admin/:path*',
    '/api/admin/:path*',
  ],
};
