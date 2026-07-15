import { createServerClient as createSupabaseServerClient } from "@supabase/ssr";
import { type NextRequest, NextResponse } from "next/server";

import { isDevPreview, isSupabaseConfigured } from "@/lib/supabase/config";

function redirectWithCookies(
  request: NextRequest,
  response: NextResponse,
  pathname: string,
) {
  const url = request.nextUrl.clone();
  url.pathname = pathname;
  const redirectResponse = NextResponse.redirect(url);

  response.cookies.getAll().forEach((cookie) => {
    redirectResponse.cookies.set(cookie);
  });

  return redirectResponse;
}

export async function proxy(request: NextRequest) {
  if (isDevPreview()) {
    return NextResponse.next();
  }

  if (!isSupabaseConfigured()) {
    throw new Error(
      "Supabase não configurado: defina NEXT_PUBLIC_SUPABASE_URL e NEXT_PUBLIC_SUPABASE_ANON_KEY.",
    );
  }

  const url = process.env.NEXT_PUBLIC_SUPABASE_URL!;
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

  let response = NextResponse.next({ request });
  const supabase = createSupabaseServerClient(url, anonKey, {
    cookies: {
      getAll: () => request.cookies.getAll(),
      setAll(cookiesToSet) {
        cookiesToSet.forEach(({ name, value }) => {
          request.cookies.set(name, value);
        });
        response = NextResponse.next({ request });
        cookiesToSet.forEach(({ name, value, options }) => {
          response.cookies.set(name, value, options);
        });
      },
    },
  });

  const {
    data: { user },
  } = await supabase.auth.getUser();
  const isLoginRoute = request.nextUrl.pathname === "/admin/login";

  if (!user) {
    return isLoginRoute
      ? response
      : redirectWithCookies(request, response, "/admin/login");
  }

  const { data: membership, error } = await supabase
    .from("wedding_admins")
    .select("user_id")
    .eq("user_id", user.id)
    .maybeSingle();

  if (error || !membership) {
    await supabase.auth.signOut();
    return redirectWithCookies(request, response, "/admin/login");
  }

  if (isLoginRoute) {
    return redirectWithCookies(request, response, "/admin");
  }

  return response;
}

export const config = {
  matcher: ["/admin/:path*"],
};
