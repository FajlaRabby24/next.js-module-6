import { NextRequest, NextResponse } from "next/server";

export const middleware = (request: NextRequest) => {
  const response = NextResponse.next();

  const isLoggedIn = request.cookies.get("token");
  if (request.nextUrl.pathname.startsWith("/about")) {
    response.cookies.set("token", "123abc", {
      path: "/",
      maxAge: 60 * 60 * 24, // 1 day
    });
    response.headers.set("my-custom-headers", "fajla#123");
  }

  if (!isLoggedIn && request.nextUrl.pathname.startsWith("/dashboard")) {
    return NextResponse.redirect(new URL("/login", request.url));
  }
  return response;
};

// export const config = {
//   matcher: "/dashboard",
// };

export const config = {
  matcher: ["/dashboard/:path*", "/about/:path*"],
};
