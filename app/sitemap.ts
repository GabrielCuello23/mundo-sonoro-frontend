import type { MetadataRoute } from "next";

type SitemapItem = { slug?: string; id?: string; updatedAt?: string; handle?: string; hasCustomStore?: boolean };
type CatalogPayload = { items?: SitemapItem[]; pagination?: { totalPages?: number } };

async function getJson<T>(url: string, fallback: T): Promise<T> {
  try {
    const response = await fetch(url, { next: { revalidate: 300 } });
    if (!response.ok) return fallback;
    return (await response.json()) as T;
  } catch {
    return fallback;
  }
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
  const apiUrl = process.env.API_URL ?? process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:3001/api/v1";
  const storeDomain = process.env.NEXT_PUBLIC_STORE_DOMAIN?.replace(/^https?:\/\//, "").replace(/\/$/, "");
  const [catalog, products, services, producers, playlists] = await Promise.all([
    getJson<CatalogPayload>(`${apiUrl}/public/catalog?page=1&pageSize=100&sort=newest`, { items: [] }),
    getJson<SitemapItem[]>(`${apiUrl}/public/digital-products?type=SOUND_KIT`, []),
    getJson<SitemapItem[]>(`${apiUrl}/public/services`, []),
    getJson<SitemapItem[]>(`${apiUrl}/public/producers`, []),
    getJson<SitemapItem[]>(`${apiUrl}/public/playlists`, []),
  ]);
  const totalPages = Math.min(1000, Math.max(1, catalog.pagination?.totalPages ?? 1));
  const remainingCatalogPages = await Promise.all(
    Array.from({ length: totalPages - 1 }, (_, index) =>
      getJson<CatalogPayload>(`${apiUrl}/public/catalog?page=${index + 2}&pageSize=100&sort=newest`, { items: [] }),
    ),
  );
  const beats = [catalog, ...remainingCatalogPages].flatMap((page) => page.items ?? []);

  const entries: MetadataRoute.Sitemap = [{ url: siteUrl, changeFrequency: "daily", priority: 1 }];
  for (const producer of producers) {
    if (!producer.handle) continue;
    const url = producer.hasCustomStore && storeDomain
      ? `https://${producer.handle}.${storeDomain}`
      : `${siteUrl}/${encodeURIComponent(producer.handle)}`;
    entries.push({ url, lastModified: producer.updatedAt ? new Date(producer.updatedAt) : undefined, changeFrequency: "daily", priority: 0.8 });
  }
  for (const beat of beats) {
    if (beat.id) entries.push({ url: `${siteUrl}/beat/${encodeURIComponent(beat.id)}`, lastModified: beat.updatedAt ? new Date(beat.updatedAt) : undefined, changeFrequency: "weekly", priority: 0.7 });
  }
  for (const product of products) {
    if (product.slug) entries.push({ url: `${siteUrl}/kit/${encodeURIComponent(product.slug)}`, lastModified: product.updatedAt ? new Date(product.updatedAt) : undefined, changeFrequency: "weekly", priority: 0.7 });
  }
  for (const service of services) {
    if (service.slug) entries.push({ url: `${siteUrl}/service/${encodeURIComponent(service.slug)}`, lastModified: service.updatedAt ? new Date(service.updatedAt) : undefined, changeFrequency: "weekly", priority: 0.6 });
  }
  for (const playlist of playlists) {
    if (playlist.slug) entries.push({ url: `${siteUrl}/playlist/${encodeURIComponent(playlist.slug)}`, lastModified: playlist.updatedAt ? new Date(playlist.updatedAt) : undefined, changeFrequency: "weekly", priority: 0.5 });
  }
  return entries;
}
