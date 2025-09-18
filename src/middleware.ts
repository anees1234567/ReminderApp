import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";




 export function middleware(req: NextRequest) {
  const publicPaths = [
    "/",
  ];
 const { pathname } = req.nextUrl;
  if (publicPaths.includes(pathname)) {
    return NextResponse.next(); 
  }
  const token = req.cookies.get("accessToken")?.value; 
  if (!token) {
    return NextResponse.redirect(new URL("/", req.url));
  }
  return NextResponse.next();
}
export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};