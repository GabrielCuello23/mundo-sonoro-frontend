import type { Metadata, Viewport } from "next";
import "./globals.css";
import { LanguageProvider } from "@/components/i18n/language-provider";
import { ToastProvider } from "@/components/ui/toast-provider";
import { cookies } from "next/headers";
import { isSiteLanguage } from "@/lib/site-language";
import { WebVitalsReporter } from "@/components/observability/web-vitals-reporter";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Mundo Sonoro | Marketplace de beats y licencias",
    template: "%s | Mundo Sonoro",
  },
  description:
    "Descubrí beats que te representan, comprá licencias y construí una tienda para vender tu sonido.",
  applicationName: "Mundo Sonoro",
  authors: [{ name: "Mundo Sonoro" }],
  creator: "Mundo Sonoro",
  openGraph: {
    type: "website",
    locale: "es_AR",
    url: siteUrl,
    siteName: "Mundo Sonoro",
    title: "Mundo Sonoro | Marketplace de beats y licencias",
    description:
      "Descubrí beats, comprá licencias y construí tu tienda para vender tu sonido.",
    images: [{ url: "/opengraph-image", alt: "Mundo Sonoro" }],
  },
  twitter: {
    card: "summary",
    title: "Mundo Sonoro | Marketplace de beats y licencias",
    description:
      "Descubrí beats, comprá licencias y construí tu tienda para vender tu sonido.",
    images: ["/opengraph-image"],
  },
  robots: { index: true, follow: true },
  icons: {
    icon: [{ url: "/icon.svg", type: "image/svg+xml" }],
    apple: [{ url: "/apple-icon.svg", type: "image/svg+xml" }],
  },
  manifest: "/manifest.webmanifest",
};

export const viewport: Viewport = {
  themeColor: "#0b0d0b",
  colorScheme: "dark",
};

export default async function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const languageCookie = (await cookies()).get("mundo-sonoro-language")?.value;
  const language = isSiteLanguage(languageCookie) ? languageCookie : "es";

  return (
    <html lang={language}>
      <body><LanguageProvider initialLanguage={language}>{children}</LanguageProvider><ToastProvider /><WebVitalsReporter /></body>
    </html>
  );
}
