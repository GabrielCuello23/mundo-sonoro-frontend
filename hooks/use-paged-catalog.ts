"use client";
import { useEffect, useRef, useState } from "react";

export type CatalogPagination = { page: number; pageSize: number; total: number; totalPages: number };
export type CatalogFacets = { genres: string[]; moods: string[]; keys: string[] };
export const publicApiUrl = () => process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:3001/api/v1";

export function usePagedCatalog<T extends { id: string }>(initialItems: T[], initialPagination: CatalogPagination, query: Record<string, string>) {
  const key = new URLSearchParams(Object.entries(query).filter(([, value]) => value !== "")).toString();
  const initialKey = useRef(key);
  const changed = useRef(false);
  const generation = useRef(0);
  const controller = useRef<AbortController | null>(null);
  const lastRequest = useRef({ page: 1, append: false });
  const [data, setData] = useState({ items: initialItems, pagination: initialPagination, key });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);

  async function load(page: number, append: boolean, queryKey = key, version = generation.current) {
    lastRequest.current = { page, append };
    controller.current?.abort();
    const abort = new AbortController();
    controller.current = abort;
    setLoading(true); setError(false);
    try {
      const response = await fetch(`${publicApiUrl()}/public/catalog?${queryKey}&page=${page}&pageSize=30`, { signal: abort.signal });
      if (!response.ok) throw new Error("CATALOG_LOAD_FAILED");
      const result = await response.json() as { items: T[]; pagination: CatalogPagination };
      if (version !== generation.current || abort.signal.aborted) return;
      setData((current) => ({ key: queryKey, pagination: result.pagination,
        items: append && current.key === queryKey
          ? [...current.items, ...result.items.filter((item) => !current.items.some(({ id }) => id === item.id))]
          : result.items }));
    } catch {
      if (version === generation.current && !abort.signal.aborted) setError(true);
    } finally {
      if (version === generation.current && !abort.signal.aborted) setLoading(false);
    }
  }

  useEffect(() => {
    if (key === initialKey.current && !changed.current) return;
    changed.current = true;
    const version = ++generation.current;
    controller.current?.abort();
    setLoading(true); setError(false);
    const timer = setTimeout(() => { void load(1, false, key, version); }, 300);
    return () => { clearTimeout(timer); controller.current?.abort(); };
    // key fully describes the query; load uses the captured key and generation.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);
  useEffect(() => () => controller.current?.abort(), []);

  const current = data.key === key;
  return {
    items: current ? data.items : [], total: current ? data.pagination.total : 0,
    hasMore: current && data.pagination.page < data.pagination.totalPages,
    loading: loading || (!current && !error), error,
    loadMore: () => { if (!loading) void load(data.pagination.page + 1, true); },
    retry: () => { void load(lastRequest.current.page, lastRequest.current.append); },
  };
}
