import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { cache } from "react";
import { JsonLd } from "@/components/seo/json-ld";
import { ServiceDetailPage } from "@/components/seo/public-detail-page";
import type { PublicServiceOffering } from "@/components/storefront/producer-storefront";

type ServiceDetail = PublicServiceOffering & { producer: { username: string; displayName: string }; slug?: string; currency?: string };

const getService = cache(async (slug: string): Promise<ServiceDetail> => {
  const apiUrl = process.env.API_URL ?? process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:3001/api/v1";
  const response = await fetch(`${apiUrl}/public/services/${encodeURIComponent(slug)}`, { next: { revalidate: 300 }, signal: AbortSignal.timeout(8000) });
  if (response.status === 404) notFound();
  if (!response.ok) throw new Error('PUBLIC_API_UNAVAILABLE');
  return response.json() as Promise<ServiceDetail>;
});

function canonicalUrl(slug: string) {
  return new URL(`/service/${encodeURIComponent(slug)}`, process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").toString();
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const service = await getService((await params).slug);
  const description = service.description || `${service.title} de ${service.producer.displayName} en Mundo Sonoro.`;
  const url = canonicalUrl(service.slug ?? (await params).slug);
  return { title: `${service.title} · Servicio musical`, description, alternates: { canonical: url }, openGraph: { type: "website", url, title: `${service.title} · Mundo Sonoro`, description }, twitter: { card: "summary", title: `${service.title} · Mundo Sonoro`, description } };
}

export default async function ServiceRoute({ params }: { params: Promise<{ slug: string }> }) {
  const service = await getService((await params).slug);
  const url = canonicalUrl(service.slug ?? service.id);
  return <>
    <JsonLd data={{ "@context": "https://schema.org", "@type": "Service", name: service.title, description: service.description, provider: { "@type": "Person", name: service.producer.displayName, url: new URL(`/${service.producer.username}`, process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").toString() }, areaServed: "Worldwide", offers: { "@type": "Offer", priceCurrency: service.currency ?? "ARS", price: service.priceCents / 100, url } }} />
    <ServiceDetailPage service={service} />
  </>;
}
