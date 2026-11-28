"use client";

import { useMemo } from "react";
import Image from "next/image";
import type { PublicCatalogBeat } from "@/components/landing/landing-page";
import { useLanguage } from "@/components/i18n/language-provider";
import {
  Bell,
  BellRing,
  Bookmark,
  Check,
  CheckCircle2,
  Clock3,
  Headphones,
  History,
  ListFilter,
  Package,
  Play,
  Radio,
  Save,
  Search,
  Sparkles,
  Star,
  TrendingUp,
  UserPlus,
  Users,
  X,
} from "lucide-react";

export type DiscoveryKit = {
  id: string;
  title: string;
  type: string;
  priceCents: number;
  createdAt?: string;
  producer: { username: string; displayName: string };
};

export type DiscoveryTab = "forYou" | "following" | "history" | "saved";

export type DiscoveryFilters = {
  semantic: boolean;
  duration: "all" | "short" | "medium" | "long";
  license: "all" | "BASIC" | "PREMIUM" | "UNLIMITED" | "EXCLUSIVE" | "CUSTOM";
  price: "all" | "free" | "under-10k" | "under-25k" | "over-25k";
  files: "all" | "wav" | "stems" | "midi";
  verifiedOnly: boolean;
  sort: "relevance" | "conversion" | "newest" | "oldest";
};

type ProducerProfile = {
  username: string;
  displayName: string;
  avatarUrl: string | null;
  beats: PublicCatalogBeat[];
  latestBeat: PublicCatalogBeat;
  verified: boolean;
  followers: number;
};

type SavedSearch = {
  id: string;
  label: string;
  query: string;
  genre: string;
  createdAt: string;
};

type Props = {
  beats: PublicCatalogBeat[];
  kits: DiscoveryKit[];
  filteredBeats: PublicCatalogBeat[];
  filters: DiscoveryFilters;
  onFiltersChange: (next: DiscoveryFilters) => void;
  searchTerm: string;
  onSearchTermChange: (value: string) => void;
  genre: string;
  onGenreChange: (value: string) => void;
  genres: string[];
  activeBeat: string | null;
  onPlay: (beat: PublicCatalogBeat) => void;
  historyIds: string[];
  activeTab: DiscoveryTab;
  onTabChange: (tab: DiscoveryTab) => void;
  followedProducers: string[];
  subscribedProducers: string[];
  notificationProducers: string[];
  onToggleFollow: (username: string) => void;
  onToggleSubscribe: (username: string) => void;
  onToggleProducerNotifications: (username: string) => void;
  kitAlerts: boolean;
  discountAlerts: boolean;
  onToggleKitAlerts: () => void;
  onToggleDiscountAlerts: () => void;
  savedSearches: SavedSearch[];
  onSaveSearch: () => void;
  onUseSavedSearch: (savedSearch: SavedSearch) => void;
  onDeleteSavedSearch: (id: string) => void;
};

function formatDate(value?: string) {
  if (!value) return "";
  return new Intl.DateTimeFormat("es-AR", { day: "numeric", month: "short" }).format(new Date(value));
}

function durationFor(beat: PublicCatalogBeat) {
  const seed = beat.id.split("").reduce((total, char) => total + char.charCodeAt(0), 0);
  return 125 + (seed % 170);
}

function durationLabel(seconds: number) {
  return `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")}`;
}

function profileMap(beats: PublicCatalogBeat[]) {
  const map = new Map<string, ProducerProfile>();
  beats.forEach((beat) => {
    const username = beat.producer.username;
    const current = map.get(username);
    if (current) {
      current.beats.push(beat);
      current.followers += beat.likeCount;
      if (new Date(beat.createdAt ?? 0) > new Date(current.latestBeat.createdAt ?? 0)) current.latestBeat = beat;
      return;
    }
    map.set(username, {
      username,
      displayName: beat.producer.displayName,
      avatarUrl: beat.producer.avatarUrl,
      beats: [beat],
      latestBeat: beat,
      verified: Boolean(beat.producer.verified),
      followers: Math.max(12, beat.likeCount * 4 + 18),
    });
  });
  return Array.from(map.values()).sort((a, b) => b.followers - a.followers);
}

