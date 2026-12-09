import { cache } from "react";
import { notFound } from "next/navigation";
import type { PublicMemberships, PublicProducerStore } from "@/components/storefront/producer-storefront";

export const getStore = cache(async (handle: string): Promise<PublicProducerStore> => {
  const apiUrl = process.env.API_URL ?? process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:3001/api/v1';
  const response = await fetch(`${apiUrl}/public/producers/${encodeURIComponent(handle)}`, {
    cache: 'no-store',
  });
  if (!response.ok) notFound();
  return response.json() as Promise<PublicProducerStore>;
});

export async function getStoreExtras(handle: string) {
  const apiUrl = process.env.API_URL ?? process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:3001/api/v1';
  const [extrasResponse, membershipsResponse, playlistsResponse] = await Promise.all([
    fetch(`${apiUrl}/public/producers/${encodeURIComponent(handle)}/extras`, {
      next: { revalidate: 300 },
    }),
    fetch(`${apiUrl}/public/producers/${encodeURIComponent(handle)}/memberships`, {
      next: { revalidate: 300 },
    }),
    fetch(`${apiUrl}/public/playlists/producer/${encodeURIComponent(handle)}`, {
      next: { revalidate: 300 },
    }),
  ]);
  const extras = extrasResponse.ok ? await extrasResponse.json() : { products: [], services: [] };
  const memberships = membershipsResponse.ok
    ? ((await membershipsResponse.json()) as PublicMemberships)
    : { plans: [], contents: [] };
  const playlists = playlistsResponse.ok ? await playlistsResponse.json() : [];
  return {
    extras: { products: extras.products ?? [], services: extras.services ?? [], pagination: extras.pagination },
    memberships: { plans: memberships.plans ?? [], contents: memberships.contents ?? [] },
    playlists: Array.isArray(playlists) ? playlists : [],
  };
}

