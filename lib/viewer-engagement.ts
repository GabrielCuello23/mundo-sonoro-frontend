const likedBeatKeys = [
  "mundo-sonoro:favorites",
  "mundo-sonoro:liked-beats",
] as const;
const discoveryKey = "mundo-sonoro:discovery";

export type ProducerPreferenceKey =
  | "followedProducers"
  | "subscribedProducers"
  | "notificationProducers"
  | "favoriteProducers";

function readJson(key: string): unknown {
  if (typeof window === "undefined") return null;
  try {
    return JSON.parse(window.localStorage.getItem(key) ?? "null");
  } catch {
    return null;
  }
}

function readStringArray(value: unknown): string[] {
  return Array.isArray(value)
    ? [
        ...new Set(
          value.filter((item): item is string => typeof item === "string"),
        ),
      ]
    : [];
}

export function readLikedBeatIds(): string[] {
  return [
    ...new Set(likedBeatKeys.flatMap((key) => readStringArray(readJson(key)))),
  ];
}

export function writeLikedBeatIds(ids: string[]) {
  if (typeof window === "undefined") return;
  const serialized = JSON.stringify([...new Set(ids)]);
  for (const key of likedBeatKeys) {
    try {
      window.localStorage.setItem(key, serialized);
    } catch {
      // Keep the current selection in memory if browser storage is unavailable.
    }
  }
}

function readDiscovery(): Record<string, unknown> {
  const value = readJson(discoveryKey);
  return value && typeof value === "object" && !Array.isArray(value)
    ? (value as Record<string, unknown>)
    : {};
}

export function readProducerPreference(
  key: ProducerPreferenceKey,
  username: string,
): boolean {
  return readStringArray(readDiscovery()[key]).includes(username);
}

export function writeProducerPreference(
  key: ProducerPreferenceKey,
  username: string,
  enabled: boolean,
) {
  if (typeof window === "undefined") return;
  const discovery = readDiscovery();
  const current = readStringArray(discovery[key]);
  const next = enabled
    ? [...new Set([...current, username])]
    : current.filter((item) => item !== username);
  try {
    window.localStorage.setItem(
      discoveryKey,
      JSON.stringify({ ...discovery, [key]: next }),
    );
  } catch {
    // Keep the current selection in memory if browser storage is unavailable.
  }
}

export function writeDiscoveryPreferences(
  preferences: Record<string, unknown>,
) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(
      discoveryKey,
      JSON.stringify({ ...readDiscovery(), ...preferences }),
    );
  } catch {
    // Keep the current selection in memory if browser storage is unavailable.
  }
}
