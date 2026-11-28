import { LandingPage } from "@/components/landing/landing-page";

async function getPublicCatalog() {
  const apiUrl = process.env.API_URL ?? process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:3001/api/v1";
  const response = await fetch(`${apiUrl}/public/catalog?page=1&pageSize=60&sort=popular`, { cache: "no-store" });
  if (!response.ok) return [];
  const payload = await response.json();
  return Array.isArray(payload) ? payload : payload.items ?? [];
}

async function getPublicProducts<T>(path: string): Promise<T[]> {
  const apiUrl = process.env.API_URL ?? process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:3001/api/v1";
  const response = await fetch(`${apiUrl}${path}`, { cache: "no-store" });
  if (!response.ok) return [];
  const payload = await response.json();
  return Array.isArray(payload) ? payload : payload.items ?? [];
}

export default async function Home() {
  const [beats, kits, services] = await Promise.all([
    getPublicCatalog(),
    getPublicProducts<LandingPageProps["kits"][number]>("/public/digital-products?type=SOUND_KIT"),
    getPublicProducts<LandingPageProps["services"][number]>("/public/services"),
  ]);
  return <LandingPage beats={beats} kits={kits} services={services} />;
}

type LandingPageProps = Parameters<typeof LandingPage>[0];
