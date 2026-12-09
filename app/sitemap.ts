import type { MetadataRoute } from "next";
import { isDemonstrationContent } from "@/lib/seo-content";

type SitemapItem = {
  slug?: string;
  id?: string;
  title?: string;
  updatedAt?: string;
  handle?: string;
  username?: string;
  hasCustomStore?: boolean;
  producer?: { username?: string; displayName?: string };
};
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

async function getAllPublicItems(path: string): Promise<SitemapItem[]> {
  const all: SitemapItem[] = [];
  for (let page = 1; page <= 1000; page++) {
    const items = await getJson<SitemapItem[]>(`${path}${path.includes("?") ? "&" : "?"}page=${page}&pageSize=100`, []);
    all.push(...items);
    if (items.length < 100) break;
  }
  return all;
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
  const apiUrl = process.env.API_URL ?? process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:3001/api/v1";
  const storeDomain = process.env.NEXT_PUBLIC_STORE_DOMAIN?.replace(/^https?:\/\//, "").replace(/\/$/, "");
  const [catalog, products, services, producers, playlists] = await Promise.all([
    getJson<CatalogPayload>(`${apiUrl}/public/catalog?page=1&pageSize=100&sort=newest`, { items: [] }),
    getAllPublicItems(`${apiUrl}/public/digital-products?type=SOUND_KIT`),
    getAllPublicItems(`${apiUrl}/public/services`),
    getJson<SitemapItem[]>(`${apiUrl}/public/producers`, []),
    getJson<SitemapItem[]>(`${apiUrl}/public/playlists`, []),
  ]);
  const totalPages = Math.min(1000, Math.max(1, catalog.pagination?.totalPages ?? 1));
  const remainingCatalogPages: CatalogPayload[] = [];
  for (let start = 2; start <= totalPages; start += 4) {
    remainingCatalogPages.push(...await Promise.all(Array.from({ length: Math.min(4, totalPages - start + 1) }, (_, index) =>
      getJson<CatalogPayload>(`${apiUrl}/public/catalog?page=${start + index}&pageSize=100&sort=newest`, { items: [] }))));
  }
  const beats = [catalog, ...remainingCatalogPages].flatMap((page) => page.items ?? []);

  const canonicalSiteUrl = new URL("/", siteUrl).toString();
  const entries: MetadataRoute.Sitemap = [{ url: canonicalSiteUrl, changeFrequency: "daily", priority: 1 }];
  for (const producer of producers) {
    if (!producer.handle || isDemonstrationContent(producer.handle, producer.username)) continue;
    const url = producer.hasCustomStore && storeDomain
      ? `https://${producer.handle}.${storeDomain}`
      : new URL(`/${encodeURIComponent(producer.handle)}`, canonicalSiteUrl).toString();
    entries.push({ url, lastModified: producer.updatedAt ? new Date(producer.updatedAt) : undefined, changeFrequency: "daily", priority: 0.8 });
  }
  for (const beat of beats) {
    if (beat.id && !isDemonstrationContent(beat.title, beat.producer?.username, beat.producer?.displayName)) entries.push({ url: new URL(`/beat/${encodeURIComponent(beat.id)}`, canonicalSiteUrl).toString(), lastModified: beat.updatedAt ? new Date(beat.updatedAt) : undefined, changeFrequency: "weekly", priority: 0.7 });
  }
  for (const product of products) {
    if (product.slug && !isDemonstrationContent(product.title, product.slug, product.producer?.username)) entries.push({ url: new URL(`/kit/${encodeURIComponent(product.slug)}`, canonicalSiteUrl).toString(), lastModified: product.updatedAt ? new Date(product.updatedAt) : undefined, changeFrequency: "weekly", priority: 0.7 });
  }
  for (const service of services) {
    if (service.slug && !isDemonstrationContent(service.title, service.slug)) entries.push({ url: new URL(`/service/${encodeURIComponent(service.slug)}`, canonicalSiteUrl).toString(), lastModified: service.updatedAt ? new Date(service.updatedAt) : undefined, changeFrequency: "weekly", priority: 0.6 });
  }
  for (const playlist of playlists) {
    if (playlist.slug && !isDemonstrationContent(playlist.title, playlist.slug)) entries.push({ url: new URL(`/playlist/${encodeURIComponent(playlist.slug)}`, canonicalSiteUrl).toString(), lastModified: playlist.updatedAt ? new Date(playlist.updatedAt) : undefined, changeFrequency: "weekly", priority: 0.5 });
  }
  return entries;
}
