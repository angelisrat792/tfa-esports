import { NextResponse } from "next/server"
import type { NextRequest } from "next/server"

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl

  // Check if the route is an admin route
  if (pathname.startsWith("/admin")) {
    // Get user data from localStorage (we'll check this on the client side)
    // Since middleware runs on the server, we can't access localStorage directly
    // We'll handle the actual authentication check in the admin pages themselves

    // For now, just let the request through and let the client-side guards handle it
    return NextResponse.next()
  }

  return NextResponse.next()
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - api (API routes)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     */
    "/((?!api|_next/static|_next/image|favicon.ico).*)",
  ],
}
