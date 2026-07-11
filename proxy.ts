import { auth } from "@/auth";

export default auth((req) => {
  const isLoggedIn = !!req.auth;
  const isTeacherRoute = req.nextUrl.pathname.startsWith("/teacher");
  const isTeacher = req.auth?.user?.role === "TEACHER";

  if (isTeacherRoute && !isLoggedIn) {
    return Response.redirect(new URL("/sign-in", req.nextUrl));
  }

  if (isTeacherRoute && isLoggedIn && !isTeacher) {
    return Response.redirect(new URL("/", req.nextUrl));
  }
});

export const config = {
  matcher: ["/teacher/:path*"],
};