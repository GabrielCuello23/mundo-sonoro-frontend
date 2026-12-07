import { LandingPage } from "@/components/landing/landing-page";
import { JsonLd } from "@/components/seo/json-ld";
import { cookies, headers } from "next/headers";
import { connection } from "next/server";
import type { Metadata } from "next";
import { isSiteLanguage, landingMetadata } from "@/lib/site-language";

export async function generateMetadata(): Promise<Metadata> {
  const languageCookie = (await cookies()).get("mundo-sonoro-language")?.value;
  const language = isSiteLanguage(languageCookie) ? languageCookie : "es";
  const content = landingMetadata[language];
  const canonical = new URL("/", process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").toString();

  return {
    title: { absolute: content.title },
    description: content.description,
    alternates: { canonical },
    openGraph: {
      type: "website",
      locale: content.openGraphLocale,
      url: canonical,
      siteName: "Mundo Sonoro",
      title: content.title,
      description: content.description,
      images: [{ url: "/opengraph-image", alt: "Mundo Sonoro" }],
    },
    twitter: {
      card: "summary",
      title: content.title,
      description: content.description,
      images: ["/opengraph-image"],
    },
  };
}

async function getPublicList<T>(path: string, revalidateSeconds = 300): Promise<T[] | null> {
  const apiUrl = process.env.API_URL ?? process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:3001/api/v1";
  try {
    const url = `${apiUrl}${path}`;
    const signal = AbortSignal.timeout(4000);
    let response = await fetch(url, { next: { revalidate: revalidateSeconds }, signal });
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

async function getInitialUser(apiUrl: string, cookieHeader: string): Promise<{ displayName: string; avatarUrl: string | null } | null> {
  if (!cookieHeader) return null;
  try {
    const response = await fetch(`${apiUrl}/auth/me`, {
      headers: { cookie: cookieHeader },
      cache: "no-store",
      signal: AbortSignal.timeout(4000),
    });
    if (!response.ok) return null;
    const payload = await response.json();
    const displayName = payload?.user?.displayName;
    const avatarUrl = payload?.user?.avatarUrl;
    return typeof displayName === "string"
      ? { displayName, avatarUrl: typeof avatarUrl === "string" ? avatarUrl : null }
      : null;
  } catch {
    return null;
  }
}

export default async function Home() {
  await connection();
  const apiUrl = process.env.API_URL ?? process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:3001/api/v1";
  const cookieStore = await cookies();
  const nonce = (await headers()).get("x-nonce") ?? undefined;
  const cookieHeader = cookieStore.getAll().map(({ name, value }) => `${name}=${value}`).join("; ");
  const [beats, kits, services, recommendations, initialUser] = await Promise.all([
    getPublicList<LandingPageProps["beats"][number]>("/public/catalog?page=1&pageSize=60&sort=popular"),
    getPublicList<LandingPageProps["kits"][number]>("/public/digital-products?type=SOUND_KIT"),
    getPublicList<LandingPageProps["services"][number]>("/public/services"),
    getPublicList<LandingPageProps["recommendations"][number]>("/public/landing/recommendations", 30),
    getInitialUser(apiUrl, cookieHeader),
  ]);
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
  return (
    <>
      <JsonLd
        nonce={nonce}
        data={{
          "@context": "https://schema.org",
          "@type": "WebSite",
          name: "Mundo Sonoro",
          alternateName: "Mundo Sonoro",
          url: siteUrl,
          description: "Marketplace de beats, licencias, sound kits y servicios para productores.",
          publisher: { "@type": "Organization", name: "Mundo Sonoro", url: siteUrl },
        }}
      />
      <LandingPage
        initialUser={initialUser}
        beats={(beats ?? []).map(({ id, title, genre, mood, bpm, tags, createdAt, producer, audio, cover, licenses, likeCount, scheduledAt, freeDownloadEnabled, freeDownloadMode }) => ({
          id, title, genre, mood, bpm, tags, createdAt, producer, likeCount, scheduledAt, freeDownloadEnabled, freeDownloadMode,
          audio: { audioUrl: audio.audioUrl },
          cover: cover && { imageUrl: cover.imageUrl },
          licenses: licenses.map(({ id, name, type, priceCents, deliveryFormat, enabled }) => ({ id, name, type, priceCents, deliveryFormat, enabled })),
        }))}
        kitCount={kits?.length ?? 0}
        kits={(kits ?? []).slice(0, 4).map(({ id, title, slug, type, priceCents, cover, producer }) => ({ id, title, slug, type, priceCents, cover, producer }))}
        services={(services ?? []).slice(0, 4).map(({ id, title, slug, description, priceCents, deliveryDays, producer }) => ({ id, title, slug, description, priceCents, deliveryDays, producer }))}
        recommendations={recommendations ?? []}
        unavailable={{ beats: beats === null, kits: kits === null, services: services === null }}
      />
    </>
  );
}

type LandingPageProps = Parameters<typeof LandingPage>[0];
