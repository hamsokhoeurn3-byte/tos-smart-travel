import { NextRequest, NextResponse } from 'next/server';

// HTTP Basic Auth for /admin. Set ADMIN_USER and ADMIN_PASSWORD in the environment.
export function middleware(req: NextRequest) {
  const user = process.env.ADMIN_USER;
  const pass = process.env.ADMIN_PASSWORD;
  if (!user || !pass) {
    return new NextResponse('Admin is disabled. Set ADMIN_USER and ADMIN_PASSWORD.', { status: 503 });
  }
  const auth = req.headers.get('authorization');
  if (auth?.startsWith('Basic ')) {
    const decoded = atob(auth.slice(6));
    const i = decoded.indexOf(':');
    if (decoded.slice(0, i) === user && decoded.slice(i + 1) === pass) return NextResponse.next();
  }
  return new NextResponse('Authentication required', {
    status: 401,
    headers: { 'WWW-Authenticate': 'Basic realm="TOS Admin"' },
  });
}

export const config = { matcher: ['/admin/:path*'] };
