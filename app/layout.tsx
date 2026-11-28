import type { Metadata } from "next";
import "./globals.css";
import { LanguageProvider } from "@/components/i18n/language-provider";
import { ToastProvider } from "@/components/ui/toast-provider";

export const metadata: Metadata = {
  title: "Mundo Sonoro — Tu sonido, tu mundo",
  description:
    "Descubrí beats que te representan o construí una tienda para vender tu sonido.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es">
      <body><LanguageProvider>{children}</LanguageProvider><ToastProvider /></body>
    </html>
  );
}
