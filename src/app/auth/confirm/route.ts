import { NextResponse, type NextRequest } from "next/server";
import { getSafeRedirectPath } from "@/lib/auth/redirect";
import { createClient } from "@/lib/supabase/server";

function loginRedirect(request: NextRequest) {
  return NextResponse.redirect(
    new URL("/login?error=confirmation", request.url),
  );
}

export async function GET(request: NextRequest) {
  const code = request.nextUrl.searchParams.get("code");
  const next = getSafeRedirectPath(request.nextUrl.searchParams.get("next"));

  if (!code) {
    return loginRedirect(request);
  }

  try {
    const supabase = await createClient();
    const { error } = await supabase.auth.exchangeCodeForSession(code);

    if (error) {
      console.error("EVENTORA email confirmation failed.", error);
      return loginRedirect(request);
    }
  } catch (error) {
    console.error("EVENTORA email confirmation could not reach Supabase.", error);
    return loginRedirect(request);
  }

  const destination =
    next === "/account" ? "/account?message=verified" : next;
  return NextResponse.redirect(new URL(destination, request.url));
}
