import { NextResponse } from "next/server";
import { NextRequest } from "next/server";

import { getCurrentUser } from "./services/AuthService";

const AuthRoutes = ["/login", "/register", "/dashboard"];

type Role = "STUDENT" | "ADMIN" | "TEACHER";

const roleBasedRoutes: Record<Role, RegExp[]> = {
  STUDENT: [/^\/studentDashboard/],
  ADMIN: [/^\/adminDashboard/],
  TEACHER: [/^\/teacherDashboard/],
};

// Dashboard paths for each role
const roleBasedDashboards: Record<Role, string> = {
  STUDENT: "/studentDashboard",
  TEACHER: "/teacherDashboard",
  ADMIN: "/adminDashboard",
};

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const user = await getCurrentUser();

  // ✅ Debug logging (optional)
  console.log("User:", user);
  console.log("Path:", pathname);

  // Allow open access to auth pages
  if (AuthRoutes.includes(pathname)) {
    return NextResponse.next();
  }

  // If no user at all, redirect to login for all protected routes
  if (!user) {
    // Check if trying to access any dashboard route
    if (
      pathname.startsWith("/adminDashboard") ||
      pathname.startsWith("/teacherDashboard") ||
      pathname.startsWith("/studentDashboard")
    ) {
      return NextResponse.redirect(
        new URL(`/login?redirect=${pathname}`, request.url),
      );
    }
    // If accessing other protected routes (not dashboard), also redirect to login
    return NextResponse.redirect(new URL("/login", request.url));
  }

  // Get user role safely
  const userRole = user.role?.toUpperCase() as Role;

  // Validate user has a valid role
  if (!["STUDENT", "ADMIN", "TEACHER"].includes(userRole)) {
    return NextResponse.redirect(new URL("/login", request.url));
  }

  // Role-based access control
  if (roleBasedRoutes[userRole]) {
    const routes = roleBasedRoutes[userRole];
    const isAuthorized = routes.some((route) => route.test(pathname));

    if (isAuthorized) {
      return NextResponse.next();
    } else {
      // User trying to access wrong dashboard - redirect to their own dashboard
      const userDashboard = roleBasedDashboards[userRole];
      return NextResponse.redirect(new URL(userDashboard, request.url));
    }
  }

  // If root path, redirect to appropriate dashboard
  if (pathname === "/") {
    const userDashboard = roleBasedDashboards[userRole];
    return NextResponse.redirect(new URL(userDashboard, request.url));
  }

  // Default redirect to user's dashboard
  const userDashboard = roleBasedDashboards[userRole];
  return NextResponse.redirect(new URL(userDashboard, request.url));
}

export const config = {
  matcher: [
    "/dashboard",
    "/login",
    "/register",
    "/adminDashboard/:path*",
    "/teacherDashboard/:path*",
    "/studentDashboard/:path*",
  ],
};