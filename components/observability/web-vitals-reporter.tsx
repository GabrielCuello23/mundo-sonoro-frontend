"use client";

import { useReportWebVitals } from "next/web-vitals";

type RouteGroup = "home" | "catalog" | "storefront" | "beat" | "kit" | "checkout" | "account" | "other";
const coreWebVitalNames = new Set(["CLS", "FCP", "FID", "INP", "LCP", "TTFB"]);

function routeGroup(pathname: string): RouteGroup {
  if (pathname === "/") return "home";
  if (pathname === "/beats" || pathname.startsWith("/beats/")) return "catalog";
  if (pathname.startsWith("/beat/")) return "beat";
  if (pathname.startsWith("/kit/")) return "kit";
  if (pathname.startsWith("/subscribe") || pathname.startsWith("/purchase/") || pathname.startsWith("/offer/")) return "checkout";
  if (["/login", "/register"].includes(pathname)) return "account";
  if (pathname.split("/").filter(Boolean).length === 1) return "storefront";
  return "other";
}

export function WebVitalsReporter() {
  useReportWebVitals((metric) => {
    if (process.env.NODE_ENV !== "production" || !coreWebVitalNames.has(metric.name)) return;
    const apiUrl = process.env.NEXT_PUBLIC_API_URL ?? process.env.API_URL;
    if (!apiUrl) return;

    const payload = JSON.stringify({
      name: metric.name,
      value: metric.value,
      rating: metric.rating,
      route: routeGroup(window.location.pathname),
      navigationType: metric.navigationType,
    });
    void fetch(`${apiUrl}/metrics/web-vitals`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: payload,
      keepalive: true,
    }).catch(() => undefined);
  });

  return null;
}
