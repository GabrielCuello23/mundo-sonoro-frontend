import { LandingPage } from "@/components/landing/landing-page";
import { JsonLd } from "@/components/seo/json-ld";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Marketplace de beats y licencias musicales",
  description: "Descubrí beats, comprá licencias y encontrá sound kits y servicios para llevar tu música más lejos.",
  alternates: { canonical: new URL("/", process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").toString() },
};

async function getPublicCatalog() {
  const apiUrl = process.env.API_URL ?? process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:3001/api/v1";
  try {
    const response = await fetch(`${apiUrl}/public/catalog?page=1&pageSize=60&sort=popular`, { next: { revalidate: 300 } });
    if (!response.ok) return [];
    const payload = await response.json();
    return Array.isArray(payload) ? payload : payload.items ?? [];
  } catch {
    return [];
  }
}

async function getPublicProducts<T>(path: string): Promise<T[]> {
  const apiUrl = process.env.API_URL ?? process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:3001/api/v1";
  try {
    const response = await fetch(`${apiUrl}${path}`, { next: { revalidate: 300 } });
    if (!response.ok) return [];
    const payload = await response.json();
    return Array.isArray(payload) ? payload : payload.items ?? [];
  } catch {
    return [];
  }
}

export default async function Home() {
  const [beats, kits, services] = await Promise.all([
    getPublicCatalog(),
    getPublicProducts<LandingPageProps["kits"][number]>("/public/digital-products?type=SOUND_KIT"),
    getPublicProducts<LandingPageProps["services"][number]>("/public/services"),
  ]);
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebSite",
          name: "Mundo Sonoro",
          url: siteUrl,
          description: "Marketplace de beats, licencias, sound kits y servicios para productores.",
          publisher: { "@type": "Organization", name: "Mundo Sonoro", url: siteUrl },
        }}
      />
      <LandingPage beats={beats} kits={kits} services={services} />
    </>
  );
}

type LandingPageProps = Parameters<typeof LandingPage>[0];
