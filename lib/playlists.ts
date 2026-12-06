export type PlaylistBeat = {
  id: string;
  title: string;
  genre: string | null;
  mood: string | null;
  bpm: number | null;
  tags: string[];
  audio: { audioUrl: string } | null;
  cover: { imageUrl: string } | null;
  licenses: Array<{ id: string; name: string; priceCents: number; enabled: boolean }>;
  likeCount: number;
  producer?: { username: string; displayName: string; avatarUrl?: string | null };
};

export type Playlist = {
  id: string;
  name: string;
  description: string | null;
  slug: string;
  isPublic: boolean;
  createdAt?: string;
  updatedAt?: string;
  items: Array<{ id: string; sortOrder: number; beat: PlaylistBeat }>;
};

function apiUrl() {
  return process.env.NEXT_PUBLIC_API_URL ?? process.env.API_URL ?? "http://localhost:3001/api/v1";
}

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const response = await fetch(`${apiUrl()}${path}`, {
    ...init,
    credentials: "include",
    headers: { "Content-Type": "application/json", ...(init?.headers ?? {}) },
  });
  if (!response.ok) throw new Error((await response.json().catch(() => null))?.message ?? "No se pudo actualizar la playlist.");
  return response.json() as Promise<T>;
}

export function getMyPlaylists() { return request<Playlist[]>("/playlists"); }
export function createPlaylist(payload: { name: string; description?: string; isPublic?: boolean }) {
  return request<Playlist>("/playlists", { method: "POST", body: JSON.stringify(payload) });
}
export function addBeatToPlaylist(playlistId: string, beatId: string) {
  return request<Playlist>(`/playlists/${playlistId}/items`, { method: "POST", body: JSON.stringify({ beatId }) });
}
export function removeBeatFromPlaylist(playlistId: string, beatId: string) {
  return request<Playlist>(`/playlists/${playlistId}/items/${beatId}`, { method: "DELETE" });
}
export function updatePlaylist(playlistId: string, payload: { name?: string; description?: string | null; isPublic?: boolean }) {
  return request<Playlist>(`/playlists/${playlistId}`, { method: "PATCH", body: JSON.stringify(payload) });
}
export function reorderPlaylist(playlistId: string, beatIds: string[]) {
  return request<Playlist>(`/playlists/${playlistId}/items/reorder`, { method: "PATCH", body: JSON.stringify({ beatIds }) });
}
export function getPublicPlaylist(slug: string) { return request<Omit<Playlist, "isPublic"> & { owner: { username: string | null; displayName: string } }>(`/public/playlists/${encodeURIComponent(slug)}`); }
export function copyPublicPlaylist(slug: string, name: string) {
  return request<Playlist>(`/playlists/copy/${encodeURIComponent(slug)}`, { method: "POST", body: JSON.stringify({ name }) });
}