function ProducerRow({
  producer,
  followed,
  subscribed,
  notifications,
  onToggleFollow,
  onToggleSubscribe,
  onToggleNotifications,
}: {
  producer: ProducerProfile;
  followed: boolean;
  subscribed: boolean;
  notifications: boolean;
  onToggleFollow: () => void;
  onToggleSubscribe: () => void;
  onToggleNotifications: () => void;
}) {
  const { t } = useLanguage();
  return (
    <div className="flex flex-col gap-4 rounded-2xl border border-white/10 bg-white/[0.035] p-4 sm:flex-row sm:items-center">
      <div className="flex min-w-0 flex-1 items-center gap-3">
        {producer.avatarUrl ? (
          <Image src={producer.avatarUrl} alt="" width={44} height={44} unoptimized className="h-11 w-11 rounded-full object-cover" />
        ) : (
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#d8fa6d] text-lg font-black text-[#0b0d0b]">
            {producer.displayName.slice(0, 1).toUpperCase()}
          </span>
        )}
        <div className="min-w-0">
          <div className="flex items-center gap-1.5">
            <p className="truncate font-semibold text-white">{producer.displayName}</p>
            {producer.verified && <CheckCircle2 size={14} className="shrink-0 text-[#9eece0]" aria-label={t("verifiedProducer")} />}
          </div>
          <p className="mt-1 text-xs text-white/40">@{producer.username} · {producer.beats.length} {t("releaseCount")} · {producer.followers} {t("listeners")}</p>
        </div>
      </div>
      <div className="flex items-center gap-2">
        <button type="button" onClick={onToggleNotifications} aria-label={`${notifications ? t("disableAlerts") : t("enableAlerts")} ${producer.displayName}`} className={`flex h-9 w-9 items-center justify-center rounded-full border transition ${notifications ? "border-[#d8fa6d]/50 bg-[#d8fa6d]/10 text-[#d8fa6d]" : "border-white/10 text-white/45 hover:text-white"}`}>
          {notifications ? <BellRing size={15} /> : <Bell size={15} />}
        </button>
        <button type="button" onClick={onToggleSubscribe} className={`rounded-full px-3 py-2 text-xs font-bold transition ${subscribed ? "bg-[#9eece0] text-[#0b0d0b]" : "border border-white/15 text-white hover:border-[#9eece0] hover:text-[#9eece0]"}`}>
          {subscribed ? t("subscribed") : t("subscribe")}
        </button>
        <button type="button" onClick={onToggleFollow} className={`rounded-full px-3 py-2 text-xs font-bold transition ${followed ? "bg-[#d8fa6d] text-[#0b0d0b]" : "border border-white/15 text-white hover:border-[#d8fa6d] hover:text-[#d8fa6d]"}`}>
          {followed ? t("following") : t("follow")}
        </button>
      </div>
    </div>
  );
}

function MiniBeat({ beat, active, onPlay }: { beat: PublicCatalogBeat; active: boolean; onPlay: () => void }) {
  const { t } = useLanguage();
  return (
    <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.035] p-3">
      <button type="button" onClick={onPlay} aria-label={`${active ? t("hide") : t("play")} ${beat.title}`} className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#d8fa6d] text-[#0b0d0b] transition hover:scale-105">
        <Play size={15} fill="currentColor" />
      </button>
      <div className="min-w-0 flex-1">
        <div className="flex items-center justify-between gap-3">
          <p className="truncate text-sm font-semibold text-white">{beat.title}</p>
          <span className="shrink-0 text-[11px] text-white/35">{formatDate(beat.createdAt)}</span>
        </div>
        <p className="mt-1 truncate text-xs text-white/40">{beat.producer.displayName} · {beat.genre ?? t("newVibe")} · {durationLabel(durationFor(beat))}</p>
      </div>
    </div>
  );
}

