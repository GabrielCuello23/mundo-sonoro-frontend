import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { cache } from "react";
import { JsonLd } from "@/components/seo/json-ld";
import { ProductDetailPage } from "@/components/seo/public-detail-page";
import type { PublicDigitalProduct } from "@/components/storefront/producer-storefront";

type ProductDetail = PublicDigitalProduct & { producer: { username: string; displayName: string }; currency?: string };

const getProduct = cache(async (slug: string): Promise<ProductDetail> => {
  const apiUrl = process.env.API_URL ?? process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:3001/api/v1";
  const response = await fetch(`${apiUrl}/public/digital-products/${encodeURIComponent(slug)}`, { next: { revalidate: 300 }, signal: AbortSignal.timeout(8000) });
  if (response.status === 404) notFound();
  if (!response.ok) throw new Error('PUBLIC_API_UNAVAILABLE');
  return response.json() as Promise<ProductDetail>;
});

function canonicalUrl(slug: string) {
  return new URL(`/kit/${encodeURIComponent(slug)}`, process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").toString();
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const product = await getProduct((await params).slug);
  const description = product.description || `Descubrí ${product.title} de ${product.producer.displayName} en Mundo Sonoro.`;
  const url = canonicalUrl(product.slug ?? (await params).slug);
  const image = product.cover?.imageUrl ?? undefined;
  return { title: `${product.title} · Sound kit`, description, alternates: { canonical: url }, robots: product.visibility === "UNLISTED" ? { index: false, follow: true } : undefined, openGraph: { type: "website", url, title: `${product.title} · Mundo Sonoro`, description, images: image ? [{ url: image, alt: product.title }] : undefined }, twitter: { card: image ? "summary_large_image" : "summary", title: `${product.title} · Mundo Sonoro`, description, images: image ? [image] : undefined } };
}

export default async function KitRoute({ params }: { params: Promise<{ slug: string }> }) {
  const product = await getProduct((await params).slug);
  const url = canonicalUrl(product.slug ?? product.id);
  const offers = (product.licenses?.filter((license) => license.enabled) ?? []).map((license) => ({ "@type": "Offer", name: license.name, priceCurrency: product.currency ?? "ARS", price: license.priceCents / 100, availability: "https://schema.org/InStock", url }));
  return <>
    <JsonLd data={{ "@context": "https://schema.org", "@type": "Product", name: product.title, description: product.description || undefined, image: product.cover?.imageUrl || undefined, sku: product.id, brand: { "@type": "Person", name: product.producer.displayName }, url, offers }} />
    <ProductDetailPage product={product} />
  </>;
}
