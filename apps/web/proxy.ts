import { NextRequest, NextResponse } from "next/server";

const BACKEND_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:8000/api/v1";

const PROTECTED_ROUTES = [
  "/dashboard",
];

const AUTH_TOKEN_COOKIE = "auth_token";
const LOGIN_PAGE = "/dashboard/login";

function isProtectedRoute(pathname: string): boolean {
  // Allow the login page itself to be accessed
  if (pathname === "/dashboard/login") {
    return false;
  }
  return PROTECTED_ROUTES.some(
    (route) => pathname === route || pathname.startsWith(route + "/")
  );
}

function isApiRoute(pathname: string): boolean {
  return pathname.startsWith("/api/");
}

type AuthResponse = {
  success: boolean;
  message: string;
  data?: any;
  code: number;
};

async function verifyTokenWithBackend(token: string): Promise<AuthResponse | null> {
  try {
    // Ensure we don't have double /api nesting
    let baseUrl = BACKEND_BASE_URL;
    if (baseUrl.endsWith("/api/v1")) {
      baseUrl = baseUrl.replace(/\/api\/v1$/, "");
    } else if (baseUrl.endsWith("/api")) {
      baseUrl = baseUrl.replace(/\/api$/, "");
    }
    
    const url = `${baseUrl}/api/v1/auth/verify`;
    console.log(`[Proxy] Calling verify API: ${url}`);
    
    const res = await fetch(url, {
      method: "GET",
      headers: {
        Authorization: `Bearer ${token}`,
        Accept: "application/json",
      },
      cache: "no-store",
    });

    if (!res.ok) return null;

    const json = await res.json();
    return json;
  } catch (error) {
    console.log(`[Proxy] Verify API error:`, error);
    return null;
  }
}

async function proxyToBackend(request: NextRequest): Promise<NextResponse> {
  const { pathname, search } = request.nextUrl;

  // Ensure we don't have double /api nesting
  let baseUrl = BACKEND_BASE_URL;
  if (baseUrl.endsWith("/api/v1")) {
    baseUrl = baseUrl.replace(/\/api\/v1$/, "");
  } else if (baseUrl.endsWith("/api")) {
    baseUrl = baseUrl.replace(/\/api$/, "");
  }
  
  const backendUrl = `${baseUrl}${pathname}${search}`;

  const headers = new Headers(request.headers);
  headers.set("Accept", "application/json");
  headers.delete("host");

  const token = request.cookies.get(AUTH_TOKEN_COOKIE)?.value;
  if (token) {
    headers.set("Authorization", `Bearer ${token}`);
  }

  try {
    const backendRes = await fetch(backendUrl, {
      method: request.method,
      headers,
      body:
        request.method !== "GET" && request.method !== "HEAD"
          ? await request.blob()
          : undefined,
      duplex: "half",
    } as RequestInit);

    const responseHeaders = new Headers(backendRes.headers);
    responseHeaders.delete("transfer-encoding");
    responseHeaders.delete("connection");

    return new NextResponse(backendRes.body, {
      status: backendRes.status,
      statusText: backendRes.statusText,
      headers: responseHeaders,
    });
  } catch {
    return NextResponse.json(
      { message: "Backend unreachable." },
      { status: 502 }
    );
  }
}

export async function proxy(request: NextRequest): Promise<NextResponse> {
  const { pathname } = request.nextUrl;

  // Handle API proxying
  if (isApiRoute(pathname)) {
    return proxyToBackend(request);
  }

  // Handle Protected Routes
  if (isProtectedRoute(pathname)) {
    const token = request.cookies.get(AUTH_TOKEN_COOKIE)?.value;

    if (!token) {
      console.log(`[Proxy] Redirecting to login: ${pathname}`);
      const loginUrl = new URL(LOGIN_PAGE, request.url);
      loginUrl.searchParams.set("redirect", pathname);
      return NextResponse.redirect(loginUrl);
    }

    const authResponse = await verifyTokenWithBackend(token);

    if (!authResponse || !authResponse.success || !authResponse.data) {
      console.log(`[Proxy] Session invalid, redirecting to login`);
      const loginUrl = new URL(LOGIN_PAGE, request.url);
      loginUrl.searchParams.set("redirect", pathname);
      const res = NextResponse.redirect(loginUrl);
      res.cookies.delete(AUTH_TOKEN_COOKIE);
      return res;
    }

    // Role-based protection: Only admin can access dashboard
    // NestJS verify API wraps the response with TransformInterceptor so user is in authResponse.data.user
    const userObj = authResponse.data.user || authResponse.data;
    const role = userObj?.role;
    const isAdmin = typeof role === "string" && role.toLowerCase() === "admin";

    if (pathname.startsWith("/dashboard") && !isAdmin) {
      console.log(`[Proxy] Role "${role}" is not admin. Redirecting to forbidden.`);
      const forbiddenUrl = new URL(LOGIN_PAGE, request.url);
      forbiddenUrl.searchParams.set("error", "forbidden");
      return NextResponse.redirect(forbiddenUrl);
    }

    return NextResponse.next();
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/api/:path*",
    "/dashboard",
    "/dashboard/:path*",
  ],
};