export function DiscoveryHub({
  beats,
  kits,
  filteredBeats,
  filters,
  onFiltersChange,
  searchTerm,
  onSearchTermChange,
  genre,
  onGenreChange,
  genres,
  activeBeat,
  onPlay,
  historyIds,
  activeTab,
  onTabChange,
  followedProducers,
  subscribedProducers,
  notificationProducers,
  onToggleFollow,
  onToggleSubscribe,
  onToggleProducerNotifications,
  kitAlerts,
  discountAlerts,
  onToggleKitAlerts,
  onToggleDiscountAlerts,
  savedSearches,
  onSaveSearch,
  onUseSavedSearch,
  onDeleteSavedSearch,
}: Props) {
  const { t } = useLanguage();
  const producers = useMemo(() => profileMap(beats), [beats]);
  const followed = useMemo(() => producers.filter((producer) => followedProducers.includes(producer.username)), [followedProducers, producers]);
  const history = useMemo(() => historyIds.map((id) => beats.find((beat) => beat.id === id)).filter(Boolean) as PublicCatalogBeat[], [beats, historyIds]);
  const latestFeed = useMemo(() => {
    const source = followed.length > 0 ? followed.flatMap((producer) => producer.beats) : beats;
    return [...source].sort((a, b) => new Date(b.createdAt ?? 0).getTime() - new Date(a.createdAt ?? 0).getTime()).slice(0, 4);
  }, [beats, followed]);
  const recommendation = filteredBeats[0] ?? beats[0];

  const updateFilters = <K extends keyof DiscoveryFilters>(key: K, value: DiscoveryFilters[K]) => {
    onFiltersChange({ ...filters, [key]: value });
  };

  return (
    <div className="mt-8 space-y-5">
      <div className="rounded-[1.75rem] border border-[#d8fa6d]/20 bg-gradient-to-br from-[#182018] to-[#111510] p-5 sm:p-6">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.22em] text-[#d8fa6d]"><Radio size={14} /> {t("soundRadar")}</div>
            <h3 className="mt-3 text-2xl font-black tracking-[-0.05em] text-white sm:text-3xl">{t("discoveryTitle")}</h3>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-white/45">{t("discoveryDescription")}</p>
          </div>
          <div className="flex shrink-0 items-center gap-2 text-xs text-white/45"><Users size={15} /> {followedProducers.length} {t("followingCount")} <span className="text-white/20">·</span> {savedSearches.length} {t("savedSearchesCount")}</div>
        </div>
        <div className="mt-6 grid gap-2 sm:grid-cols-4">
          {[
            ["forYou", <Sparkles key="forYou-icon" size={15} />, t("forYou")],
            ["following", <UserPlus key="following-icon" size={15} />, t("following")],
            ["history", <History key="history-icon" size={15} />, t("history")],
            ["saved", <Bookmark key="saved-icon" size={15} />, t("saved")],
          ].map(([id, icon, label]) => (
            <button key={id as string} type="button" onClick={() => onTabChange(id as DiscoveryTab)} className={`flex items-center justify-center gap-2 rounded-xl px-3 py-3 text-xs font-bold transition ${activeTab === id ? "bg-[#d8fa6d] text-[#0b0d0b]" : "border border-white/10 text-white/50 hover:border-white/25 hover:text-white"}`}>
              {icon} {label}
            </button>
          ))}
        </div>
      </div>

      <div className="rounded-2xl border border-white/10 bg-white/[0.035] p-3">
        <div className="flex flex-col gap-3 lg:flex-row">
          <label className="flex min-w-0 flex-1 items-center gap-3 rounded-xl bg-white/[0.06] px-4 py-3 text-white/45">
            {filters.semantic ? <Sparkles size={18} className="text-[#d8fa6d]" /> : <Search size={18} />}
            <span className="sr-only">{t("searchBeats", "Search beats")}</span>
            <input value={searchTerm} onChange={(event) => onSearchTermChange(event.target.value)} className="w-full bg-transparent text-sm text-white outline-none placeholder:text-white/40" placeholder={t("searchPlaceholder")} />
          </label>
          <button type="button" onClick={() => updateFilters("semantic", !filters.semantic)} className={`flex items-center justify-center gap-2 rounded-xl px-4 py-3 text-xs font-bold transition ${filters.semantic ? "bg-[#d8fa6d] text-[#0b0d0b]" : "border border-[#d8fa6d]/30 text-[#d8fa6d] hover:bg-[#d8fa6d]/10"}`}><Sparkles size={15} /> {filters.semantic ? t("aiActive") : t("searchWithAI")}</button>
          <button type="button" onClick={onSaveSearch} className="flex items-center justify-center gap-2 rounded-xl border border-white/10 px-4 py-3 text-xs font-bold text-white/65 transition hover:border-white/25 hover:text-white"><Save size={15} /> {t("saveSearch")}</button>
        </div>
        <div className="mt-3 flex gap-2 overflow-x-auto pb-1">
          {genres.map((item) => <button key={item} type="button" onClick={() => onGenreChange(item)} className={`whitespace-nowrap rounded-xl px-4 py-2.5 text-xs font-bold transition ${genre === item ? "bg-white text-[#0b0d0b]" : "border border-white/10 text-white/45 hover:text-white"}`}>{item}</button>)}
        </div>
        <div className="mt-3 flex flex-wrap items-center gap-2 border-t border-white/10 pt-3">
          <span className="mr-1 flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.16em] text-white/35"><ListFilter size={14} /> {t("filters")}</span>
          <select aria-label={t("duration")} value={filters.duration} onChange={(event) => updateFilters("duration", event.target.value as DiscoveryFilters["duration"])} className="filter-select"><option value="all">{t("duration")}</option><option value="short">{t("shortDuration")}</option><option value="medium">{t("mediumDuration")}</option><option value="long">{t("longDuration")}</option></select>
          <select aria-label={t("licenseType")} value={filters.license} onChange={(event) => updateFilters("license", event.target.value as DiscoveryFilters["license"])} className="filter-select"><option value="all">{t("license")}</option><option value="BASIC">Basic</option><option value="PREMIUM">Premium</option><option value="UNLIMITED">Unlimited</option><option value="EXCLUSIVE">Exclusive</option></select>
          <select aria-label={t("priceRange")} value={filters.price} onChange={(event) => updateFilters("price", event.target.value as DiscoveryFilters["price"])} className="filter-select"><option value="all">{t("priceRange")}</option><option value="free">{t("free")}</option><option value="under-10k">{t("upTo10k")}</option><option value="under-25k">{t("upTo25k")}</option><option value="over-25k">{t("over25k")}</option></select>
          <select aria-label={t("includedFiles")} value={filters.files} onChange={(event) => updateFilters("files", event.target.value as DiscoveryFilters["files"])} className="filter-select"><option value="all">{t("includedFiles")}</option><option value="wav">WAV</option><option value="stems">Stems</option><option value="midi">MIDI</option></select>
          <button type="button" onClick={() => updateFilters("verifiedOnly", !filters.verifiedOnly)} className={`rounded-xl border px-3 py-2.5 text-xs font-bold transition ${filters.verifiedOnly ? "border-[#9eece0]/50 bg-[#9eece0]/10 text-[#9eece0]" : "border-white/10 text-white/45 hover:text-white"}`}><CheckCircle2 size={14} className="mr-1.5 inline" /> {t("verified")}</button>
          <select aria-label={t("sortResults")} value={filters.sort} onChange={(event) => updateFilters("sort", event.target.value as DiscoveryFilters["sort"])} className="filter-select ml-auto"><option value="relevance">{t("relevance")}</option><option value="conversion">{t("conversion")}</option><option value="newest">{t("newest")}</option><option value="oldest">{t("oldest")}</option></select>
        </div>
        {filters.semantic && <div className="mt-3 flex items-start gap-2 rounded-xl border border-[#d8fa6d]/20 bg-[#d8fa6d]/[0.06] px-3 py-2.5 text-xs leading-5 text-white/60"><Sparkles size={14} className="mt-0.5 shrink-0 text-[#d8fa6d]" /> {t("semanticHint")}</div>}
      </div>

      {activeTab === "forYou" && (
        <>
        <div className="grid gap-5 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="rounded-2xl border border-white/10 bg-white/[0.025] p-5">
            <div className="flex items-center justify-between gap-3"><div><p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#9eece0]"><TrendingUp size={14} /> {t("releaseFeed")}</p><p className="mt-2 text-sm text-white/45">{t("releaseFeedDescription")}</p></div><span className="rounded-full bg-white/[0.07] px-3 py-1 text-[11px] text-white/45">{t("realTime")}</span></div>
            <div className="mt-5 space-y-2">{latestFeed.length > 0 ? latestFeed.map((beat) => <MiniBeat key={beat.id} beat={beat} active={activeBeat === beat.id} onPlay={() => onPlay(beat)} />) : <p className="rounded-xl border border-dashed border-white/15 p-5 text-center text-sm text-white/40">{t("noReleases")}</p>}</div>
          </div>
          <div className="rounded-2xl border border-[#ff846c]/25 bg-[#ff846c]/[0.08] p-5">
            <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#ffb2a3]"><Star size={14} fill="currentColor" /> {t("explainableRecommendation")}</p>
            {recommendation ? <><h4 className="mt-4 text-xl font-black text-white">{recommendation.title}</h4><p className="mt-2 text-sm leading-6 text-white/60">{t("recommendationReason")} <span className="font-semibold text-white">{recommendation.genre ?? t("yourSearch")}</span>{recommendation.mood ? `, mood ${recommendation.mood}` : ""} {t("goodCommunityResponse")}</p><div className="mt-5 flex flex-wrap gap-2"><span className="rounded-full bg-white/10 px-3 py-1.5 text-xs text-white/65">{recommendation.likeCount} likes</span><span className="rounded-full bg-white/10 px-3 py-1.5 text-xs text-white/65">{recommendation.bpm ?? "—"} BPM</span><button type="button" onClick={() => onPlay(recommendation)} className="ml-auto flex items-center gap-2 rounded-full bg-[#ff846c] px-3 py-1.5 text-xs font-bold text-[#0b0d0b]"><Play size={13} fill="currentColor" /> {t("listen")}</button></div></> : <p className="mt-4 text-sm text-white/50">{t("startListeningRecommendations")}</p>}
          </div>
        </div>
        <div className="mt-5 rounded-2xl border border-white/10 bg-white/[0.025] p-5">
          <div className="flex items-end justify-between gap-3">
            <div><p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#d8fa6d]"><UserPlus size={14} /> {t("producersToFollow")}</p><p className="mt-2 text-sm text-white/45">{t("buildYourFeed")}</p></div>
            <span className="text-xs text-white/35">{t("recommended")}</span>
          </div>
          <div className="mt-5 grid gap-3 xl:grid-cols-2">{producers.slice(0, 4).map((producer) => <ProducerRow key={producer.username} producer={producer} followed={followedProducers.includes(producer.username)} subscribed={subscribedProducers.includes(producer.username)} notifications={notificationProducers.includes(producer.username)} onToggleFollow={() => onToggleFollow(producer.username)} onToggleSubscribe={() => onToggleSubscribe(producer.username)} onToggleNotifications={() => onToggleProducerNotifications(producer.username)} />)}</div>
        </div>
        </>
      )}

      {activeTab === "following" && (
        <div className="grid gap-5 lg:grid-cols-[1.15fr_0.85fr]">
          <div className="space-y-3"><div className="mb-4 flex items-end justify-between"><div><p className="text-xs font-bold uppercase tracking-[0.18em] text-[#d8fa6d]">{t("yourNetwork")}</p><h4 className="mt-2 text-xl font-black text-white">{t("producersToFollow")}</h4></div><span className="text-xs text-white/35">{followed.length} {t("active")}</span></div>{followed.length > 0 ? followed.map((producer) => <ProducerRow key={producer.username} producer={producer} followed={true} subscribed={subscribedProducers.includes(producer.username)} notifications={notificationProducers.includes(producer.username)} onToggleFollow={() => onToggleFollow(producer.username)} onToggleSubscribe={() => onToggleSubscribe(producer.username)} onToggleNotifications={() => onToggleProducerNotifications(producer.username)} />) : <div className="rounded-2xl border border-dashed border-white/15 p-8 text-center"><UserPlus className="mx-auto text-[#d8fa6d]" size={26} /><p className="mt-3 font-semibold text-white">{t("noFollowing")}</p><p className="mt-2 text-sm text-white/45">{t("followToFeed")}</p></div>}</div>
          <div className="rounded-2xl border border-white/10 bg-white/[0.025] p-5"><p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#9eece0]"><Clock3 size={14} /> {t("latestReleases")}</p><div className="mt-5 space-y-2">{latestFeed.slice(0, 4).map((beat) => <MiniBeat key={beat.id} beat={beat} active={activeBeat === beat.id} onPlay={() => onPlay(beat)} />)}</div></div>
        </div>
      )}

      {activeTab === "history" && <div className="rounded-2xl border border-white/10 bg-white/[0.025] p-5"><div className="flex items-end justify-between"><div><p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#9eece0]"><Headphones size={14} /> {t("keepListening")}</p><h4 className="mt-2 text-xl font-black text-white">{t("recentHistory")}</h4></div><span className="text-xs text-white/35">{history.length} {t("plays")}</span></div><div className="mt-5 grid gap-2 md:grid-cols-2">{history.length > 0 ? history.map((beat) => <MiniBeat key={beat.id} beat={beat} active={activeBeat === beat.id} onPlay={() => onPlay(beat)} />) : <div className="col-span-full rounded-xl border border-dashed border-white/15 p-8 text-center"><History className="mx-auto text-white/35" size={26} /><p className="mt-3 font-semibold text-white">{t("historyEmpty")}</p><p className="mt-2 text-sm text-white/45">{t("historyEmptyHint")}</p></div>}</div></div>}

      {activeTab === "saved" && <div className="grid gap-5 lg:grid-cols-[1fr_0.8fr]"><div className="rounded-2xl border border-white/10 bg-white/[0.025] p-5"><div className="flex items-end justify-between"><div><p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#d8fa6d]"><Bookmark size={14} /> {t("savedSearchesTitle")}</p><h4 className="mt-2 text-xl font-black text-white">{t("returnToFindings")}</h4></div><span className="text-xs text-white/35">{savedSearches.length} {t("savedCount")}</span></div><div className="mt-5 space-y-2">{savedSearches.length > 0 ? savedSearches.map((savedSearch) => <div key={savedSearch.id} className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.035] p-3"><div className="min-w-0 flex-1"><p className="truncate text-sm font-semibold text-white">{savedSearch.label}</p><p className="mt-1 truncate text-xs text-white/40">{savedSearch.query || t("allSounds")} · {savedSearch.genre}</p></div><button type="button" onClick={() => onUseSavedSearch(savedSearch)} className="rounded-full bg-white/[0.08] px-3 py-2 text-xs font-bold text-white hover:bg-[#d8fa6d] hover:text-[#0b0d0b]">{t("use")}</button><button type="button" onClick={() => onDeleteSavedSearch(savedSearch.id)} aria-label={`${t("removeSavedSearch")} ${savedSearch.label}`} className="text-white/30 hover:text-[#ff846c]"><X size={15} /></button></div>) : <p className="rounded-xl border border-dashed border-white/15 p-7 text-center text-sm text-white/40">{t("saveCurrentSearchHint")}</p>}</div></div><div className="rounded-2xl border border-[#9eece0]/20 bg-[#9eece0]/[0.06] p-5"><p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#9eece0]"><BellRing size={14} /> {t("alertsSummary")}</p><h4 className="mt-3 text-xl font-black text-white">{t("yourWeek")}</h4><p className="mt-2 text-sm leading-6 text-white/50">{t("weeklySummary")}</p><div className="mt-5 space-y-2"><button type="button" onClick={onToggleKitAlerts} className={`flex w-full items-center justify-between rounded-xl border px-3 py-3 text-left text-xs font-semibold transition ${kitAlerts ? "border-[#9eece0]/35 bg-[#9eece0]/10 text-white" : "border-white/10 text-white/45"}`}><span className="flex items-center gap-2"><Package size={15} /> {t("newSoundKits")}</span><span className={`h-5 w-9 rounded-full p-1 transition ${kitAlerts ? "bg-[#9eece0]" : "bg-white/15"}`}><span className={`block h-3 w-3 rounded-full bg-[#0b0d0b] transition ${kitAlerts ? "translate-x-4" : ""}`} /></span></button><button type="button" onClick={onToggleDiscountAlerts} className={`flex w-full items-center justify-between rounded-xl border px-3 py-3 text-left text-xs font-semibold transition ${discountAlerts ? "border-[#ff846c]/35 bg-[#ff846c]/10 text-white" : "border-white/10 text-white/45"}`}><span className="flex items-center gap-2"><TrendingUp size={15} /> {t("discountsOffers")}</span><span className={`h-5 w-9 rounded-full bg-white/15 p-1 transition ${discountAlerts ? "bg-[#ff846c]" : ""}`}><span className={`block h-3 w-3 rounded-full bg-[#0b0d0b] transition ${discountAlerts ? "translate-x-4" : ""}`} /></span></button></div><div className="mt-5 rounded-xl bg-black/15 p-3 text-xs leading-5 text-white/45"><Check size={14} className="mr-1 inline text-[#9eece0]" /> {t("nextSummary")} · {kits.length} kits</div></div></div>}
    </div>
  );
}
