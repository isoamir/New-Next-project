import { NextResponse } from "next/server";
import { validateUser } from "./utils/middlewareAuth";

export function middleware(request) {
  const access = request.cookies.get("accessToken");
  const refresh = request.cookies.get("refreshToken");


  const missingTokens = !access?.value || !refresh?.value;
  if (missingTokens) {
    const redirectUrl = new URL("/signin?error=unauthorized", request.url);
    return NextResponse.redirect(redirectUrl);
  }


  return validateUser(request, access.value, refresh.value);
}

export const config = {
  matcher: ["/profile"],
};