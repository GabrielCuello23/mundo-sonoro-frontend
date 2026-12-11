import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PublicPlaylistPage } from "@/components/playlists/public-playlist-page";
import type { Playlist } from "@/lib/playlists";

type PublicPlaylist = Omit<Playlist, "isPublic"> & { owner: { username: string | null; displayName: string } };

async function getPlaylist(slug: string): Promise<PublicPlaylist> {
  const apiUrl = process.env.API_URL ?? process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:3001/api/v1";
  const response = await fetch(`${apiUrl}/public/playlists/${encodeURIComponent(slug)}`, { cache: "no-store", signal: AbortSignal.timeout(8000) });
  if (response.status === 404) notFound();
  if (!response.ok) throw new Error('PUBLIC_API_UNAVAILABLE');
  return response.json() as Promise<PublicPlaylist>;
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const playlist = await getPlaylist((await params).slug);
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
  const url = new URL(`/playlist/${encodeURIComponent(playlist.slug)}`, siteUrl).toString();
  const description = playlist.description || `Playlist curada por ${playlist.owner.displayName} en Mundo Sonoro.`;
  return {
    title: `${playlist.name} · Playlist de Mundo Sonoro`,
    description,
    alternates: { canonical: url },
    robots: playlist.items.length > 0 ? { index: true, follow: true } : { index: false, follow: false },
    openGraph: { type: "music.playlist", url, title: `${playlist.name} · Mundo Sonoro`, description },
    twitter: { card: "summary", title: `${playlist.name} · Mundo Sonoro`, description },
  };
}

export default async function PlaylistRoute({ params }: { params: Promise<{ slug: string }> }) {
  return <PublicPlaylistPage playlist={await getPlaylist((await params).slug)} />;
}
