import { headers } from 'next/headers';
import { notFound, redirect } from 'next/navigation';
import type { Metadata } from 'next';
import { cache } from 'react';
import {
  ProducerStorefront,
  type PublicMemberships,
  type PublicProducerStore,
} from '@/components/storefront/producer-storefront';
import { JsonLd } from '@/components/seo/json-ld';
import { isDemonstrationContent } from '@/lib/seo-content';

const getStore = cache(async (handle: string): Promise<PublicProducerStore> => {
  const apiUrl = process.env.API_URL ?? process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:3001/api/v1';
  const response = await fetch(`${apiUrl}/public/producers/${encodeURIComponent(handle)}`, {
    next: { revalidate: 300 },
  });
  if (!response.ok) notFound();
  return response.json() as Promise<PublicProducerStore>;
});

async function getStoreExtras(handle: string) {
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
    extras: { products: extras.products ?? [], services: extras.services ?? [] },
    memberships: { plans: memberships.plans ?? [], contents: memberships.contents ?? [] },
    playlists: Array.isArray(playlists) ? playlists : [],
  };
}

function storeUrl(handle: string) {
  const domain = process.env.NEXT_PUBLIC_STORE_DOMAIN;
  if (!domain) return null;
  const protocol = process.env.NODE_ENV === 'development' ? 'http' : 'https';
  return `${protocol}://${handle}.${domain.replace(/^https?:\/\//, '').replace(/\/$/, '')}`;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ handle: string }>;
}): Promise<Metadata> {
  const { handle } = await params;
  const isStoreHost = (await headers()).get('x-mundo-sonoro-store-host') === '1';
  const store = await getStore(handle);
  if (isStoreHost && !store.landing) notFound();
  const name = store.producer.storeName || store.producer.displayName;
  const description =
    store.landing?.seoDescription ||
    store.producer.bio ||
    `Escuchá y comprá beats de ${store.producer.displayName} en Mundo Sonoro.`;
  const ownUrl = storeUrl(handle);
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000';
  const canonical = isStoreHost && ownUrl
    ? ownUrl
    : new URL(`/${encodeURIComponent(handle)}`, siteUrl).toString();
  const image = store.landing?.coverUrl || store.landing?.logoUrl || store.producer.avatarUrl;

  return {
    title: store.landing?.seoTitle || `${name} · Mundo Sonoro`,
    description,
    alternates: { canonical },
    robots: !isDemonstrationContent(handle, store.producer.username, store.producer.displayName, store.producer.storeName) && store.beats.length > 0
      ? { index: true, follow: true }
      : { index: false, follow: true },
    openGraph: {
      title: store.landing?.seoTitle || `${name} · Mundo Sonoro`,
      description,
      type: 'website',
      url: canonical,
      siteName: 'Mundo Sonoro',
      images: image ? [{ url: image, alt: name }] : undefined,
    },
    twitter: {
      card: image ? 'summary_large_image' : 'summary',
      title: store.landing?.seoTitle || `${name} · Mundo Sonoro`,
      description,
      images: image ? [image] : undefined,
    },
  };
}

export default async function ProducerPage({ params }: { params: Promise<{ handle: string }> }) {
  const { handle } = await params;
  const isStoreHost = (await headers()).get('x-mundo-sonoro-store-host') === '1';
  const store = await getStore(handle);
  if (isStoreHost && !store.landing) notFound();
  if (!isStoreHost && store.landing && store.landing.enabled) {
    const ownUrl = storeUrl(handle);
    if (ownUrl) redirect(ownUrl);
  }
  const extras = await getStoreExtras(store.producer.username);
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000';
  const canonical = isStoreHost && storeUrl(handle)
    ? storeUrl(handle) as string
    : new URL(`/${encodeURIComponent(handle)}`, siteUrl).toString();
  const name = store.producer.storeName || store.producer.displayName;
  return (
    <>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'ProfilePage',
          name,
          description: store.landing?.seoDescription || store.producer.bio || undefined,
          url: canonical,
          mainEntity: {
            '@type': 'Person',
            name: store.producer.displayName,
            description: store.producer.bio || undefined,
            image: store.producer.avatarUrl || undefined,
            url: canonical,
          },
        }}
      />
      <ProducerStorefront store={{ ...store, ...extras }} />
    </>
  );
}

