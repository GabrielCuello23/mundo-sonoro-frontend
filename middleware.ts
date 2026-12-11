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
  if (hostname === "www.mundosonoro.com") {
    const canonicalUrl = request.nextUrl.clone();
    canonicalUrl.hostname = "mundosonoro.com";
    canonicalUrl.protocol = "https:";
    canonicalUrl.port = "";
    return NextResponse.redirect(canonicalUrl, 301);
  }

  const isPreview = request.nextUrl.pathname.startsWith("/preview/");
  if (isPreview) {
    const response = NextResponse.next();
    let backofficeOrigin = "'none'";
    try { backofficeOrigin = new URL(process.env.NEXT_PUBLIC_BACKOFFICE_URL ?? "http://localhost:5173").origin; } catch { /* Deny framing when misconfigured. */ }
    response.headers.set("Content-Security-Policy", `frame-ancestors ${backofficeOrigin}`);
    response.headers.set("X-Robots-Tag", "noindex, nofollow");
    return response;
  }
  const applyCspToHomePage = true;
  // TLS may terminate at Caddy, so use the original protocol it forwards.
  const protocol = request.headers.get("x-forwarded-proto")?.split(",")[0].trim().toLowerCase()
    ?? request.nextUrl.protocol.replace(":", "");
  const nonce = btoa(crypto.randomUUID());
  const contentSecurityPolicy = [
    "default-src 'self'",
    `script-src 'self' 'nonce-${nonce}' 'strict-dynamic' https://sdk.mercadopago.com${process.env.NODE_ENV === 'development' ? " 'unsafe-eval'" : ""}`,
    "style-src 'self' 'unsafe-inline'",
    `img-src 'self' https: data: blob:${protocol === "http" ? " http:" : ""}`,
    "font-src 'self' https: data:",
    `connect-src 'self' https: wss:${protocol === "http" ? " http: ws:" : ""}`,
    `media-src 'self' https: data: blob:${protocol === "http" ? " http:" : ""}`,
    "frame-src 'self' https:",
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'self'",
    "frame-ancestors 'none'",
    ...(protocol === "https" ? ["upgrade-insecure-requests"] : []),
  ].join("; ");
  const requestHeaders = new Headers(request.headers);
  if (applyCspToHomePage) {
    requestHeaders.set("x-nonce", nonce);
    requestHeaders.set("Content-Security-Policy", contentSecurityPolicy);
  }

  const domain = configuredStoreDomain();
  const suffix = `.${domain}`;

  if (!hostname.endsWith(suffix)) {
    const response = NextResponse.next({ request: { headers: requestHeaders } });
    if (applyCspToHomePage) response.headers.set("Content-Security-Policy", contentSecurityPolicy);
    return response;
  }
  const slug = hostname.slice(0, -suffix.length);
  if (!slug || slug.includes(".") || RESERVED_HOSTS.has(slug)) {
    const response = NextResponse.next({ request: { headers: requestHeaders } });
    if (applyCspToHomePage) response.headers.set("Content-Security-Policy", contentSecurityPolicy);
    return response;
  }

  requestHeaders.set("x-mundo-sonoro-store-host", "1");
  requestHeaders.set("x-mundo-sonoro-store-slug", slug);
  const url = request.nextUrl.clone();
  if (url.pathname === "/") url.pathname = `/${slug}`;
  const response = NextResponse.rewrite(url, { request: { headers: requestHeaders } });
  if (applyCspToHomePage) response.headers.set("Content-Security-Policy", contentSecurityPolicy);
  return response;
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
