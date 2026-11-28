import type { Metadata, Viewport } from "next";
import "./globals.css";
import { LanguageProvider } from "@/components/i18n/language-provider";
import { ToastProvider } from "@/components/ui/toast-provider";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Mundo Sonoro — Tu sonido, tu mundo",
    template: "%s | Mundo Sonoro",
  },
  description:
    "Descubrí beats que te representan, comprá licencias y construí una tienda para vender tu sonido.",
  applicationName: "Mundo Sonoro",
  keywords: [
    "beats",
    "productores musicales",
    "licencias musicales",
    "tienda de beats",
    "marketplace musical",
  ],
  authors: [{ name: "Mundo Sonoro" }],
  creator: "Mundo Sonoro",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "es_AR",
    url: siteUrl,
    siteName: "Mundo Sonoro",
    title: "Mundo Sonoro — Tu sonido, tu mundo",
    description:
      "Descubrí beats, comprá licencias y construí tu tienda para vender tu sonido.",
  },
  twitter: {
    card: "summary",
    title: "Mundo Sonoro — Tu sonido, tu mundo",
    description:
      "Descubrí beats, comprá licencias y construí tu tienda para vender tu sonido.",
  },
  robots: { index: true, follow: true },
  icons: {
    icon: [{ url: "/icon.svg", type: "image/svg+xml" }],
    apple: [{ url: "/apple-icon.svg", type: "image/svg+xml" }],
  },
  manifest: "/site.webmanifest",
};

export const viewport: Viewport = {
  themeColor: "#0b0d0b",
  colorScheme: "dark",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es">
      <body><LanguageProvider>{children}</LanguageProvider><ToastProvider /></body>
    </html>
  );
}
