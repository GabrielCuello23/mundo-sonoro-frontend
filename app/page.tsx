import { LandingPage } from "@/components/landing/landing-page";
import { JsonLd } from "@/components/seo/json-ld";
import { connection } from "next/server";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Marketplace de beats y licencias musicales",
  description: "Descubrí beats, comprá licencias y encontrá sound kits y servicios para llevar tu música más lejos.",
  alternates: { canonical: new URL("/", process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").toString() },
};

async function getPublicList<T>(path: string): Promise<T[] | null> {
  const apiUrl = process.env.API_URL ?? process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:3001/api/v1";
  try {
    const url = `${apiUrl}${path}`;
    const signal = AbortSignal.timeout(4000);
    let response = await fetch(url, { next: { revalidate: 300 }, signal });
    // A stale cache hit after an idle period can contain expired media links.
    const servedAt = Date.parse(response.headers.get("date") ?? "");
    if (Date.now() - servedAt > 300_000) {
      response = await fetch(url, { cache: "no-store", signal });
    }
    if (!response.ok) return null;
    const payload = await response.json();
    const items = Array.isArray(payload) ? payload : payload?.items;
    return Array.isArray(items) ? items : null;
  } catch {
    return null;
  }
}

export default async function Home() {
  await connection();
  const [beats, kits, services] = await Promise.all([
    getPublicList<LandingPageProps["beats"][number]>("/public/catalog?page=1&pageSize=60&sort=popular"),
    getPublicList<LandingPageProps["kits"][number]>("/public/digital-products?type=SOUND_KIT"),
    getPublicList<LandingPageProps["services"][number]>("/public/services"),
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
      <LandingPage
        beats={(beats ?? []).map(({ id, title, genre, mood, bpm, tags, createdAt, producer, audio, cover, licenses, likeCount, scheduledAt, freeDownloadEnabled, freeDownloadMode }) => ({
          id, title, genre, mood, bpm, tags, createdAt, producer, likeCount, scheduledAt, freeDownloadEnabled, freeDownloadMode,
          audio: { audioUrl: audio.audioUrl },
          cover: cover && { imageUrl: cover.imageUrl },
          licenses: licenses.map(({ id, name, type, priceCents, deliveryFormat, enabled }) => ({ id, name, type, priceCents, deliveryFormat, enabled })),
        }))}
        kitCount={kits?.length ?? 0}
        kits={(kits ?? []).slice(0, 4).map(({ id, title, slug, type, priceCents, cover, producer }) => ({ id, title, slug, type, priceCents, cover, producer }))}
        services={(services ?? []).slice(0, 4).map(({ id, title, slug, description, priceCents, deliveryDays, producer }) => ({ id, title, slug, description, priceCents, deliveryDays, producer }))}
        unavailable={{ beats: beats === null, kits: kits === null, services: services === null }}
      />
    </>
  );
}

type LandingPageProps = Parameters<typeof LandingPage>[0];
