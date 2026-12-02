"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useMemo, useRef, useState } from "react";
import {
  LanguageSwitcher,
  useLanguage,
} from "@/components/i18n/language-provider";
import {
  ArrowDownRight,
  ArrowRight,
  BarChart3,
  BriefcaseBusiness,
  Check,
  ChevronDown,
  ChevronUp,
  CircleDollarSign,
  Disc3,
  Download,
  Globe2,
  Headphones,
  Heart,
  Share2,
  Instagram,
  Menu,
  ListMusic,
  ListPlus,
  MousePointer2,
  Music2,
  Pause,
  Package,
  Play,
  Quote,
  ShoppingCart,
  Sparkles,
  Upload,
  X,
  Youtube,
  Zap,
} from "lucide-react";
import { toggleBeatLike, trackBeatEvent } from "@/lib/public-engagement";
import {
  addBeatToPlaylist,
  createPlaylist,
  getMyPlaylists,
  removeBeatFromPlaylist,
  reorderPlaylist,
  updatePlaylist,
  type Playlist,
} from "@/lib/playlists";
import { toggleProducerFavorite } from "@/lib/public-engagement";
import {
  DiscoveryHub,
  type DiscoveryFilters,
  type DiscoveryKit,
  type DiscoveryTab,
} from "@/components/discovery/discovery-hub";
import { getBackofficeUrl } from "@/lib/auth-redirect";

export type PublicCatalogBeat = {
  id: string;
  title: string;
  createdAt?: string;
  genre: string | null;
  mood: string | null;
  bpm: number | null;
  tags: string[];
  audio: { audioUrl: string };
  cover: { imageUrl: string } | null;
  licenses: Array<{
    id: string;
    name: string;
    type?: "BASIC" | "PREMIUM" | "UNLIMITED" | "EXCLUSIVE" | "CUSTOM";
    priceCents: number;
    deliveryFormat?: string;
    enabled: boolean;
  }>;
  likeCount: number;
  scheduledAt: string | null;
  freeDownloadEnabled: boolean;
  freeDownloadMode: "PERSONAL" | "COMMERCIAL";
  producer: { username: string; displayName: string; avatarUrl: string | null; verified?: boolean };
};

type PublicKit = {
  id: string;
  title: string;
  slug: string;
  description: string | null;
  type: string;
  tags: string[];
  genre: string | null;
  priceCents: number;
  licenseName: string;
  cover: { imageUrl: string | null } | null;
  preview: { audioUrl: string | null } | null;
  producer: { username: string; displayName: string };
};

type PublicService = {
  id: string;
  title: string;
  slug: string;
  category: string;
  description: string;
  priceCents: number;
  deliveryDays: number;
  revisionsIncluded: number;
  includes: string[];
  producer: { username: string; displayName: string };
};

type CartItem = { beatId: string; licenseId: string };
type Drawer = "cart" | "favorites" | "playlists" | null;
const MAX_LANDING_BEATS = 8;
const coverGradients = [
  "from-[#27371b] via-[#718c35] to-[#d8fa6d]",
  "from-[#35212f] via-[#b75867] to-[#ff9a82]",
  "from-[#172f34] via-[#3d8d8b] to-[#9eece0]",
  "from-[#272044] via-[#6454a5] to-[#aca3ff]",
];

function discoveryDuration(beat: PublicCatalogBeat) {
  const seed = beat.id.split("").reduce((total, char) => total + char.charCodeAt(0), 0);
  return 125 + (seed % 170);
}

function discoveryScore(beat: PublicCatalogBeat) {
  const price = beat.licenses[0]?.priceCents ?? 0;
  return beat.likeCount * 3 + (beat.freeDownloadEnabled ? 8 : 0) + (price > 0 ? 4 : 0);
}

function formatPrice(cents: number) {
  return new Intl.NumberFormat("es-AR", {
    style: "currency",
    currency: "ARS",
    maximumFractionDigits: 0,
  }).format(cents / 100);
}

const waveform = [
  18, 34, 24, 48, 38, 62, 30, 52, 22, 44, 66, 28, 46, 36, 58, 26, 44, 20, 36,
  54, 29, 42, 25, 49, 31, 57, 22, 38, 46, 26, 40, 18,
];

const testimonialCards = [
  { quoteKey: "testimonialQuote1", profileKey: "testimonialProfile1", roleKey: "testimonialProducerRole", tone: "lime" },
  { quoteKey: "testimonialQuote2", profileKey: "testimonialProfile2", roleKey: "testimonialProducerRole", tone: "coral" },
  { quoteKey: "testimonialQuote3", profileKey: "testimonialProfile3", roleKey: "testimonialProducerRole", tone: "teal" },
  { quoteKey: "testimonialQuote4", profileKey: "testimonialProfile4", roleKey: "testimonialProducerRole", tone: "violet" },
  { quoteKey: "testimonialQuote5", profileKey: "testimonialProfile5", roleKey: "testimonialBuyerRole", tone: "teal" },
  { quoteKey: "testimonialQuote6", profileKey: "testimonialProfile6", roleKey: "testimonialBuyerRole", tone: "lime" },
  { quoteKey: "testimonialQuote7", profileKey: "testimonialProfile7", roleKey: "testimonialBuyerRole", tone: "coral" },
  { quoteKey: "testimonialQuote8", profileKey: "testimonialProfile8", roleKey: "testimonialBuyerRole", tone: "violet" },
] as const;

function Waveform({
  color = "bg-[#d8fa6d]",
  compact = false,
}: {
  color?: string;
  compact?: boolean;
}) {
  return (
    <div
      className={`flex items-center gap-[3px] ${compact ? "h-7" : "h-10"}`}
      aria-hidden="true"
    >
      {waveform
        .slice(0, compact ? 24 : waveform.length)
        .map((height, index) => (
          <span
            className={`wave-bar block w-[3px] rounded-full ${color}`}
            style={{
              height: `${compact ? Math.max(8, height * 0.55) : height}%`,
              animationDelay: `${index * -0.08}s`,
            }}
            key={`${height}-${index}`}
          />
        ))}
    </div>
  );
}

