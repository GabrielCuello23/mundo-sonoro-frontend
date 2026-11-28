import { headers } from 'next/headers';
import { notFound, redirect } from 'next/navigation';
import type { Metadata } from 'next';
import { ProducerStorefront, type PublicProducerStore } from '@/components/storefront/producer-storefront';

async function getStore(handle: string): Promise<PublicProducerStore> {
  const apiUrl = process.env.API_URL ?? process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:3001/api/v1';
  const response = await fetch(`${apiUrl}/public/producers/${encodeURIComponent(handle)}`, { cache: 'no-store' });
  if (!response.ok) notFound();
  return response.json() as Promise<PublicProducerStore>;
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

  return {
    title: store.landing?.seoTitle || `${name} · Mundo Sonoro`,
    description,
    alternates: { canonical: isStoreHost && ownUrl ? ownUrl : `/${encodeURIComponent(handle)}` },
    openGraph: {
      title: `${name} · Mundo Sonoro`,
      description,
      type: 'website',
      images: store.producer.avatarUrl ? [{ url: store.producer.avatarUrl }] : undefined,
    },
    twitter: {
      card: store.producer.avatarUrl ? 'summary_large_image' : 'summary',
      title: `${name} · Mundo Sonoro`,
      description,
      images: store.producer.avatarUrl ? [store.producer.avatarUrl] : undefined,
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
  return <ProducerStorefront store={store} />;
}

