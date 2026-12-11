import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { cache } from "react";
import { BeatDetailPage } from "@/components/seo/public-detail-page";
import { JsonLd } from "@/components/seo/json-ld";
import type { PublicBeat } from "@/components/storefront/producer-storefront";
import { isDemonstrationContent } from "@/lib/seo-content";

type BeatDetail = PublicBeat & { producer: { username: string; displayName: string; avatarUrl?: string | null } };

const getBeat = cache(async (id: string): Promise<BeatDetail> => {
  const apiUrl = process.env.API_URL ?? process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:3001/api/v1";
  const response = await fetch(`${apiUrl}/public/catalog/beats/${encodeURIComponent(id)}`, { next: { revalidate: 300 }, signal: AbortSignal.timeout(8000) });
  if (response.status === 404) notFound();
  if (!response.ok) throw new Error('PUBLIC_API_UNAVAILABLE');
  return response.json() as Promise<BeatDetail>;
});

function canonicalUrl(id: string) {
  return new URL(`/beat/${encodeURIComponent(id)}`, process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").toString();
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const beat = await getBeat((await params).id);
  const description = beat.description || `Escuchá ${beat.title} de ${beat.producer.displayName} y elegí una licencia en Mundo Sonoro.`;
  const url = canonicalUrl(beat.id);
  return {
    title: `${beat.title} · Beat de ${beat.producer.displayName}`,
    description,
    alternates: { canonical: url },
    robots: isDemonstrationContent(beat.title, beat.producer.username, beat.producer.displayName)
      ? { index: false, follow: true }
      : { index: true, follow: true },
    openGraph: { type: "music.song", url, title: `${beat.title} · Mundo Sonoro`, description, images: beat.cover ? [{ url: beat.cover.imageUrl, alt: beat.title }] : undefined },
    twitter: { card: beat.cover ? "summary_large_image" : "summary", title: `${beat.title} · Mundo Sonoro`, description, images: beat.cover ? [beat.cover.imageUrl] : undefined },
  };
}

export default async function BeatRoute({ params }: { params: Promise<{ id: string }> }) {
  const beat = await getBeat((await params).id);
  const url = canonicalUrl(beat.id);
  const prices = beat.licenses.map((license) => license.priceCents / 100);
  return <>
    <JsonLd data={{
      "@context": "https://schema.org",
      "@type": "Product",
      name: beat.title,
      description: beat.description || undefined,
      image: beat.cover?.imageUrl,
      sku: beat.id,
      brand: { "@type": "Person", name: beat.producer.displayName },
      url,
      offers: beat.licenses.map((license) => ({ "@type": "Offer", name: license.name, priceCurrency: "ARS", price: license.priceCents / 100, availability: "https://schema.org/InStock", url })),
      ...(prices.length ? { aggregateOffer: { "@type": "AggregateOffer", lowPrice: Math.min(...prices), highPrice: Math.max(...prices), priceCurrency: "ARS", offerCount: prices.length } } : {}),
    }} />
    <BeatDetailPage beat={beat} />
  </>;
}
