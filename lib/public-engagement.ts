const visitorStorageKey = "mundo-sonoro:visitor-id";
const visitorCookieName = "mundo_sonoro_visitor_id";

export type ProducerEngagement = {
  producerId: string;
  following: boolean;
  favorited: boolean;
  subscribed: boolean;
  notificationsEnabled: boolean;
};

function apiUrl(): string {
  return (
    process.env.NEXT_PUBLIC_API_URL ??
    process.env.API_URL ??
    "http://localhost:3001/api/v1"
  );
}

export function getVisitorId(): string {
  const cookieValue = document.cookie
    .split("; ")
    .find((cookie) => cookie.startsWith(`${visitorCookieName}=`))
    ?.slice(visitorCookieName.length + 1);
  const stored = window.localStorage.getItem(visitorStorageKey);
  const visitorId = (cookieValue && decodeURIComponent(cookieValue)) || stored || crypto.randomUUID();
  window.localStorage.setItem(visitorStorageKey, visitorId);

  const configuredDomain = process.env.NEXT_PUBLIC_STORE_DOMAIN
    ?.replace(/^https?:\/\//, "")
    .split("/")[0]
    .replace(/^\./, "");
  const sharedDomains = [configuredDomain, "mundosonoro.com", "trucoargentino.app"].filter(
    (domain): domain is string => Boolean(domain),
  );
  const cookieDomain = sharedDomains.find(
    (domain) =>
      window.location.hostname === domain ||
      window.location.hostname.endsWith(`.${domain}`),
  );
  const domain = cookieDomain ? `; Domain=.${cookieDomain}` : "";
  const secure = window.location.protocol === "https:" ? "; Secure" : "";
  document.cookie = `${visitorCookieName}=${encodeURIComponent(visitorId)}; Path=/; Max-Age=31536000; SameSite=Lax${domain}${secure}`;
  return visitorId;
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
  replyCount?: number;
};

export type BeatCommentsResponse = {
  items: BeatComment[];
  total: number;
  pagination: { page: number; pageSize: number; hasMore: boolean };
};

export type AuthenticatedCommentUser = {
  id: string;
  displayName: string;
  avatarUrl?: string | null;
};

export async function getBeatComments(beatId: string, page = 1, parentId?: string) {
  const query = new URLSearchParams({ visitorId: getVisitorId(), page: String(page), pageSize: "30", ...(parentId ? { parentId } : {}) });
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

export async function fetchLikedBeatIds() {
  const query = new URLSearchParams({ visitorId: getVisitorId() });
  const response = await fetch(`${apiUrl()}/public/catalog/liked-beats?${query}`, {
    credentials: "include",
  });
  if (!response.ok) throw new Error("LIKED_BEATS_LOAD_FAILED");
  return (await response.json()) as string[];
}

export async function fetchProducerEngagement(handle: string) {
  const query = new URLSearchParams({ visitorId: getVisitorId() });
  const response = await fetch(
    `${apiUrl()}/public/producers/${encodeURIComponent(handle)}/engagement?${query}`,
    { credentials: "include" },
  );
  if (!response.ok) throw new Error("PRODUCER_ENGAGEMENT_LOAD_FAILED");
  const data = (await response.json()) as Record<string, ProducerEngagement>;
  return data[handle] ?? Object.values(data)[0] ?? null;
}

export async function fetchProducerEngagements(handles: string[]) {
  if (handles.length === 0) return {} as Record<string, ProducerEngagement>;
  const visitorId = getVisitorId();
  const responses: Record<string, ProducerEngagement>[] = [];
  for (let index = 0; index < handles.length; index += 20) {
    const batch = handles.slice(index, index + 20);
    const query = new URLSearchParams({ handles: batch.join(","), visitorId });
    const response = await fetch(`${apiUrl()}/public/producers/engagement?${query}`, {
      credentials: "include",
    });
    if (!response.ok) throw new Error("PRODUCER_ENGAGEMENT_LOAD_FAILED");
    responses.push((await response.json()) as Record<string, ProducerEngagement>);
  }
  return Object.assign({}, ...responses) as Record<string, ProducerEngagement>;
}

export async function setProducerEngagement(
  handle: string,
  changes: {
    following?: boolean;
    subscribed?: boolean;
    notificationsEnabled?: boolean;
  },
) {
  const response = await fetch(
    `${apiUrl()}/public/producers/${encodeURIComponent(handle)}/engagement`,
    {
      method: "PATCH",
      credentials: "include",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ visitorId: getVisitorId(), ...changes }),
    },
  );
  const data = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(data?.message ?? "PRODUCER_ENGAGEMENT_UPDATE_FAILED");
  return data as ProducerEngagement;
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
