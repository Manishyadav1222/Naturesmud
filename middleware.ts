import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { isMaintenanceMode, MAINTENANCE_CONFIG } from './lib/maintenance-config';

export function middleware(request: NextRequest) {
  const { pathname, searchParams } = request.nextUrl;

  // 1. Always allow static files, images, icons, fonts, and assets through
  if (
    pathname.startsWith('/_next') ||
    pathname.startsWith('/images') ||
    pathname.startsWith('/products') ||
    pathname.startsWith('/uploads') ||
    pathname.startsWith('/payments') ||
    pathname.startsWith('/videos') ||
    pathname === '/favicon.ico' ||
    pathname === '/site.webmanifest' ||
    pathname.endsWith('.png') ||
    pathname.endsWith('.jpg') ||
    pathname.endsWith('.jpeg') ||
    pathname.endsWith('.svg') ||
    pathname.endsWith('.webp') ||
    pathname.endsWith('.ico') ||
    pathname.endsWith('.css') ||
    pathname.endsWith('.js') ||
    pathname.endsWith('.woff') ||
    pathname.endsWith('.woff2') ||
    pathname.endsWith('.ttf') ||
    pathname.endsWith('.pdf') ||
    pathname.endsWith('.xml') ||
    pathname.endsWith('.txt')
  ) {
    return NextResponse.next();
  }

  // 2. If maintenance mode is disabled, proceed as normal
  if (!isMaintenanceMode()) {
    return NextResponse.next();
  }

  // 3. Allow secret bypass for developer testing if provided in query params
  if (searchParams.get('bypass') === MAINTENANCE_CONFIG.bypassSecret) {
    return NextResponse.next();
  }

  // 4. For API routes: Return 503 Service Unavailable so clients/apps don't fail unexpectedly
  if (pathname.startsWith('/api')) {
    return new NextResponse(
      JSON.stringify({
        status: 503,
        error: 'Service Unavailable',
        maintenance: true,
        message:
          "Nature's Mud database is currently undergoing scheduled implementation and maintenance. Please try again shortly.",
      }),
      {
        status: 503,
        headers: {
          'Content-Type': 'application/json',
          'Retry-After': '1800',
          'Cache-Control': 'no-store, no-cache, must-revalidate',
        },
      }
    );
  }

  // 5. For page requests: Let them pass to StorefrontShell and AdminLayout
  // where the dedicated high-fidelity Under Construction components are rendered.
  const response = NextResponse.next();
  response.headers.set('Retry-After', '1800');
  response.headers.set('X-Maintenance-Mode', 'active');
  return response;
}

export const config = {
  matcher: [
    /*
     * Match all request paths except:
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     */
    '/((?!_next/static|_next/image|favicon.ico).*)',
  ],
};

