import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PublicPlaylistPage } from "@/components/playlists/public-playlist-page";
import type { Playlist } from "@/lib/playlists";

type PublicPlaylist = Omit<Playlist, "isPublic"> & { owner: { username: string | null; displayName: string } };

async function getPlaylist(slug: string): Promise<PublicPlaylist> {
  const apiUrl = process.env.API_URL ?? process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:3001/api/v1";
  const response = await fetch(`${apiUrl}/public/playlists/${encodeURIComponent(slug)}`, { cache: "no-store" });
  if (!response.ok) notFound();
  return response.json() as Promise<PublicPlaylist>;
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const playlist = await getPlaylist((await params).slug);
  return { title: `${playlist.name} · Playlist de Mundo Sonoro`, description: playlist.description || `Playlist curada por ${playlist.owner.displayName} en Mundo Sonoro.` };
}

export default async function PlaylistRoute({ params }: { params: Promise<{ slug: string }> }) {
  return <PublicPlaylistPage playlist={await getPlaylist((await params).slug)} />;
}