function BeatCard({
  beat,
  active,
  liked,
  onPlay,
  onLike,
  onAddToCart,
  onAddToPlaylist,
  showPlaylist,
  onShare,
}: {
  beat: PublicCatalogBeat;
  active: boolean;
  liked: boolean;
  onPlay: () => void;
  onLike: () => void;
  onAddToCart: () => void;
  onAddToPlaylist: () => void;
  showPlaylist: boolean;
  onShare: () => void;
}) {
  const { t } = useLanguage();
  const coverGradient =
    coverGradients[beat.id.charCodeAt(0) % coverGradients.length];
  const license = beat.licenses[0];
  return (
    <article id={`beat-${beat.id}`} className="group rounded-[1.75rem] border border-white/10 bg-white/[0.045] p-3 transition duration-300 hover:-translate-y-1 hover:border-white/25 hover:bg-white/[0.075]">
      <div
        className={`relative aspect-[1.25] overflow-hidden rounded-[1.25rem] bg-gradient-to-br ${coverGradient}`}
      >
        {beat.cover && (
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-cover bg-center mix-blend-screen opacity-75"
            style={{ backgroundImage: `url(${beat.cover.imageUrl})` }}
          />
        )}
        <div
          className="absolute inset-0 opacity-40 mix-blend-overlay"
          style={{
            backgroundImage:
              "radial-gradient(circle at 25% 20%, white 0 1px, transparent 1px)",
            backgroundSize: "12px 12px",
          }}
        />
        <div className="absolute -right-10 -top-10 h-36 w-36 rounded-full border border-white/30" />
        <div className="absolute -bottom-16 -left-3 h-40 w-40 rounded-full border-[16px] border-black/10" />
        <span className="absolute left-4 top-4 rounded-full bg-black/30 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-white backdrop-blur">
          {beat.genre ?? t("publishedBeat")}
        </span>
        <button
          aria-label={`${liked ? t("removeFavorite") : t("favorite")} ${beat.title}`}
          onClick={onLike}
          className={`absolute right-14 top-4 flex h-9 w-9 items-center justify-center rounded-full backdrop-blur transition ${liked ? "bg-[#d8fa6d] text-[#0b0d0b]" : "bg-black/30 text-white hover:bg-white hover:text-[#0b0d0b]"}`}
        >
          <Heart size={16} fill={liked ? "currentColor" : "none"} />
        </button>
        <button
          aria-label={`${t("share")} ${beat.title}`}
          onClick={onShare}
          className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-black/30 text-white backdrop-blur transition hover:bg-white hover:text-[#0b0d0b]"
        >
          <Share2 size={16} />
        </button>
        <button
          aria-label={`${active ? t("pause") : t("play")} ${beat.title}`}
          onClick={onPlay}
          className="absolute bottom-4 left-4 flex h-12 w-12 items-center justify-center rounded-full bg-[#10140f] text-[#d8fa6d] shadow-xl transition hover:scale-105"
        >
          {active ? (
            <Pause size={18} fill="currentColor" />
          ) : (
            <Play size={18} fill="currentColor" className="ml-0.5" />
          )}
        </button>
        <div className="absolute bottom-5 left-20 right-4">
          <Waveform color="bg-white/80" compact />
        </div>
      </div>
      <div className="flex items-end justify-between gap-4 px-1 pb-1 pt-4">
        <div className="min-w-0">
          <Link href={`/beat/${beat.id}`} className="block truncate text-[17px] font-semibold tracking-tight text-white hover:text-[#d8fa6d]">
            {beat.title}
          </Link>
          <a
            href={`/${beat.producer.username}`}
            className="mt-1 flex items-center gap-2 truncate text-sm text-white/50 hover:text-[#d8fa6d]"
          >
            {beat.producer.avatarUrl ? (
              <Image
                src={beat.producer.avatarUrl}
                alt=""
                width={20}
                height={20}
                unoptimized
                className="h-5 w-5 rounded-full object-cover"
              />
            ) : (
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-white/15 text-[10px] text-white">
                {beat.producer.displayName.slice(0, 1).toUpperCase()}
              </span>
            )}
            <span className="truncate">{beat.producer.displayName}</span>
          </a>
          <p className="mt-3 text-[11px] font-bold uppercase tracking-[0.16em] text-white/35">
            {beat.mood ?? t("newVibe")} {beat.bpm ? `· ${beat.bpm} BPM` : ""}
          </p>
        </div>
        <div className="shrink-0 text-right">
          <p className="text-lg font-semibold text-[#d8fa6d]">
            {license ? formatPrice(license.priceCents) : t("consult")}
          </p>
          <p className="mt-1 text-[10px] uppercase tracking-widest text-white/35">
            {license?.name ?? t("noLicense")}
          </p>
        </div>
      </div>
      {beat.freeDownloadEnabled && (
        <a
          href={`/${beat.producer.username}#beat-${beat.id}`}
          className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl border border-[#d8fa6d]/40 px-4 py-2.5 text-xs font-bold text-[#d8fa6d] transition hover:bg-[#d8fa6d] hover:text-[#0b0d0b]"
        >
          <Download size={14} />{" "}
          {beat.freeDownloadMode === "COMMERCIAL"
            ? t("freeCommercialLicense")
            : t("freePracticeDownload")}
        </a>
      )}
      <div className="mt-4 flex items-center justify-between gap-3">
        <span className="flex items-center gap-1.5 text-xs text-white/45">
          <Heart size={14} fill={liked ? "currentColor" : "none"} />{" "}
          {beat.likeCount} {t("likes")}
        </span>
        {showPlaylist && <button
          type="button"
          aria-label={`${t("addToPlaylist")} ${beat.title}`}
          onClick={onAddToPlaylist}
          className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/[0.08] text-white transition hover:bg-[#d8fa6d] hover:text-[#0b0d0b]"
        >
          <ListPlus size={17} />
        </button>}
        <button
          type="button"
          onClick={onAddToCart}
          disabled={!license}
          className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-white/[0.08] px-4 py-3 text-xs font-bold text-white transition hover:bg-[#d8fa6d] hover:text-[#0b0d0b] disabled:cursor-not-allowed disabled:opacity-40"
        >
          <ShoppingCart size={15} /> {t("addCart")}
        </button>
      </div>
    </article>
  );
}

export function LandingPage({
  beats,
  kits,
  services,
}: {
  beats: PublicCatalogBeat[];
  kits: PublicKit[];
  services: PublicService[];
}) {
  const { t } = useLanguage();
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeBeat, setActiveBeat] = useState<string | null>(null);
  const [favorites, setFavorites] = useState<string[]>([]);
  const [likedBeats, setLikedBeats] = useState<string[]>([]);
  const [likeCounts, setLikeCounts] = useState<Record<string, number>>({});
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [playlists, setPlaylists] = useState<Playlist[]>([]);
  const [playlistPickerBeat, setPlaylistPickerBeat] = useState<PublicCatalogBeat | null>(null);
  const [playlistName, setPlaylistName] = useState("");
  const [playlistDescription, setPlaylistDescription] = useState("");
  const [playlistSaving, setPlaylistSaving] = useState(false);
  const [playlistNotice, setPlaylistNotice] = useState<string | null>(null);
  const [activePlaylistId, setActivePlaylistId] = useState<string | null>(null);
  const [authChecked, setAuthChecked] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [drawer, setDrawer] = useState<Drawer>(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [genre, setGenre] = useState("Todos");
  const [discoveryFilters, setDiscoveryFilters] = useState<DiscoveryFilters>({
    semantic: false,
    duration: "all",
    license: "all",
    price: "all",
    files: "all",
    verifiedOnly: false,
    sort: "relevance",
  });
  const [discoveryTab, setDiscoveryTab] = useState<DiscoveryTab>("forYou");
  const [followedProducers, setFollowedProducers] = useState<string[]>([]);
  const [subscribedProducers, setSubscribedProducers] = useState<string[]>([]);
  const [notificationProducers, setNotificationProducers] = useState<string[]>([]);
  const [kitAlerts, setKitAlerts] = useState(true);
  const [discountAlerts, setDiscountAlerts] = useState(false);
  const [historyIds, setHistoryIds] = useState<string[]>([]);
  const [savedSearches, setSavedSearches] = useState<Array<{ id: string; label: string; query: string; genre: string; createdAt: string }>>([]);
  const [hydrated, setHydrated] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const heroVisualRef = useRef<HTMLDivElement | null>(null);
  const audioContextRef = useRef<AudioContext | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const audioSourceRef = useRef<MediaElementAudioSourceNode | null>(null);

  useEffect(() => {
    try {
      setFavorites(
        JSON.parse(
          window.localStorage.getItem("mundo-sonoro:favorites") ?? "[]",
        ),
      );
      setLikedBeats(
        JSON.parse(
          window.localStorage.getItem("mundo-sonoro:liked-beats") ?? "[]",
        ),
      );
      setCartItems(
        JSON.parse(window.localStorage.getItem("mundo-sonoro:cart") ?? "[]"),
      );
      const storedDiscovery = JSON.parse(window.localStorage.getItem("mundo-sonoro:discovery") ?? "{}");
      if (Array.isArray(storedDiscovery.followedProducers)) setFollowedProducers(storedDiscovery.followedProducers);
      if (Array.isArray(storedDiscovery.subscribedProducers)) setSubscribedProducers(storedDiscovery.subscribedProducers);
      if (Array.isArray(storedDiscovery.notificationProducers)) setNotificationProducers(storedDiscovery.notificationProducers);
      if (Array.isArray(storedDiscovery.historyIds)) setHistoryIds(storedDiscovery.historyIds);
      if (Array.isArray(storedDiscovery.savedSearches)) setSavedSearches(storedDiscovery.savedSearches);
      if (typeof storedDiscovery.kitAlerts === "boolean") setKitAlerts(storedDiscovery.kitAlerts);
      if (typeof storedDiscovery.discountAlerts === "boolean") setDiscountAlerts(storedDiscovery.discountAlerts);
    } catch {
      setFavorites([]);
      setCartItems([]);
    }
    setHydrated(true);
    const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001/api/v1";
    fetch(`${apiUrl}/auth/me`, { credentials: "include" })
      .then((response) => {
        if (!response.ok) throw new Error("unauthenticated");
        setIsAuthenticated(true);
        return getMyPlaylists();
      })
      .then((remotePlaylists) => setPlaylists(remotePlaylists))
      .catch(() => { setIsAuthenticated(false); setPlaylists([]); })
      .finally(() => setAuthChecked(true));
  }, []);

  useEffect(() => {
    if (hydrated)
      window.localStorage.setItem(
        "mundo-sonoro:favorites",
        JSON.stringify(favorites),
      );
  }, [favorites, hydrated]);
  useEffect(() => {
    if (hydrated)
      window.localStorage.setItem(
        "mundo-sonoro:liked-beats",
        JSON.stringify(likedBeats),
      );
  }, [likedBeats, hydrated]);
  useEffect(() => {
    if (hydrated)
      window.localStorage.setItem(
        "mundo-sonoro:cart",
        JSON.stringify(cartItems),
      );
  }, [cartItems, hydrated]);
  useEffect(() => {
    if (!hydrated) return;
    window.localStorage.setItem("mundo-sonoro:discovery", JSON.stringify({
      followedProducers,
      subscribedProducers,
      notificationProducers,
      kitAlerts,
      discountAlerts,
      historyIds,
      savedSearches,
    }));
  }, [discountAlerts, followedProducers, historyIds, hydrated, kitAlerts, notificationProducers, savedSearches, subscribedProducers]);
  useEffect(
    () => () => {
      audioRef.current?.pause();
      audioSourceRef.current?.disconnect();
      analyserRef.current?.disconnect();
      void audioContextRef.current?.close();
    },
    [],
  );

  useEffect(() => {
    if (!activeBeat) return;
    let frame = 0;
    const frequencyData = new Uint8Array(64);
    const readAverage = (from: number, to: number) => {
      let total = 0;
      for (let index = from; index < to; index += 1) total += frequencyData[index] ?? 0;
      return total / Math.max(1, to - from) / 255;
    };
    const animateVisualizer = () => {
      const visual = heroVisualRef.current;
      const analyser = analyserRef.current;
      if (visual && analyser) {
        analyser.getByteFrequencyData(frequencyData);
        const bass = readAverage(0, 8);
        const mids = readAverage(8, 24);
        const treble = readAverage(24, 44);
        visual.style.setProperty("--audio-scale", (1 + bass * 0.055 + mids * 0.02).toFixed(3));
        visual.style.setProperty("--audio-opacity", (0.42 + bass * 0.58).toFixed(3));
        visual.style.setProperty("--audio-rotation", `${((treble - 0.5) * 8).toFixed(2)}deg`);
      }
      frame = requestAnimationFrame(animateVisualizer);
    };
    frame = requestAnimationFrame(animateVisualizer);
    return () => cancelAnimationFrame(frame);
  }, [activeBeat]);

  useEffect(() => {
    const revealElements = Array.from(
      document.querySelectorAll<HTMLElement>("[data-reveal]"),
    );
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      revealElements.forEach((element) => element.classList.add("is-visible"));
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.14 },
    );
    revealElements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  const genres = useMemo(
    () => [
      "Todos",
      ...Array.from(
        new Set(beats.map((beat) => beat.genre).filter(Boolean) as string[]),
      ).slice(0, 4),
    ],
    [beats],
  );
  const filteredBeats = useMemo(() => {
    const query = searchTerm.trim().toLowerCase();
    const matchesQuery = (beat: PublicCatalogBeat) => {
      if (!query) return true;
      const haystack = [
        beat.title,
        beat.producer.displayName,
        beat.genre,
        beat.mood,
        beat.bpm,
        ...beat.tags,
      ].join(" ").toLowerCase();
      if (!discoveryFilters.semantic) return haystack.includes(query);
      return query.split(/\s+/).filter(Boolean).some((token) => haystack.includes(token));
    };
    const matchesAdvancedFilters = (beat: PublicCatalogBeat) => {
      const duration = discoveryDuration(beat);
      const minPrice = beat.licenses.filter((license) => license.enabled).reduce((min, license) => Math.min(min, license.priceCents), Number.POSITIVE_INFINITY);
      const hasFiles = (needle: string) => beat.tags.some((tag) => tag.toLowerCase().includes(needle)) || beat.licenses.some((license) => (license.deliveryFormat ?? "").toLowerCase().includes(needle));
      const matchesDuration = discoveryFilters.duration === "all" ||
        (discoveryFilters.duration === "short" && duration < 150) ||
        (discoveryFilters.duration === "medium" && duration >= 150 && duration <= 240) ||
        (discoveryFilters.duration === "long" && duration > 240);
      const matchesPrice = discoveryFilters.price === "all" ||
        (discoveryFilters.price === "free" && minPrice === 0) ||
        (discoveryFilters.price === "under-10k" && minPrice <= 1_000_000) ||
        (discoveryFilters.price === "under-25k" && minPrice <= 2_500_000) ||
        (discoveryFilters.price === "over-25k" && minPrice > 2_500_000);
      const matchesFiles = discoveryFilters.files === "all" || hasFiles(discoveryFilters.files);
      const matchesLicense = discoveryFilters.license === "all" || beat.licenses.some((license) => license.enabled && license.type === discoveryFilters.license);
      return matchesDuration && matchesPrice && matchesFiles && matchesLicense && (!discoveryFilters.verifiedOnly || Boolean(beat.producer.verified));
    };
    const matches = beats.filter((beat) => {
      const matchesGenre = genre === "Todos" || beat.genre === genre;
      return matchesGenre && matchesQuery(beat) && matchesAdvancedFilters(beat);
    });
    return [...matches].sort((a, b) => {
      if (discoveryFilters.sort === "conversion") return discoveryScore(b) - discoveryScore(a);
      if (discoveryFilters.sort === "oldest") return new Date(a.createdAt ?? 0).getTime() - new Date(b.createdAt ?? 0).getTime();
      if (discoveryFilters.sort === "newest") return new Date(b.createdAt ?? 0).getTime() - new Date(a.createdAt ?? 0).getTime();
      if (query && discoveryFilters.semantic) {
        const tokenCount = (beat: PublicCatalogBeat) => query.split(/\s+/).filter((token) => [beat.title, beat.genre, beat.mood, ...beat.tags].join(" ").toLowerCase().includes(token)).length;
        return tokenCount(b) - tokenCount(a);
      }
      return 0;
    });
  }, [beats, discoveryFilters, genre, searchTerm]);
  const visibleBeats = filteredBeats.slice(0, MAX_LANDING_BEATS);
  const cart = cartItems.flatMap((item) => {
    const beat = beats.find((candidate) => candidate.id === item.beatId);
    const license =
      beat?.licenses.find((candidate) => candidate.id === item.licenseId) ??
      beat?.licenses[0];
    return beat && license ? [{ beat, license }] : [];
  });
  const cartTotal = cart.reduce(
    (total, item) => total + item.license.priceCents,
    0,
  );

  const clearAudioVisualizer = () => {
    audioSourceRef.current?.disconnect();
    analyserRef.current?.disconnect();
    audioSourceRef.current = null;
    analyserRef.current = null;
    heroVisualRef.current?.style.setProperty("--audio-scale", "1");
    heroVisualRef.current?.style.setProperty("--audio-opacity", "0.42");
    heroVisualRef.current?.style.setProperty("--audio-rotation", "0deg");
  };

  const togglePlay = (beat: PublicCatalogBeat) => {
    if (activeBeat === beat.id) {
      audioRef.current?.pause();
      clearAudioVisualizer();
      setActiveBeat(null);
      return;
    }
    audioRef.current?.pause();
    const audio = new Audio(beat.audio.audioUrl);
    clearAudioVisualizer();
    try {
      const AudioContextConstructor = window.AudioContext;
      if (AudioContextConstructor) {
        const context = audioContextRef.current ?? new AudioContextConstructor();
        const analyser = context.createAnalyser();
        const source = context.createMediaElementSource(audio);
        analyser.fftSize = 128;
        analyser.smoothingTimeConstant = 0.82;
        source.connect(analyser);
        analyser.connect(context.destination);
        audioContextRef.current = context;
        audioSourceRef.current = source;
        analyserRef.current = analyser;
        if (context.state === "suspended") void context.resume();
      }
    } catch {
      // Audio keeps working when the browser blocks analysis for a cross-origin source.
      clearAudioVisualizer();
    }
    audio.onended = () => {
      clearAudioVisualizer();
      setActiveBeat(null);
    };
    audioRef.current = audio;
    void audio.play().catch(() => {
      clearAudioVisualizer();
      setActiveBeat(null);
    });
    setActiveBeat(beat.id);
    setHistoryIds((current) => [beat.id, ...current.filter((id) => id !== beat.id)].slice(0, 12));
    void trackBeatEvent(beat.id, "PLAY");
  };
  const toggleFavorite = (beatId: string) =>
    setFavorites((current) =>
      current.includes(beatId)
        ? current.filter((id) => id !== beatId)
        : [...current, beatId],
    );
  const addToCart = (beat: PublicCatalogBeat) => {
    const license = beat.licenses[0];
    if (!license) return;
    setCartItems((current) =>
      current.some(
        (item) => item.beatId === beat.id && item.licenseId === license.id,
      )
        ? current
        : [...current, { beatId: beat.id, licenseId: license.id }],
    );
    void trackBeatEvent(beat.id, "ADD_TO_CART", { license: license.name });
    setDrawer("cart");
  };
  const replacePlaylist = (next: Playlist) => {
    setPlaylists((current) => current.map((playlist) => (playlist.id === next.id ? next : playlist)));
    setActivePlaylistId(next.id);
  };
  const openPlaylistPicker = (beat: PublicCatalogBeat) => {
    setPlaylistPickerBeat(beat);
    setDrawer("playlists");
    setPlaylistNotice(null);
  };
  const createNewPlaylist = async () => {
    const name = playlistName.trim();
    if (!isAuthenticated) {
      setPlaylistNotice("Iniciá sesión para crear y guardar playlists.");
      return;
    }
    if (!name || playlistSaving) return;
    setPlaylistSaving(true);
    try {
      const created = await createPlaylist({ name, description: playlistDescription.trim() || undefined });
      const saved = playlistPickerBeat ? await addBeatToPlaylist(created.id, playlistPickerBeat.id) : created;
      setPlaylists((current) => [saved, ...current.filter((playlist) => playlist.id !== saved.id)]);
      setActivePlaylistId(saved.id);
      setPlaylistName("");
      setPlaylistDescription("");
      setPlaylistPickerBeat(null);
      setPlaylistNotice("Playlist guardada en tu cuenta.");
    } catch {
      setPlaylistNotice("No se pudo guardar la playlist. Probá de nuevo.");
    } finally {
      setPlaylistSaving(false);
    }
  };
  const addBeatToExistingPlaylist = async (playlist: Playlist) => {
    if (!playlistPickerBeat) return;
    if (playlist.items.some((item) => item.beat.id === playlistPickerBeat.id)) {
      setPlaylistNotice("Ese beat ya está en la playlist.");
      return;
    }
    try {
      if (playlist.slug) {
        replacePlaylist(await addBeatToPlaylist(playlist.id, playlistPickerBeat.id));
      } else {
        const next = { ...playlist, items: [...playlist.items, { id: crypto.randomUUID(), sortOrder: playlist.items.length, beat: playlistPickerBeat }] };
        replacePlaylist(next);
      }
      setPlaylistPickerBeat(null);
      setPlaylistNotice("Beat agregado a la playlist.");
    } catch {
      setPlaylistNotice("No se pudo agregar el beat. Probá de nuevo.");
    }
  };
  const removeBeatFromCurrentPlaylist = async (playlist: Playlist, beatId: string) => {
    try {
      const next = playlist.slug
        ? await removeBeatFromPlaylist(playlist.id, beatId)
        : { ...playlist, items: playlist.items.filter((item) => item.beat.id !== beatId).map((item, index) => ({ ...item, sortOrder: index })) };
      replacePlaylist(next);
    } catch {
      setPlaylistNotice("No se pudo quitar el beat.");
    }
  };
  const movePlaylistItem = async (playlist: Playlist, index: number, direction: -1 | 1) => {
    const nextIndex = index + direction;
    if (nextIndex < 0 || nextIndex >= playlist.items.length) return;
    const items = [...playlist.items];
    [items[index], items[nextIndex]] = [items[nextIndex], items[index]];
    try {
      const next = playlist.slug
        ? await reorderPlaylist(playlist.id, items.map((item) => item.beat.id))
        : { ...playlist, items: items.map((item, itemIndex) => ({ ...item, sortOrder: itemIndex })) };
      replacePlaylist(next);
    } catch {
      setPlaylistNotice("No se pudo reordenar la playlist.");
    }
  };
  const sharePlaylist = async (playlist: Playlist) => {
    if (!playlist.slug) {
      setPlaylistNotice("Creá una cuenta para publicar y compartir esta playlist.");
      return;
    }
    let shareable = playlist;
    if (!playlist.isPublic) {
      try {
        shareable = await updatePlaylist(playlist.id, { isPublic: true });
        replacePlaylist(shareable);
      } catch {
        setPlaylistNotice("No se pudo publicar la playlist. Iniciá sesión para compartirla.");
        return;
      }
    }
    const url = `${window.location.origin}/playlist/${shareable.slug}`;
    try {
      if (navigator.share) await navigator.share({ title: shareable.name, text: "Escuchá esta playlist en Mundo Sonoro", url });
      else await navigator.clipboard.writeText(url);
      setPlaylistNotice("Link de playlist copiado.");
    } catch {
      // El usuario puede cancelar el diálogo nativo.
    }
  };
  const activePlaylist = playlists.find((playlist) => playlist.id === activePlaylistId) ?? playlists[0] ?? null;
  const toggleLike = async (beat: PublicCatalogBeat) => {
    try {
      const result = await toggleBeatLike(beat.id);
      setLikedBeats((current) =>
        result.liked
          ? [...new Set([...current, beat.id])]
          : current.filter((id) => id !== beat.id),
      );
      setLikeCounts((current) => ({ ...current, [beat.id]: result.likeCount }));
      void trackBeatEvent(beat.id, "FAVORITE", { liked: result.liked });
    } catch {
      // The catalog remains usable if engagement is temporarily unavailable.
    }
  };
  const shareBeat = async (beat: PublicCatalogBeat) => {
    const url = `${window.location.origin}/${beat.producer.username}#beat-${beat.id}`;
    try {
      if (typeof navigator.share === "function")
        await navigator.share({
          title: beat.title,
          text: `Escuchá ${beat.title} de ${beat.producer.displayName}`,
          url,
        });
      else await navigator.clipboard.writeText(url);
      void trackBeatEvent(beat.id, "SHARE");
    } catch {
      // El usuario puede cancelar el diálogo nativo.
    }
  };
  const toggleFollow = (username: string) => {
    setFollowedProducers((current) => current.includes(username) ? current.filter((item) => item !== username) : [...current, username]);
    if (isAuthenticated) void toggleProducerFavorite(username).catch(() => undefined);
  };
  const toggleSubscription = (username: string) => {
    setSubscribedProducers((current) => current.includes(username) ? current.filter((item) => item !== username) : [...current, username]);
  };
  const toggleProducerNotifications = (username: string) => {
    setNotificationProducers((current) => current.includes(username) ? current.filter((item) => item !== username) : [...current, username]);
  };
  const saveDiscoverySearch = () => {
    const query = searchTerm.trim();
    const label = query || (genre !== "Todos" ? `Beats ${genre}` : "Todos los sonidos");
    setSavedSearches((current) => [{ id: crypto.randomUUID(), label, query, genre, createdAt: new Date().toISOString() }, ...current].slice(0, 8));
    setDiscoveryTab("saved");
  };
  const useSavedSearch = (savedSearch: { query: string; genre: string }) => {
    setSearchTerm(savedSearch.query);
    setGenre(savedSearch.genre);
    setDiscoveryTab("forYou");
  };
  const discoveryKits: DiscoveryKit[] = kits.map((kit) => ({ id: kit.id, title: kit.title, type: kit.type, priceCents: kit.priceCents, producer: kit.producer }));
  const heroBeat = beats[0];

  return (
    <main className="overflow-hidden bg-[#0b0d0b] text-[#f4f3ec]">
      <section className="grain relative min-h-[760px] border-b border-white/10">
        <div className="hero-grid absolute inset-0 opacity-80" />
        <div className="ambient absolute -left-32 top-20 h-72 w-72 rounded-full bg-[#d8fa6d]/10 blur-3xl" />
        <div className="ambient-delay absolute right-[-10rem] top-44 h-96 w-96 rounded-full bg-[#ff846c]/10 blur-3xl" />
        <header className="relative z-20 mx-auto flex max-w-7xl items-center justify-between px-6 py-6 lg:px-10">
          <a
            href="#top"
            className="flex items-center gap-3"
            aria-label="Mundo Sonoro, inicio"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#d8fa6d] text-[#0b0d0b]">
              <Disc3 size={19} strokeWidth={2.6} />
            </span>
            <span className="text-sm font-black uppercase tracking-[0.22em] text-white">
              Mundo Sonoro
            </span>
          </a>
          <nav className="hidden items-center gap-8 text-sm text-white/55 md:flex">
            <a href="#explore" className="transition hover:text-white">
              {t("navExplore")}
            </a>
            <a href="#kits-services" className="transition hover:text-white">
              {t("navKits")}
            </a>
            <a href="#producers" className="transition hover:text-white">
              {t("navProducers")}
            </a>
            <a href="#testimonials" className="transition hover:text-white">
              {t("navTestimonials")}
            </a>
            <a href="#pricing" className="transition hover:text-white">
              {t("navPlans")}
            </a>
          </nav>
          <div className="flex items-center gap-2">
            <LanguageSwitcher dark />
            {authChecked && isAuthenticated && <button
              type="button"
              aria-label={t("viewFavorites")}
              onClick={() => setDrawer("favorites")}
              className="relative flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-white/75 transition hover:border-white/35 hover:text-[#d8fa6d]"
            >
              <Heart
                size={17}
                fill={drawer === "favorites" ? "currentColor" : "none"}
              />
              {favorites.length > 0 && (
                <span className="absolute -right-1 -top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#ff846c] px-1 text-[9px] font-black text-[#0b0d0b]">
                  {favorites.length}
                </span>
              )}
            </button>}
            <button
              type="button"
              aria-label={t("viewCart")}
              onClick={() => setDrawer("cart")}
              className="relative flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-white/75 transition hover:border-white/35 hover:text-[#d8fa6d]"
            >
              <ShoppingCart size={17} />
              {cart.length > 0 && (
                <span className="absolute -right-1 -top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#d8fa6d] px-1 text-[9px] font-black text-[#0b0d0b]">
                  {cart.length}
                </span>
              )}
            </button>
            <button
              type="button"
              aria-label="Ver playlists"
              onClick={() => { setPlaylistPickerBeat(null); setDrawer("playlists"); }}
              className="relative flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-white/75 transition hover:border-white/35 hover:text-[#d8fa6d]"
            >
              <ListMusic size={17} />
              {playlists.length > 0 && (
                <span className="absolute -right-1 -top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#9eece0] px-1 text-[9px] font-black text-[#0b0d0b]">
                  {playlists.length}
                </span>
              )}
            </button>
            <div className="hidden items-center gap-3 md:flex">
              {authChecked && isAuthenticated ? (
                <a
                  href={getBackofficeUrl()}
                  className="rounded-full bg-[#d8fa6d] px-5 py-3 text-sm font-bold text-[#0b0d0b] transition hover:bg-white"
                >
                  {t("goToBackoffice")} <ArrowRight className="ml-2 inline" size={16} />
                </a>
              ) : (
                <>
                  {authChecked && <Link href="/login" className="px-4 py-2 text-sm font-medium text-white/70 transition hover:text-white">{t("signIn")}</Link>}
                  {authChecked && <Link
                    href="/register"
                    className="px-4 py-2 text-sm font-medium text-white/70 transition hover:text-white"
                  >
                    {t("navRegister")}
                  </Link>}
                  <Link
                    href="/register?type=producer"
                    className="rounded-full bg-[#d8fa6d] px-5 py-3 text-sm font-bold text-[#0b0d0b] transition hover:bg-white"
                    onClick={(event) => {
                      event.preventDefault();
                      window.location.assign(event.currentTarget.href);
                    }}
                  >
                    {t("navStore")} <ArrowRight className="ml-2 inline" size={16} />
                  </Link>
                </>
              )}
            </div>
            <button
              aria-label={menuOpen ? t("closeMenu") : t("openMenu")}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 md:hidden"
              onClick={() => setMenuOpen(!menuOpen)}
            >
              {menuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </header>
        {menuOpen && (
          <div className="relative z-20 mx-6 rounded-2xl border border-white/10 bg-[#131712]/95 p-5 backdrop-blur md:hidden">
            <div className="flex flex-col gap-4 text-sm text-white/70">
              <a href="#explore" onClick={() => setMenuOpen(false)}>
                {t("navExplore")}
              </a>
              <a href="#producers" onClick={() => setMenuOpen(false)}>
                {t("navProducers")}
              </a>
              <a href="#testimonials" onClick={() => setMenuOpen(false)}>
                {t("navTestimonials")}
              </a>
              <a href="#pricing" onClick={() => setMenuOpen(false)}>
                {t("navPlans")}
              </a>
              {authChecked && isAuthenticated ? (
                <a
                  href={getBackofficeUrl()}
                  className="rounded-full bg-[#d8fa6d] px-4 py-3 font-bold text-[#0b0d0b]"
                  onClick={() => setMenuOpen(false)}
                >
                  {t("goToBackoffice")} <ArrowRight className="ml-2 inline" size={15} />
                </a>
              ) : (
                <Link
                  href="/register?type=producer"
                  className="rounded-full bg-[#d8fa6d] px-4 py-3 font-bold text-[#0b0d0b]"
                  onClick={(event) => {
                    event.preventDefault();
                    setMenuOpen(false);
                    window.location.assign(event.currentTarget.href);
                  }}
                >
                  {t("navStore")} <ArrowRight className="ml-2 inline" size={15} />
                </Link>
              )}
            </div>
          </div>
        )}

        <div
          id="top"
          className="relative mx-auto grid max-w-7xl items-center gap-16 px-6 pb-24 pt-16 lg:grid-cols-[1fr_0.82fr] lg:px-10 lg:pb-32 lg:pt-20"
        >
          <div className="max-w-2xl">
            <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-[#d8fa6d]/25 bg-[#d8fa6d]/10 px-3 py-1.5 text-[11px] font-bold uppercase tracking-[0.18em] text-[#d8fa6d]">
              <Sparkles size={13} /> {t("heroKicker")}
            </div>
            <h1 className="max-w-3xl text-6xl font-black leading-[0.93] tracking-[-0.07em] text-white sm:text-7xl lg:text-[6.75rem]">
              {t("heroTitle")}
            </h1>
            <p className="mt-8 max-w-xl text-lg leading-8 text-white/55 sm:text-xl">
              {t("heroDescription")}
            </p>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <a
                href="#explore"
                className="inline-flex items-center justify-center rounded-full bg-[#d8fa6d] px-6 py-4 text-sm font-bold text-[#0b0d0b] transition hover:scale-[1.02] hover:bg-white"
              >
                {t("heroExplore")} <ArrowRight className="ml-3" size={17} />
              </a>
              <Link
                href="/register?type=producer"
                className="inline-flex items-center justify-center rounded-full border border-white/15 px-6 py-4 text-sm font-bold text-white transition hover:border-white/35 hover:bg-white/5"
              >
                {t("heroProducer")}{" "}
                <ArrowDownRight className="ml-3" size={17} />
              </Link>
            </div>
            <div className="mt-14 flex items-center gap-4">
              <div className="flex -space-x-2">
                <span className="h-8 w-8 rounded-full border-2 border-[#0b0d0b] bg-[#d8fa6d]" />
                <span className="h-8 w-8 rounded-full border-2 border-[#0b0d0b] bg-[#ff846c]" />
                <span className="h-8 w-8 rounded-full border-2 border-[#0b0d0b] bg-[#9eece0]" />
                <span className="h-8 w-8 rounded-full border-2 border-[#0b0d0b] bg-[#aca3ff]" />
              </div>
              <p className="text-xs leading-5 text-white/45">
                {t(
                  "artistSpace",
                  "A space for artists, producers, and new ideas.",
                )}
              </p>
            </div>
          </div>
          <div className="relative mx-auto w-full max-w-[510px] lg:mr-0" data-reveal>
            <div className="absolute -right-10 top-8 h-40 w-40 rounded-full bg-[#ff846c]/25 blur-3xl" />
            <div
              className={`float-card hero-interactive-card relative rounded-[2rem] border border-white/15 bg-[#161b14]/90 p-4 shadow-2xl shadow-black/40 backdrop-blur-xl ${activeBeat ? "hero-is-listening" : ""}`}
              onPointerMove={(event) => {
                const bounds = event.currentTarget.getBoundingClientRect();
                event.currentTarget.style.setProperty("--pointer-x", `${((event.clientX - bounds.left) / bounds.width) * 100}%`);
                event.currentTarget.style.setProperty("--pointer-y", `${((event.clientY - bounds.top) / bounds.height) * 100}%`);
              }}
              onPointerLeave={(event) => {
                event.currentTarget.style.setProperty("--pointer-x", "70%");
                event.currentTarget.style.setProperty("--pointer-y", "20%");
              }}
            >
              <div ref={heroVisualRef} className="hero-visual-surface relative aspect-[1.12] overflow-hidden rounded-[1.35rem] bg-[#a7bf78] p-6 text-[#0b0d0b]">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_20%,rgba(255,255,255,.65),transparent_25%),linear-gradient(140deg,#d8fa6d,#51743f_58%,#1b2b22)]" />
                <div className="absolute -right-10 -top-12 h-64 w-64 rounded-full border-[36px] border-black/10" />
                <div className="absolute bottom-6 left-6 h-28 w-28 rounded-full bg-[#ff846c] mix-blend-multiply" />
                <div className="hero-audio-field pointer-events-none absolute inset-0" aria-hidden="true">
                  <span className="hero-audio-halo" />
                  <span className="hero-audio-ring hero-audio-ring-one" />
                  <span className="hero-audio-ring hero-audio-ring-two" />
                </div>
                <div className="relative flex h-full flex-col justify-between">
                  <div className="flex items-center justify-between text-xs font-black uppercase tracking-[0.2em]">
                    <span>MS / 001</span>
                    <span>2025</span>
                  </div>
                  <div>
                    <p className="text-5xl font-black leading-none tracking-[-0.08em] sm:text-6xl">
                      Madrugada
                      <br />
                      <span className="text-white">lenta.</span>
                    </p>
                    <p className="mt-4 text-xs font-bold uppercase tracking-[0.2em] text-black/55">
                      {t(
                        "soundSelection",
                        "A selection of sounds to get lost in.",
                      )}
                    </p>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-4 px-2 pb-1 pt-5">
                <button
                  type="button"
                  aria-label={`${activeBeat === heroBeat?.id ? t("pause") : t("play")} Madrugada lenta`}
                  onClick={() => heroBeat && togglePlay(heroBeat)}
                  className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#d8fa6d] text-[#0b0d0b] transition hover:scale-105"
                >
                  {activeBeat === heroBeat?.id ? <Pause fill="currentColor" size={18} /> : <Play fill="currentColor" size={18} className="ml-0.5" />}
                </button>
                <div className="min-w-0 flex-1">
                  <div className="flex justify-between text-xs">
                    <span className="font-semibold text-white">
                      Madrugada lenta.
                    </span>
                    <span className="text-white/40">02:47</span>
                  </div>
                  <div className="mt-2">
                    <Waveform compact />
                  </div>
                </div>
              </div>
            </div>
            <div className="absolute -bottom-9 -left-8 hidden rounded-2xl border border-white/15 bg-[#20261d] p-4 shadow-xl sm:block">
              <div className="flex items-center gap-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#ff846c] text-[#0b0d0b]">
                  <Headphones size={16} />
                </span>
                <div>
                  <p className="text-xs font-bold text-white">
                    {t("goFurther", "Go further")}
                  </p>
                  <p className="mt-1 text-[10px] uppercase tracking-widest text-white/40">
                    {t("withYourStore", "with your own store")}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="overflow-hidden border-b border-white/10 bg-[#d8fa6d] py-4 text-[#0b0d0b]">
        <div className="marquee-track flex w-max items-center gap-8 whitespace-nowrap text-[11px] font-black uppercase tracking-[0.25em]">
          <span>{t("beatsThatSpeak", "BEATS THAT HAVE SOMETHING TO SAY")}</span>
          <span>✳</span>
          <span>{t("storesForSound", "STORES FOR YOUR SOUND")}</span>
          <span>✳</span>
          <span>{t("clearLicenses", "CLEAR LICENSES")}</span>
          <span>✳</span>
          <span>{t("beatsThatSpeak")}</span>
          <span>✳</span>
          <span>{t("storesForSound")}</span>
          <span>✳</span>
          <span>{t("clearLicenses")}</span>
        </div>
      </div>

      <section
        id="explore"
        className="reveal-on-scroll mx-auto max-w-7xl px-6 py-24 lg:px-10 lg:py-32"
        data-reveal
      >
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div>
            <p className="mb-5 text-xs font-bold uppercase tracking-[0.25em] text-[#d8fa6d]">
              {t("exploreKicker")}
            </p>
            <h2 className="max-w-2xl text-4xl font-black leading-none tracking-[-0.05em] text-white sm:text-6xl">
              {t("exploreTitle")}
            </h2>
          </div>
          <span className="text-sm font-semibold text-white/45">
            {visibleBeats.length} {t("published")}
          </span>
        </div>
        <DiscoveryHub
          beats={beats}
          kits={discoveryKits}
          filteredBeats={filteredBeats}
          filters={discoveryFilters}
          onFiltersChange={setDiscoveryFilters}
          searchTerm={searchTerm}
          onSearchTermChange={setSearchTerm}
          genre={genre}
          onGenreChange={setGenre}
          genres={genres}
          activeBeat={activeBeat}
          onPlay={togglePlay}
          historyIds={historyIds}
          activeTab={discoveryTab}
          onTabChange={setDiscoveryTab}
          followedProducers={followedProducers}
          subscribedProducers={subscribedProducers}
          notificationProducers={notificationProducers}
          onToggleFollow={toggleFollow}
          onToggleSubscribe={toggleSubscription}
          onToggleProducerNotifications={toggleProducerNotifications}
          kitAlerts={kitAlerts}
          discountAlerts={discountAlerts}
          onToggleKitAlerts={() => setKitAlerts((current) => !current)}
          onToggleDiscountAlerts={() => setDiscountAlerts((current) => !current)}
          savedSearches={savedSearches}
          onSaveSearch={saveDiscoverySearch}
          onUseSavedSearch={useSavedSearch}
          onDeleteSavedSearch={(id) => setSavedSearches((current) => current.filter((item) => item.id !== id))}
        />
        {visibleBeats.length > 0 ? (
          <div className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {visibleBeats.map((beat) => (
              <BeatCard
                key={beat.id}
                beat={{
                  ...beat,
                  likeCount: likeCounts[beat.id] ?? beat.likeCount,
                }}
                active={activeBeat === beat.id}
                liked={likedBeats.includes(beat.id)}
                onPlay={() => togglePlay(beat)}
                onLike={() => {
                  toggleFavorite(beat.id);
                  void toggleLike(beat);
                }}
                onShare={() => void shareBeat(beat)}
                onAddToCart={() => addToCart(beat)}
                onAddToPlaylist={() => openPlaylistPicker(beat)}
                showPlaylist={authChecked && isAuthenticated}
              />
            ))}
          </div>
        ) : (
          <div className="mt-6 rounded-[1.75rem] border border-dashed border-white/15 px-6 py-16 text-center">
            <Music2 className="mx-auto text-[#d8fa6d]" size={28} />
            <p className="mt-4 text-lg font-semibold text-white">
              {t("noFilteredTitle")}
            </p>
            <p className="mt-2 text-sm text-white/45">
              {t("noFilteredHint")}
            </p>
          </div>
        )}
      </section>

      <section id="kits-services" className="reveal-on-scroll border-y border-white/10 bg-[#111510]" data-reveal>
        <div className="mx-auto max-w-7xl px-6 py-24 lg:px-10 lg:py-32">
          <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
            <div>
              <p className="mb-5 text-xs font-bold uppercase tracking-[0.25em] text-[#9eece0]">
                {t("moreForCreating")}
              </p>
              <h2 className="max-w-2xl text-4xl font-black leading-none tracking-[-0.06em] text-white sm:text-6xl">
                {t("readySounds")}
                <br />
                <span className="text-white/35">{t("advancingServices")}</span>
              </h2>
            </div>
            <p className="max-w-md text-sm leading-6 text-white/45">
              {t("kitsDescription")}
            </p>
          </div>

          <div className="mt-14 grid gap-12 lg:grid-cols-[1.25fr_0.75fr]">
            <div>
              <div className="mb-5 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#d8fa6d] text-[#0b0d0b]"><Package size={19} /></span>
                  <div>
                    <h3 className="font-bold text-white">{t("soundKits")}</h3>
                    <p className="text-xs text-white/40">{t("soundKitsHint")}</p>
                  </div>
                </div>
                <span className="text-xs text-white/35">{kits.length} {t("publishedCount")}</span>
              </div>
              {kits.length > 0 ? (
                <div className="grid gap-4 sm:grid-cols-2">
                  {kits.slice(0, 4).map((kit) => (
                    <article key={kit.id} className="group overflow-hidden rounded-[1.5rem] border border-white/10 bg-white/[0.045] transition hover:-translate-y-1 hover:border-white/25">
                      <div className="relative aspect-[1.7] overflow-hidden bg-gradient-to-br from-[#d8fa6d] via-[#718c35] to-[#1b2924]">
                        {kit.cover?.imageUrl && <div className="absolute inset-0 bg-cover bg-center opacity-70" style={{ backgroundImage: `url(${kit.cover.imageUrl})` }} />}
                        <div className="absolute inset-0 flex items-end justify-between p-4">
                          <span className="rounded-full bg-black/35 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-white backdrop-blur">{kit.type.replaceAll("_", " ")}</span>
                          <span className="rounded-full bg-[#d8fa6d] px-3 py-1 text-xs font-black text-[#0b0d0b]">{formatPrice(kit.priceCents)}</span>
                        </div>
                      </div>
                      <div className="p-4">
                        <h4 className="truncate font-bold text-white"><Link href={`/kit/${kit.slug}`} className="hover:text-[#d8fa6d]">{kit.title}</Link></h4>
                        <p className="mt-1 text-xs text-white/45">{t("byProducer")} {kit.producer.displayName}</p>
                        <div className="mt-4 flex flex-wrap gap-4"><Link href={`/kit/${kit.slug}`} className="inline-flex items-center text-xs font-bold text-[#d8fa6d]">{t("buy")} <ArrowRight className="ml-2" size={14} /></Link><Link href={`/${kit.producer.username}`} className="inline-flex items-center text-xs font-bold text-white/60">{t("viewStore")} <ArrowRight className="ml-2" size={14} /></Link></div>
                      </div>
                    </article>
                  ))}
                </div>
              ) : (
                <div className="rounded-[1.5rem] border border-dashed border-white/15 bg-white/[0.025] p-8 text-center">
                  <Package className="mx-auto text-[#d8fa6d]" size={26} />
                  <p className="mt-4 font-semibold text-white">{t("kitsComing")}</p>
                  <p className="mt-2 text-sm text-white/45">{t("kitsComingHint")}</p>
                </div>
              )}
            </div>

            <div>
              <div className="mb-5 flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#ff846c] text-[#0b0d0b]"><BriefcaseBusiness size={19} /></span>
                <div>
                  <h3 className="font-bold text-white">{t("services")}</h3>
                  <p className="text-xs text-white/40">{t("servicesHint")}</p>
                </div>
              </div>
              <div className="space-y-3">
                {services.length > 0 ? services.slice(0, 4).map((service) => (
                  <article key={service.id} className="rounded-2xl border border-white/10 bg-white/[0.045] p-4">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <h4 className="font-bold text-white"><Link href={`/service/${service.slug}`} className="hover:text-[#ffb2a3]">{service.title}</Link></h4>
                        <p className="mt-1 text-xs text-white/45">{service.producer.displayName} · {service.deliveryDays} {t("days")}</p>
                      </div>
                      <span className="shrink-0 text-sm font-bold text-[#ff846c]">{formatPrice(service.priceCents)}</span>
                    </div>
                    <p className="mt-3 line-clamp-2 text-sm leading-6 text-white/45">{service.description}</p>
                    <div className="mt-4 flex flex-wrap gap-4"><Link href={`/service/${service.slug}`} className="inline-flex text-xs font-bold text-[#ffb2a3]">{t("requestService")} <ArrowRight className="ml-2" size={14} /></Link><Link href={`/${service.producer.username}#kits-services`} className="inline-flex text-xs font-bold text-white/60">{t("viewStore")} <ArrowRight className="ml-2" size={14} /></Link></div>
                  </article>
                )) : (
                  <div className="rounded-2xl border border-dashed border-white/15 p-6 text-center text-sm text-white/45">{t("servicesComing")}</div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section
        id="producers"
        className="reveal-on-scroll relative border-y border-white/10 bg-[#f4f3ec] text-[#0b0d0b]"
        data-reveal
      >
        <div className="mx-auto grid max-w-7xl gap-14 px-6 py-24 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:px-10 lg:py-32">
          <div>
            <p className="mb-5 text-xs font-bold uppercase tracking-[0.25em] text-[#68762e]">
              {t("producerSectionKicker")}
            </p>
            <h2 className="max-w-xl text-5xl font-black leading-[0.94] tracking-[-0.065em] sm:text-7xl">
              {t("producerSectionTitle")}
            </h2>
            <p className="mt-7 max-w-md text-lg leading-8 text-black/55">
              {t("producerSectionDescription")}
            </p>
            <Link
              href="/register?type=producer"
              className="mt-9 inline-flex items-center rounded-full bg-[#0b0d0b] px-6 py-4 text-sm font-bold text-white transition hover:bg-[#2e3829]"
            >
              {t("createStoreFree")} <ArrowRight className="ml-3" size={17} />
            </Link>
          </div>
          <div className="relative">
            <div className="grid gap-3 sm:grid-cols-2">
              <div className="rounded-[1.75rem] bg-[#d8fa6d] p-6 sm:translate-y-8">
                <Upload size={24} />
                <p className="mt-16 text-2xl font-black leading-tight tracking-[-0.05em]">
                  {t("uploadPublish")}
                  <br />
                  <span className="text-black/40">{t("atYourPace")}</span>
                </p>
                <p className="mt-4 text-sm leading-6 text-black/55">
                  {t("filesLicensesSales")}
                </p>
              </div>
              <div className="rounded-[1.75rem] bg-[#1b2924] p-6 text-white">
                <MousePointer2 size={24} className="text-[#9eece0]" />
                <p className="mt-16 text-2xl font-black leading-tight tracking-[-0.05em]">
                  {t("yourStore")}
                  <br />
                  <span className="text-[#9eece0]">{t("yourIdentity")}</span>
                </p>
                <p className="mt-4 text-sm leading-6 text-white/50">
                  {t("customizeStore")}
                </p>
              </div>
              <div className="rounded-[1.75rem] bg-[#ff846c] p-6 sm:col-span-2">
                <div className="flex items-start justify-between">
                  <BarChart3 size={24} />
                  <span className="rounded-full bg-black/10 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.18em]">
                    {t("yourDashboard")}
                  </span>
                </div>
                <p className="mt-10 text-2xl font-black tracking-[-0.05em]">
                  {t("everythingMatters")}
                  <br />
                  <span className="text-black/45">{t("onePlace")}</span>
                </p>
                <div className="mt-6 flex items-end gap-2">
                  <span className="h-8 w-6 rounded-t bg-black/15" />
                  <span className="h-14 w-6 rounded-t bg-black/25" />
                  <span className="h-11 w-6 rounded-t bg-black/20" />
                  <span className="h-20 w-6 rounded-t bg-black/45" />
                  <span className="h-16 w-6 rounded-t bg-black/30" />
                  <span className="h-24 w-6 rounded-t bg-black/55" />
                  <span className="ml-3 text-sm font-bold">
                    +24.8% {t("thisMonth")}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="reveal-on-scroll mx-auto max-w-7xl px-6 py-24 lg:px-10 lg:py-32" data-reveal>
        <div className="grid gap-16 lg:grid-cols-[0.8fr_1.2fr] lg:items-end">
          <div>
            <p className="mb-5 text-xs font-bold uppercase tracking-[0.25em] text-[#ff846c]">
              {t("madeToMove")}
            </p>
            <h2 className="max-w-md text-4xl font-black leading-none tracking-[-0.06em] text-white sm:text-6xl">
              {t("flowTitle")}
            </h2>
          </div>
          <p className="max-w-lg text-lg leading-8 text-white/50">
            {t("flowDescription")}
          </p>
        </div>
        <div className="mt-16 grid gap-px overflow-hidden rounded-[1.75rem] border border-white/10 bg-white/10 md:grid-cols-3">
          <div className="bg-[#131713] p-7">
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#d8fa6d] text-[#0b0d0b]">
              <Zap size={20} />
            </span>
            <h3 className="mt-10 text-xl font-bold text-white">
              {t("listenWithoutFriction")}
            </h3>
            <p className="mt-3 text-sm leading-6 text-white/45">
              {t("listenHint")}
            </p>
          </div>
          <div className="bg-[#131713] p-7">
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#ff846c] text-[#0b0d0b]">
              <CircleDollarSign size={20} />
            </span>
            <h3 className="mt-10 text-xl font-bold text-white">
              {t("sellClearly")}
            </h3>
            <p className="mt-3 text-sm leading-6 text-white/45">
              {t("sellHint")}
            </p>
          </div>
          <div className="bg-[#131713] p-7">
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#9eece0] text-[#0b0d0b]">
              <Globe2 size={20} />
            </span>
            <h3 className="mt-10 text-xl font-bold text-white">
              {t("goFurther")}
            </h3>
            <p className="mt-3 text-sm leading-6 text-white/45">
              {t("goFurtherHint")}
            </p>
          </div>
        </div>
      </section>

      <section
        id="testimonials"
        className="reveal-on-scroll testimonials-section border-y border-black/10 bg-[#f4f3ec] text-[#0b0d0b]"
        data-reveal
      >
        <div className="mx-auto max-w-7xl px-6 py-24 lg:px-10 lg:py-32">
          <div className="testimonials-heading grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
            <div>
              <div className="mb-6 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.25em] text-[#68762e]">
                <span className="h-px w-10 bg-[#68762e]/50" />
                <span>{t("testimonialsKicker")}</span>
              </div>
              <h2 className="max-w-3xl text-5xl font-black leading-[0.92] tracking-[-0.07em] sm:text-7xl">
                {t("testimonialsTitle")}
              </h2>
            </div>
            <p className="max-w-xl text-lg leading-8 text-black/55 lg:justify-self-end">
              {t("testimonialsDescription")}
            </p>
          </div>

          <div className="mt-16 grid gap-5 lg:grid-cols-[0.92fr_1.08fr]">
            <article className="testimonial-feature relative flex min-h-[470px] flex-col overflow-hidden rounded-[2.5rem] bg-[#0b0d0b] p-8 text-[#f4f3ec] shadow-[0_24px_80px_rgba(11,13,11,0.16)] sm:p-10">
              <div className="testimonial-feature-glow" aria-hidden="true" />
              <div className="relative flex items-start justify-between gap-4">
                <span className="rounded-full border border-[#d8fa6d]/30 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.18em] text-[#d8fa6d]">
                  {t("testimonialExampleLabel")}
                </span>
                <Quote className="text-[#d8fa6d]" size={28} strokeWidth={1.5} aria-hidden="true" />
              </div>
              <blockquote className="relative mt-auto max-w-xl text-3xl font-semibold leading-[1.08] tracking-[-0.045em] text-white sm:text-5xl">
                “{t(testimonialCards[0].quoteKey)}”
              </blockquote>
              <footer className="relative mt-10 flex items-center gap-3 border-t border-white/15 pt-5">
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#d8fa6d] text-[#0b0d0b]">
                  <Disc3 size={18} aria-hidden="true" />
                </span>
                <div>
                  <p className="text-sm font-bold text-white">{t(testimonialCards[0].profileKey)}</p>
                  <p className="mt-1 text-xs text-white/45">{t(testimonialCards[0].roleKey)}</p>
                </div>
              </footer>
            </article>

            <div className="testimonial-list divide-y divide-black/15 border-y border-black/15">
              {testimonialCards.slice(1, 5).map((testimonial) => {
                const toneClass = {
                  lime: "bg-[#d8fa6d]",
                  coral: "bg-[#ff846c]",
                  teal: "bg-[#9eece0]",
                  violet: "bg-[#aca3ff]",
                }[testimonial.tone];
                return (
                  <article key={testimonial.quoteKey} className="group py-6 first:pt-5 last:pb-5 sm:py-7">
                    <div className="flex gap-4 sm:gap-6">
                      <span className={`mt-2.5 h-2.5 w-2.5 shrink-0 rounded-full ${toneClass} transition group-hover:scale-125`} aria-hidden="true" />
                      <div>
                        <blockquote className="max-w-2xl text-xl font-semibold leading-snug tracking-[-0.03em] text-black/80 sm:text-2xl">
                          “{t(testimonial.quoteKey)}”
                        </blockquote>
                        <footer className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs">
                          <span className="font-bold text-black/75">{t(testimonial.profileKey)}</span>
                          <span className="text-black/35">{t(testimonial.roleKey)}</span>
                        </footer>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>

          <div className="testimonial-bottom-grid mt-5 grid gap-x-8 border-y border-black/15 md:grid-cols-3">
            {testimonialCards.slice(5).map((testimonial) => (
              <article key={testimonial.quoteKey} className="border-b border-black/15 py-6 last:border-b-0 md:border-b-0 md:border-r md:py-7 md:last:border-r-0">
                <p className="text-base font-medium leading-7 tracking-[-0.02em] text-black/65">
                  “{t(testimonial.quoteKey)}”
                </p>
                <p className="mt-4 text-xs font-bold uppercase tracking-[0.12em] text-black/45">{t(testimonial.profileKey)}</p>
              </article>
            ))}
          </div>

          <p className="mx-auto mt-8 max-w-3xl text-center text-xs leading-5 text-black/40">
            {t("testimonialsDisclaimer")}
          </p>
        </div>
      </section>

      <section id="pricing" className="reveal-on-scroll border-y border-white/10 bg-[#111510]" data-reveal>
        <div className="mx-auto max-w-7xl px-6 py-24 lg:px-10 lg:py-32">
          <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
            <div>
              <p className="mb-5 text-xs font-bold uppercase tracking-[0.25em] text-[#9eece0]">
                {t("pricingKicker")}
              </p>
              <h2 className="text-4xl font-black leading-none tracking-[-0.06em] text-white sm:text-6xl">
                {t("pricingTitle")}
              </h2>
            </div>
            <p className="max-w-sm text-sm leading-6 text-white/45">
              {t("pricingHint")}
            </p>
          </div>
          <div className="mt-14 grid gap-5 lg:grid-cols-3">
            <div className="rounded-[1.75rem] border border-white/10 bg-white/[0.04] p-7 sm:p-9">
              <div className="flex items-center justify-between">
                <h3 className="text-xl font-bold text-white">{t("starter")}</h3>
                <span className="rounded-full border border-white/15 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-white/45">
                  {t("trial")}
                </span>
              </div>
              <div className="mt-8 flex items-baseline gap-2">
                <span className="text-5xl font-black tracking-[-0.07em] text-white">
                  $0
                </span>
                <span className="text-sm text-white/40">{t("freeTrial")}</span>
              </div>
              <p className="mt-4 max-w-sm text-sm leading-6 text-white/45">
                Probá tu idea, publicá hasta 10 beats y armá tu tienda pública
                antes de activar el plan mensual.
              </p>
              <ul className="mt-8 space-y-3 text-sm text-white/70">
                <li>
                  <Check className="mr-2 inline text-[#d8fa6d]" size={16} />{" "}
                  Hasta 10 beats
                </li>
                <li>
                  <Check className="mr-2 inline text-[#d8fa6d]" size={16} />{" "}
                  Página pública de productor
                </li>
                <li>
                  <Check className="mr-2 inline text-[#d8fa6d]" size={16} />{" "}
                  Analytics y catálogo
                </li>
              </ul>
              <Link
                href="/register?type=producer"
                className="mt-9 inline-flex w-full items-center justify-center rounded-full border border-white/15 px-5 py-3.5 text-sm font-bold text-white transition hover:border-white/40 hover:bg-white/5"
              >
                {t("startFree")} <ArrowRight className="ml-3" size={16} />
              </Link>
            </div>
            <div className="plan-attention relative z-10 overflow-hidden rounded-[1.75rem] bg-[#d8fa6d] p-7 text-[#0b0d0b] sm:p-9">
              <div className="absolute -right-16 -top-16 h-56 w-56 rounded-full border-[30px] border-black/10" />
              <div className="relative flex items-center justify-between">
                <h3 className="text-xl font-bold">{t("monthly")}</h3>
                <span className="rounded-full bg-black/10 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.18em]">
                  {t("unlimited")}
                </span>
              </div>
              <div className="relative mt-8 flex items-baseline gap-2">
                <span className="text-5xl font-black tracking-[-0.07em]">
                  {t("monthlyPrice")}
                </span>
                <span className="text-sm text-black/50">{t("perMonth")}</span>
              </div>
              <p className="relative mt-4 max-w-sm text-sm leading-6 text-black/55">
                Para productores que quieren subir beats sin límite y seguir
                creciendo con sus analíticas.
              </p>
              <ul className="relative mt-8 space-y-3 text-sm text-black/75">
                <li>
                  <Check className="mr-2 inline" size={16} />{" "}
                  {t("beatsUnlimited")}
                </li>
                <li>
                  <Check className="mr-2 inline" size={16} /> {t("analytics")}
                </li>
                <li>
                  <Check className="mr-2 inline" size={16} />{" "}
                  {t("subscriptionCheckout")}
                </li>
              </ul>
              <Link
                href="/register?type=producer"
                className="relative mt-9 inline-flex w-full items-center justify-center rounded-full bg-[#0b0d0b] px-5 py-3.5 text-sm font-bold text-white transition hover:bg-[#263020]"
              >
                {t("activate")} <ArrowRight className="ml-3" size={16} />
              </Link>
            </div>
            <div className="relative overflow-hidden rounded-[1.75rem] border border-[#9eece0]/40 bg-[#142321] p-7 text-white sm:p-9">
              <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full border-[32px] border-[#9eece0]/10" />
              <div className="relative flex items-center justify-between">
                <h3 className="text-xl font-bold">Plan Pro</h3>
                <span className="rounded-full bg-[#9eece0] px-3 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-[#0b0d0b]">Tu web</span>
              </div>
              <div className="relative mt-8 flex items-baseline gap-2">
                <span className="text-5xl font-black tracking-[-0.07em]">{t("proPrice")}</span>
                <span className="text-sm text-white/45">{t("perMonth")}</span>
              </div>
              <p className="relative mt-4 max-w-sm text-sm leading-6 text-white/55">Todo lo del plan mensual y una landing propia en tu subdominio de Mundo Sonoro.</p>
              <ul className="relative mt-8 space-y-3 text-sm text-white/75">
                <li><Check className="mr-2 inline text-[#9eece0]" size={16} /> Web propia: tu-nombre.mundo-sonoro.com</li>
                <li><Check className="mr-2 inline text-[#9eece0]" size={16} /> Logo, portada, colores y presentación</li>
                <li><Check className="mr-2 inline text-[#9eece0]" size={16} /> SEO y catálogo destacado</li>
              </ul>
              <Link href="/register?type=producer&plan=PRO" className="relative mt-9 inline-flex w-full items-center justify-center rounded-full bg-[#9eece0] px-5 py-3.5 text-sm font-bold text-[#0b0d0b] transition hover:bg-white">
                Crear mi web Pro <ArrowRight className="ml-3" size={16} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="reveal-on-scroll mx-auto max-w-7xl px-6 py-24 lg:px-10" data-reveal>
        <div className="grid gap-14 lg:grid-cols-[0.7fr_1.3fr]">
          <div>
            <p className="mb-5 text-xs font-bold uppercase tracking-[0.25em] text-white/35">
              {t("faq")}
            </p>
            <h2 className="text-4xl font-black leading-none tracking-[-0.06em] text-white">
              Lo importante,
              <br />
              <span className="text-white/30">sin ruido.</span>
            </h2>
          </div>
          <div className="divide-y divide-white/10">
            {[
              {
                q: "¿Qué es Mundo Sonoro?",
                a: "Un espacio para descubrir beats y para que los productores construyan una tienda propia, publiquen su catálogo y vendan licencias.",
              },
              {
                q: "¿Necesito ser productor para usarlo?",
                a: "No. Podés venir a buscar tu próximo sonido como artista, o abrir una tienda si producís música.",
              },
              {
                q: "¿Puedo usar mi propio dominio?",
                a: "Sí. El plan Pro está pensado para conectar tu identidad y tu dominio a una tienda completamente tuya.",
              },
            ].map((item) => (
              <details key={item.q} className="group py-6">
                <summary className="flex cursor-pointer list-none items-center justify-between text-lg font-semibold text-white">
                  <span>{item.q}</span>
                  <ChevronDown
                    className="transition group-open:rotate-180"
                    size={19}
                  />
                </summary>
                <p className="mt-4 max-w-2xl text-sm leading-7 text-white/45">
                  {item.a}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <footer className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-8 px-6 py-10 sm:flex-row sm:items-center sm:justify-between lg:px-10">
          <a href="#top" className="flex items-center gap-3">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#d8fa6d] text-[#0b0d0b]">
              <Music2 size={17} />
            </span>
            <span className="text-xs font-black uppercase tracking-[0.2em] text-white">
              Mundo Sonoro
            </span>
          </a>
          <div className="flex items-center gap-5 text-white/35">
            <a
              href="#top"
              aria-label="Instagram"
              className="transition hover:text-white"
            >
              <Instagram size={17} />
            </a>
            <a
              href="#top"
              aria-label="YouTube"
              className="transition hover:text-white"
            >
              <Youtube size={17} />
            </a>
            <a
              href="#top"
              aria-label={t("listenMusic")}
              className="transition hover:text-white"
            >
              <Headphones size={17} />
            </a>
            <span className="ml-3 text-[11px]">© {new Date().getFullYear()} Mundo Sonoro</span>
          </div>
        </div>
      </footer>

      {drawer && (
        <div
          className="fixed inset-0 z-50 flex justify-end bg-black/60 backdrop-blur-sm"
          onClick={() => setDrawer(null)}
        >
          <aside
            className="h-full w-full max-w-md overflow-y-auto border-l border-white/10 bg-[#111510] p-6 shadow-2xl"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#d8fa6d]">
                  {t("drawerSelection")}
                </p>
                <h3 className="mt-2 text-2xl font-black text-white">
                  {drawer === "cart" ? t("cart") : drawer === "playlists" ? t("playlists") : t("favorites")}
                </h3>
              </div>
              <button
                type="button"
                aria-label={t("closePanel")}
                onClick={() => setDrawer(null)}
                className="rounded-full p-2 text-white/50 transition hover:bg-white/10 hover:text-white"
              >
                <X size={20} />
              </button>
            </div>
            {drawer === "cart" ? (
              <>
                {cart.length === 0 ? (
                  <div className="mt-12 rounded-2xl border border-dashed border-white/15 p-6 text-center">
                    <ShoppingCart className="mx-auto text-white/40" size={28} />
                    <p className="mt-4 font-semibold text-white">
                      {t("emptyCart")}
                    </p>
                    <p className="mt-2 text-sm leading-6 text-white/45">
                      {t("addLicenseHint")}
                    </p>
                  </div>
                ) : (
                  <div className="mt-8 space-y-3">
                    {cart.map(({ beat, license }) => (
                      <div
                        key={`${beat.id}-${license.id}`}
                        className="rounded-2xl border border-white/10 bg-white/[0.04] p-4"
                      >
                        <div className="flex items-start justify-between gap-4">
                          <div className="min-w-0">
                            <p className="truncate font-semibold text-white">
                              {beat.title}
                            </p>
                            <p className="mt-1 text-sm text-white/45">
                              {beat.producer.displayName} · {license.name}
                            </p>
                          </div>
                          <p className="shrink-0 font-semibold text-[#d8fa6d]">
                            {formatPrice(license.priceCents)}
                          </p>
                        </div>
                        <div className="mt-4 flex items-center justify-between gap-3">
                          <button
                            type="button"
                            onClick={() =>
                              setCartItems((current) =>
                                current.filter(
                                  (item) =>
                                    !(
                                      item.beatId === beat.id &&
                                      item.licenseId === license.id
                                    ),
                                ),
                              )
                            }
                            className="text-xs font-semibold text-white/40 hover:text-[#ff846c]"
                          >
                            {t("remove")}
                          </button>
                          <a
                            href={`/${beat.producer.username}`}
                            className="rounded-full bg-white/[0.08] px-4 py-2 text-xs font-bold text-white transition hover:bg-[#d8fa6d] hover:text-[#0b0d0b]"
                          >
                            {t("buyInStore")} {" "}
                            <ArrowRight className="ml-1 inline" size={13} />
                          </a>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
                {cart.length > 0 && (
                  <div className="mt-8 border-t border-white/10 pt-5">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-white/50">
                        {t("selectedTotal", "Selected total")}
                      </span>
                      <span className="text-xl font-bold text-white">
                        {formatPrice(cartTotal)}
                      </span>
                    </div>
                    <p className="mt-3 text-xs leading-5 text-white/40">
                      {t("purchaseInStoreHint")}
                    </p>
                  </div>
                )}
              </>
            ) : drawer === "playlists" ? (
              <div className="mt-8 space-y-6">
                {playlistPickerBeat && (
                  <div className="rounded-2xl border border-[#d8fa6d]/30 bg-[#d8fa6d]/10 p-4">
                    <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#d8fa6d]">{t("addToPlaylist")}</p>
                    <p className="mt-2 truncate font-semibold text-white">{playlistPickerBeat.title}</p>
                    <p className="mt-1 text-xs text-white/45">{t("choosePlaylistHint")}</p>
                  </div>
                )}
                <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-4">
                  <p className="text-sm font-semibold text-white">{t("newPlaylist")}</p>
                  <input value={playlistName} onChange={(event) => setPlaylistName(event.target.value)} placeholder={t("playlistName")} className="mt-3 w-full rounded-xl border border-white/10 bg-black/20 px-3 py-2.5 text-sm text-white outline-none placeholder:text-white/35 focus:border-[#d8fa6d]/60" />
                  <input value={playlistDescription} onChange={(event) => setPlaylistDescription(event.target.value)} placeholder={t("optionalDescription")} className="mt-2 w-full rounded-xl border border-white/10 bg-black/20 px-3 py-2.5 text-sm text-white outline-none placeholder:text-white/35 focus:border-[#d8fa6d]/60" />
                  <button type="button" disabled={!playlistName.trim() || playlistSaving} onClick={() => void createNewPlaylist()} className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl bg-[#d8fa6d] px-4 py-3 text-xs font-black text-[#0b0d0b] transition hover:bg-white disabled:cursor-not-allowed disabled:opacity-40">
                    <ListPlus size={15} /> {playlistSaving ? t("saving") : t("createPlaylist")}
                  </button>
                </div>
                {playlistNotice && <p className="rounded-xl border border-[#9eece0]/25 bg-[#9eece0]/10 px-4 py-3 text-xs leading-5 text-[#9eece0]">{playlistNotice}</p>}
                {playlists.length === 0 ? (
                  <div className="rounded-2xl border border-dashed border-white/15 p-6 text-center">
                    <ListMusic className="mx-auto text-white/40" size={28} />
                    <p className="mt-4 font-semibold text-white">{t("emptyPlaylists")}</p>
                    <p className="mt-2 text-sm leading-6 text-white/45">{t("saveBeatsHint")}</p>
                  </div>
                ) : (
                  <>
                    <div className="space-y-2">
                      {playlists.map((playlist) => (
                        <button key={playlist.id} type="button" onClick={() => setActivePlaylistId(playlist.id)} className={`flex w-full items-center justify-between rounded-xl border px-4 py-3 text-left transition ${activePlaylist?.id === playlist.id ? "border-[#d8fa6d]/50 bg-[#d8fa6d]/10" : "border-white/10 bg-white/[0.03] hover:border-white/25"}`}>
                          <span className="min-w-0 truncate text-sm font-semibold text-white">{playlist.name}</span>
                          <span className="ml-3 shrink-0 text-xs text-white/40">{playlist.items.length} beats</span>
                        </button>
                      ))}
                    </div>
                    {activePlaylist && (
                      <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-4">
                        <div className="flex items-start justify-between gap-3">
                          <div><p className="font-semibold text-white">{activePlaylist.name}</p><p className="mt-1 text-xs text-white/45">{activePlaylist.description || "Sin descripción"}</p></div>
                          <button type="button" onClick={() => void sharePlaylist(activePlaylist)} className="shrink-0 rounded-full bg-white/[0.08] px-3 py-2 text-xs font-bold text-white hover:bg-[#d8fa6d] hover:text-[#0b0d0b]">{t("sharePlaylist")}</button>
                        </div>
                        {playlistPickerBeat && <button type="button" onClick={() => void addBeatToExistingPlaylist(activePlaylist)} className="mt-4 w-full rounded-xl bg-[#d8fa6d] px-4 py-3 text-xs font-black text-[#0b0d0b]">{t("addToThisPlaylist")}</button>}
                        <div className="mt-4 space-y-2">
                          {activePlaylist.items.length === 0 ? <p className="rounded-xl border border-dashed border-white/10 p-4 text-center text-xs text-white/40">Esta playlist todavía está vacía.</p> : activePlaylist.items.map((item, index) => (
                            <div key={item.id} className="flex items-center gap-2 rounded-xl border border-white/10 bg-black/10 p-3">
                              <button type="button" onClick={() => item.beat.audio && togglePlay(item.beat as PublicCatalogBeat)} className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#d8fa6d] text-[#0b0d0b]"><Play size={13} fill="currentColor" /></button>
                              <div className="min-w-0 flex-1"><p className="truncate text-sm font-semibold text-white">{item.beat.title}</p><p className="truncate text-xs text-white/40">{item.beat.producer?.displayName ?? "Mundo Sonoro"}</p></div>
                              <button type="button" aria-label={t("moveUp")} onClick={() => void movePlaylistItem(activePlaylist, index, -1)} className="text-white/35 hover:text-white"><ChevronUp size={15} /></button>
                              <button type="button" aria-label={t("moveDown")} onClick={() => void movePlaylistItem(activePlaylist, index, 1)} className="text-white/35 hover:text-white"><ChevronDown size={15} /></button>
                              <button type="button" aria-label={`${t("removeBeat")} ${item.beat.title}`} onClick={() => void removeBeatFromCurrentPlaylist(activePlaylist, item.beat.id)} className="text-white/35 hover:text-[#ff846c]"><X size={15} /></button>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </>
                )}
              </div>
            ) : (
              <>
                {favorites.length === 0 ? (
                  <div className="mt-12 rounded-2xl border border-dashed border-white/15 p-6 text-center">
                    <Heart className="mx-auto text-white/40" size={28} />
                    <p className="mt-4 font-semibold text-white">
                      {t("emptyFavorites")}
                    </p>
                    <p className="mt-2 text-sm leading-6 text-white/45">
                      {t("favoritesHint")}
                    </p>
                  </div>
                ) : (
                  <div className="mt-8 space-y-3">
                    {beats
                      .filter((beat) => favorites.includes(beat.id))
                      .map((beat) => (
                        <div
                          key={beat.id}
                          className="flex items-center justify-between gap-4 rounded-2xl border border-white/10 bg-white/[0.04] p-4"
                        >
                          <div className="min-w-0">
                            <p className="truncate font-semibold text-white">
                              {beat.title}
                            </p>
                            <p className="mt-1 text-sm text-white/45">
                              {beat.producer.displayName}
                            </p>
                          </div>
                          <a
                            href={`/${beat.producer.username}`}
                            className="shrink-0 rounded-full bg-white/[0.08] px-3 py-2 text-xs font-bold text-white transition hover:bg-[#d8fa6d] hover:text-[#0b0d0b]"
                          >
                            {t("viewStore")}
                          </a>
                        </div>
                      ))}
                  </div>
                )}
              </>
            )}
          </aside>
        </div>
      )}
    </main>
  );
}
