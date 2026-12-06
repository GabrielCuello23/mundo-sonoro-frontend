const visitorStorageKey = "mundo-sonoro:visitor-id";

function apiUrl(): string {
  return (
    process.env.NEXT_PUBLIC_API_URL ??
    process.env.API_URL ??
    "http://localhost:3001/api/v1"
  );
}

export function getVisitorId(): string {
  const current = window.localStorage.getItem(visitorStorageKey);
  if (current) return current;
  const created = crypto.randomUUID();
  window.localStorage.setItem(visitorStorageKey, created);
  return created;
}

export type BeatComment = {
  id: string;
  beatId?: string;
  authorName: string | null;
  content: string;
  isAnonymous: boolean;
  createdAt: string;
  parentId?: string | null;
  likeCount: number;
  likedByViewer: boolean;
  replies: BeatComment[];
};

export type BeatCommentsResponse = {
  items: BeatComment[];
  total: number;
};

export type AuthenticatedCommentUser = {
  id: string;
  displayName: string;
  avatarUrl?: string | null;
};

export async function getBeatComments(beatId: string) {
  const query = new URLSearchParams({ visitorId: getVisitorId() });
  const response = await fetch(`${apiUrl()}/public/catalog/beats/${beatId}/comments?${query}`, {
    credentials: "include",
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(data?.message ?? "COMMENTS_LOAD_FAILED");
  return data as BeatCommentsResponse;
}

export async function getCurrentCommentUser() {
  const response = await fetch(`${apiUrl()}/auth/me`, { credentials: "include" });
  if (!response.ok) return null;
  const data = (await response.json()) as { user?: AuthenticatedCommentUser };
  return data.user ?? null;
}

export async function createBeatComment(
  beatId: string,
  input: { content: string; anonymous: boolean; displayName?: string; parentId?: string },
) {
  const response = await fetch(`${apiUrl()}/public/catalog/beats/${beatId}/comments`, {
    method: "POST",
    credentials: "include",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(input),
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(data?.message ?? "COMMENTS_SUBMIT_FAILED");
  return data as BeatComment;
}

export async function toggleBeatCommentLike(beatId: string, commentId: string) {
  const response = await fetch(
    `${apiUrl()}/public/catalog/beats/${beatId}/comments/${commentId}/like`,
    {
      method: "POST",
      credentials: "include",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ visitorId: getVisitorId() }),
    },
  );
  const data = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(data?.message ?? "COMMENT_LIKE_FAILED");
  return data as { commentId: string; liked: boolean; likeCount: number };
}

export async function toggleBeatLike(beatId: string) {
  const response = await fetch(
    `${apiUrl()}/public/catalog/beats/${beatId}/like`,
    {
      method: "POST",
      credentials: "include",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ visitorId: getVisitorId() }),
    },
  );
  if (!response.ok) throw new Error("No se pudo actualizar el like.");
  return response.json() as Promise<{ liked: boolean; likeCount: number }>;
}

export async function toggleProducerFavorite(handle: string) {
  const response = await fetch(`${apiUrl()}/public/producers/${encodeURIComponent(handle)}/favorite`, {
    method: "POST",
    credentials: "include",
    headers: { "Content-Type": "application/json" },
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(data?.message ?? "Registrate o iniciá sesión para guardar productores favoritos.");
  return data as { producerId: string; favorited: boolean; displayName: string };
}

export async function toggleProducerFollow(handle: string) {
  const response = await fetch(`${apiUrl()}/public/producers/${encodeURIComponent(handle)}/follow`, {
    method: "POST",
    credentials: "include",
    headers: { "Content-Type": "application/json" },
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(data?.message ?? "FOLLOW_PRODUCER_FAILED");
  return data as {
    producerId: string;
    following: boolean;
    followersCount: number;
    displayName: string;
  };
}

export async function trackBeatEvent(
  beatId: string,
  type:
    | "PLAY"
    | "PREVIEW_START"
    | "FAVORITE"
    | "SHARE"
    | "ADD_TO_CART"
    | "CHECKOUT_STARTED"
    | "PURCHASE"
    | "DOWNLOAD"
    | "FREE_DOWNLOAD",
  metadata?: Record<string, string | number | boolean>,
) {
  try {
    await fetch(`${apiUrl()}/public/catalog/beats/${beatId}/events`, {
      method: "POST",
      credentials: "include",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ type, visitorId: getVisitorId(), metadata }),
      keepalive: true,
    });
  } catch {
    // Engagement telemetry must never block listening or checkout.
  }
}

export async function requestFreeDownload(
  beatId: string,
  name: string,
  email: string,
) {
  const response = await fetch(
    `${apiUrl()}/public/catalog/beats/${beatId}/free-download`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email }),
    },
  );
  const data = await response.json();
  if (!response.ok)
    throw new Error(data?.message ?? "No se pudo preparar la descarga.");
  return data as {
    downloadUrl: string | null;
    fileName: string;
    delivery: "resend" | "development";
    message: string;
  };
}
