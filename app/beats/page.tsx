import type { Metadata } from "next";
import { BeatsCatalog } from "@/components/catalog/beats-catalog";
import type { PublicCatalogBeat } from "@/components/landing/landing-page";

export const metadata: Metadata = {
  title: "Beats | Mundo Sonoro",
  description: "Explorá el catálogo completo de beats de Mundo Sonoro.",
};

async function getAllPublicBeats(): Promise<PublicCatalogBeat[]> {
  const apiUrl = process.env.API_URL ?? process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:3001/api/v1";
  const loadPage = async (page: number) => {
    try {
      const response = await fetch(`${apiUrl}/public/catalog?page=${page}&pageSize=100&sort=popular`, {
        next: { revalidate: 300 },
        signal: AbortSignal.timeout(8000),
      });
      if (!response.ok) return null;
      return await response.json() as { items?: PublicCatalogBeat[]; pagination?: { totalPages?: number } };
    } catch {
      return null;
    }
  };

  const firstPage = await loadPage(1);
  if (!firstPage?.items) return [];
  const totalPages = Math.max(1, Math.min(1000, firstPage.pagination?.totalPages ?? 1));
  if (totalPages === 1) return firstPage.items;
  const otherPages = await Promise.all(Array.from({ length: totalPages - 1 }, (_, index) => loadPage(index + 2)));
  return [...firstPage.items, ...otherPages.flatMap((page) => page?.items ?? [])];
}

export default async function BeatsPage() {
  const beats = await getAllPublicBeats();
  return <BeatsCatalog beats={beats} />;
}
