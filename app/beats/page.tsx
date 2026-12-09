import type { Metadata } from "next";
import { BeatsCatalog } from "@/components/catalog/beats-catalog";
import type { PublicCatalogBeat } from "@/components/landing/landing-page";

export const metadata: Metadata = {
  title: "Beats | Mundo Sonoro",
  description: "Explorá el catálogo completo de beats de Mundo Sonoro.",
};

async function getCatalog() {
  const apiUrl = process.env.API_URL ?? process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:3001/api/v1";
  const read = async (path: string) => {
    try {
      const response = await fetch(`${apiUrl}${path}`, { next: { revalidate: 60 }, signal: AbortSignal.timeout(8000) });
      return response.ok ? await response.json() : null;
    } catch { return null; }
  };
  const [catalog, facets] = await Promise.all([
    read("/public/catalog?page=1&pageSize=30&sort=popular"), read("/public/catalog/facets"),
  ]);
  return {
    beats: (catalog?.items ?? []) as PublicCatalogBeat[],
    pagination: catalog?.pagination ?? { page: 1, pageSize: 30, total: 0, totalPages: 0 },
    facets: facets ?? { genres: [], moods: [], keys: [] },
  };
}

export default async function BeatsPage() {
  const catalog = await getCatalog();
  return <BeatsCatalog {...catalog} />;
}
