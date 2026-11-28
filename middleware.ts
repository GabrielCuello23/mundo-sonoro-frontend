import { NextResponse, type NextRequest } from "next/server";

const RESERVED_HOSTS = new Set(["www", "app", "api", "admin", "mail", "assets"]);

function configuredStoreDomain() {
  const configured = process.env.NEXT_PUBLIC_STORE_DOMAIN;
  if (configured) return configured.toLowerCase().replace(/^https?:\/\//, "").replace(/\/$/, "");
  try {
    return new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").hostname;
  } catch {
    return "localhost";
  }
}

export function middleware(request: NextRequest) {
  const hostname = (request.headers.get("host") ?? "").split(":")[0].toLowerCase();
  const domain = configuredStoreDomain();
  const suffix = `.${domain}`;

  if (!hostname.endsWith(suffix)) return NextResponse.next();
  const slug = hostname.slice(0, -suffix.length);
  if (!slug || slug.includes(".") || RESERVED_HOSTS.has(slug)) return NextResponse.next();

  const requestHeaders = new Headers(request.headers);
  requestHeaders.set("x-mundo-sonoro-store-host", "1");
  requestHeaders.set("x-mundo-sonoro-store-slug", slug);
  const url = request.nextUrl.clone();
  if (url.pathname === "/") url.pathname = `/${slug}`;
  return NextResponse.rewrite(url, { request: { headers: requestHeaders } });
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|robots.txt|sitemap.xml).*)"],
};
