"use client";

import Link from "next/link";
import Image from "next/image";
import dynamic from "next/dynamic";
import { useEffect, useMemo, useRef, useState } from "react";
import {
  LanguageSwitcher,
  useLanguage,
} from "@/components/i18n/language-provider";
import { LaunchDisabledAction } from "@/components/launch/launch-disabled-action";
import { isReadyProd } from "@/lib/platform-readiness";
import {
  ArrowDownRight,
  ArrowRight,
  BarChart3,
  BriefcaseBusiness,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  CircleDollarSign,
  Clock3,
  Disc3,
  Download,
  Globe2,
  Headphones,
  Heart,
  Instagram,
  Linkedin,
  Share2,
  Menu,
  Mail,
  ListMusic,
  ListPlus,
  MousePointer2,
  Music2,
  Pause,
  Package,
  Play,
  ShoppingCart,
  Sparkles,
  Star,
  Upload,
  X,
  Zap,
} from "lucide-react";
import {
  fetchLikedBeatIds,
  fetchProducerEngagements,
  getCurrentCommentUser,
  setProducerEngagement,
  toggleBeatLike,
  trackBeatEvent,
} from "@/lib/public-engagement";
import {
  addBeatToPlaylist,
  createPlaylist,
  getMyPlaylists,
  removeBeatFromPlaylist,
  reorderPlaylist,
  updatePlaylist,
  type Playlist,
} from "@/lib/playlists";
import type {
  DiscoveryFilters,
  DiscoveryTab,
} from "@/components/discovery/discovery-hub";
import { getBackofficeUrl } from "@/lib/auth-redirect";
import { readLikedBeatIds, writeDiscoveryPreferences, writeLikedBeatIds } from "@/lib/viewer-engagement";
import { toast } from "sonner";

const DiscoveryHub = dynamic(
  () => import("@/components/discovery/discovery-hub").then((module) => module.DiscoveryHub),
);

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
  type: string;
  priceCents: number;
  cover: { imageUrl: string | null } | null;
  producer: { username: string; displayName: string };
};

type PublicService = {
  id: string;
  title: string;
  slug: string;
  description: string;
  priceCents: number;
  deliveryDays: number;
  producer: { username: string; displayName: string };
};

type CartItem = { beatId: string; licenseId: string };
type Drawer = "cart" | "favorites" | "playlists" | null;
const INITIAL_LANDING_BEATS = 6;
const MORE_LANDING_BEATS = 3;
const coverGradients = [
  "from-[#27371b] via-[#718c35] to-[#d8fa6d]",
  "from-[#35212f] via-[#b75867] to-[#ff9a82]",
  "from-[#172f34] via-[#3d8d8b] to-[#9eece0]",
  "from-[#272044] via-[#6454a5] to-[#aca3ff]",
];

function formatPrice(cents: number, language: string) {
  return new Intl.NumberFormat(language === "es" ? "es-AR" : language, {
    style: "currency",
    currency: "ARS",
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  }).format(cents / 100);
}

function readLocalValue(key: string) {
  try {
    return JSON.parse(window.localStorage.getItem(key) ?? "null");
  } catch {
    return null;
  }
}

function writeLocalValue(key: string, value: string) {
  try {
    window.localStorage.setItem(key, value);
  } catch {
    // Keep the current selection in memory when storage is unavailable.
  }
}

const waveform = [
  18, 34, 24, 48, 38, 62, 30, 52, 22, 44, 66, 28, 46, 36, 58, 26, 44, 20, 36,
  54, 29, 42, 25, 49, 31, 57, 22, 38, 46, 26, 40, 18,
];

type LandingRecommendation = { id: string; quote: string; authorName: string; authorRole: string; rating: number };

function TestimonialCard({ recommendation }: { recommendation: LandingRecommendation }) {
  const { t } = useLanguage();

  return (
    <article className="flex min-h-[194px] flex-col rounded-2xl border border-black/10 bg-white p-5 shadow-[0_14px_40px_rgba(11,13,11,0.06)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_18px_45px_rgba(11,13,11,0.12)]">
      <div className="flex items-center justify-between gap-3">
        <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#d8fa6d] text-xs font-black text-[#0b0d0b]">
          {recommendation.authorName.trim().slice(0, 1).toUpperCase()}
        </span>
        <div role="img" className="flex gap-0.5 text-[#d69b26]" aria-label={t("recommendationRating").replace("{rating}", String(recommendation.rating))}>
          {Array.from({ length: 5 }, (_, index) => (
            <Star key={index} size={13} fill={index < recommendation.rating ? "currentColor" : "none"} strokeWidth={1.5} aria-hidden="true" />
          ))}
        </div>
      </div>
      <blockquote className="mt-5 text-base font-semibold leading-6 tracking-[-0.02em] text-black/80">
        “{recommendation.quote}”
      </blockquote>
      <footer className="mt-auto pt-4">
        <p className="text-xs font-bold text-black/70">{recommendation.authorName}</p>
        <p className="mt-1 text-[10px] uppercase tracking-[0.12em] text-black/65">{recommendation.authorRole}</p>
      </footer>
    </article>
  );
}

function Waveform({
  color = "bg-[#d8fa6d]",
  compact = false,
  playing = false,
}: {
  color?: string;
  compact?: boolean;
  playing?: boolean;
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
            className={`${playing ? "wave-bar" : ""} block w-[3px] rounded-full ${color}`}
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

type LaunchSettings = {
  launchAt: string;
  betaLimit: number;
  waitlist: { total: number; producers: number; buyers: number };
};

function LaunchWaitlistSection() {
  const { t, language } = useLanguage();
  const [settings, setSettings] = useState<LaunchSettings | null>(null);
  const [remaining, setRemaining] = useState(0);
  const [email, setEmail] = useState("");
  const [role, setRole] = useState<"PRODUCER" | "BUYER">("PRODUCER");
  const [submitting, setSubmitting] = useState(false);
  const [notice, setNotice] = useState<"success" | "duplicate" | "email-error" | "error" | null>(null);

  useEffect(() => {
    const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001/api/v1";
    void fetch(`${apiUrl}/launch`)
      .then((response) => (response.ok ? response.json() : Promise.reject(new Error("launch"))))
      .then((payload: LaunchSettings) => setSettings(payload))
      .catch(() => setSettings({
        launchAt: `${new Date().getUTCFullYear()}-12-20T00:00:00.000Z`,
        betaLimit: 500,
        waitlist: { total: 0, producers: 0, buyers: 0 },
      }));
  }, []);

  useEffect(() => {
    if (!settings) return;
    const update = () => setRemaining(Math.max(0, new Date(settings.launchAt).getTime() - Date.now()));
    update();
    const timer = window.setInterval(update, 1000);
    return () => window.clearInterval(timer);
  }, [settings]);

  const days = Math.floor(remaining / 86_400_000);
  const hours = Math.floor((remaining % 86_400_000) / 3_600_000);
  const minutes = Math.floor((remaining % 3_600_000) / 60_000);
  const seconds = Math.floor((remaining % 60_000) / 1000);
  const number = (value: number) => new Intl.NumberFormat(language, { minimumIntegerDigits: 2, useGrouping: false }).format(value);

  const submit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitting(true);
    setNotice(null);
    try {
      const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001/api/v1";
      const response = await fetch(`${apiUrl}/launch/waitlist`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, role, language }),
      });
      if (!response.ok) throw new Error("waitlist");
      const payload = await response.json();
      if (!payload.emailSent) {
        setNotice("email-error");
        return;
      }
      setNotice(payload.alreadyRegistered ? "duplicate" : "success");
      setEmail("");
      if (settings && !payload.alreadyRegistered) setSettings({ ...settings, waitlist: { ...settings.waitlist, total: settings.waitlist.total + 1, [role === "PRODUCER" ? "producers" : "buyers"]: settings.waitlist[role === "PRODUCER" ? "producers" : "buyers"] + 1 } });
    } catch {
      setNotice("error");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="launch" className="border-y border-[#d8fa6d]/20 bg-[#d8fa6d] px-6 py-20 text-[#0b0d0b] lg:px-10 lg:py-28">
      <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
        <div>
          <p className="text-xs font-black uppercase tracking-[0.25em] text-black/55">{t("launchKicker")}</p>
          <h2 className="mt-4 max-w-3xl text-5xl font-black leading-[0.94] tracking-[-0.07em] sm:text-7xl">{t("launchTitle")}</h2>
          <p className="mt-6 max-w-xl text-base leading-7 text-black/65">{t("launchDescription")}</p>
          <div className="mt-8 flex flex-wrap gap-3" aria-label={t("launchCountdown") }>
            {[[days, "launchDays"], [hours, "launchHours"], [minutes, "launchMinutes"], [seconds, "launchSeconds"]].map(([value, label]) => (
              <div key={label} className="min-w-20 rounded-2xl border border-black/15 bg-white/35 px-4 py-3 text-center">
                <p className="text-3xl font-black tabular-nums">{number(Number(value))}</p>
                <p className="mt-1 text-[10px] font-bold uppercase tracking-[0.15em] text-black/55">{t(String(label))}</p>
              </div>
            ))}
          </div>
          <p className="mt-5 text-sm font-semibold text-black/55">{t("launchBetaLimit").replace("{count}", String(settings?.betaLimit ?? 500))}</p>
        </div>
        <div className="rounded-[2rem] bg-[#0b0d0b] p-6 text-white shadow-2xl sm:p-8">
          <div className="flex items-center gap-3 text-[#d8fa6d]"><Clock3 size={19} /><span className="text-xs font-black uppercase tracking-[0.2em]">{t("launchFormEyebrow")}</span></div>
          <h3 className="mt-5 text-2xl font-black tracking-[-0.04em]">{t("launchFormTitle")}</h3>
          <p className="mt-3 text-sm leading-6 text-white/55">{t("launchFormDescription")}</p>
          <form className="mt-6 space-y-4" onSubmit={submit}>
            <label className="block"><span className="mb-2 block text-xs font-bold uppercase tracking-[0.14em] text-white/55">{t("email")}</span><input required type="email" value={email} onChange={(event) => setEmail(event.target.value)} placeholder={t("launchEmailPlaceholder")} className="w-full rounded-xl border border-white/15 bg-white/[0.06] px-4 py-3 text-white outline-none placeholder:text-white/25 focus:border-[#d8fa6d]" /></label>
            <label className="block"><span className="mb-2 block text-xs font-bold uppercase tracking-[0.14em] text-white/55">{t("launchUserType")}</span><select value={role} onChange={(event) => setRole(event.target.value as "PRODUCER" | "BUYER")} className="w-full rounded-xl border border-white/15 bg-[#151b16] px-4 py-3 text-white outline-none focus:border-[#d8fa6d]"><option value="PRODUCER">{t("producer")}</option><option value="BUYER">{t("buyer")}</option></select></label>
            <button disabled={submitting} type="submit" className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#d8fa6d] px-5 py-3.5 text-sm font-black text-[#0b0d0b] transition hover:bg-white disabled:cursor-wait disabled:opacity-60">{submitting ? t("launchSubmitting") : t("launchNotifyButton")} <ArrowRight size={16} /></button>
          </form>
          {notice === "success" && <p role="status" className="mt-4 text-sm font-semibold text-[#d8fa6d]">{t(role === "PRODUCER" ? "launchSuccessProducer" : "launchSuccessBuyer")}</p>}
          {notice === "duplicate" && <p role="status" className="mt-4 text-sm font-semibold text-[#ffb4a7]">{t(role === "PRODUCER" ? "launchDuplicateProducer" : "launchDuplicateBuyer")}</p>}
          {notice === "email-error" && <p role="alert" className="mt-4 text-sm font-semibold text-[#ffb4a7]">{t("launchEmailError")}</p>}
          {notice === "error" && <p role="alert" className="mt-4 text-sm font-semibold text-[#ffb4a7]">{t("launchError")}</p>}
        </div>
      </div>
    </section>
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
  const { t, language } = useLanguage();
  const coverGradient =
    coverGradients[beat.id.charCodeAt(0) % coverGradients.length];
  const license = beat.licenses.find((item) => item.enabled);
  return (
    <article id={`beat-${beat.id}`} className="group rounded-[1.75rem] border border-white/10 bg-white/[0.045] p-3 transition duration-300 hover:-translate-y-1 hover:border-white/25 hover:bg-white/[0.075]">
      <div
        className={`relative aspect-[1.25] overflow-hidden rounded-[1.25rem] bg-gradient-to-br ${coverGradient}`}
      >
        {beat.cover?.imageUrl && (
          <Image src={beat.cover.imageUrl} alt="" fill unoptimized
            className="object-cover mix-blend-screen opacity-75"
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
          disabled={!beat.audio?.audioUrl}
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
          <Waveform color="bg-white/80" compact playing={active} />
        </div>
      </div>
      <div className="flex items-end justify-between gap-4 px-1 pb-1 pt-4">
        <div className="min-w-0">
          <Link href={`/beat/${beat.id}`} className="block truncate text-[17px] font-semibold tracking-tight text-white hover:text-[#d8fa6d]">
            {beat.title}
          </Link>
          <a
            href={`/${beat.producer.username}`}
            className="mt-1 flex items-center gap-2 truncate text-sm text-white/65 hover:text-[#d8fa6d]"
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
          <p className="mt-3 text-[11px] font-bold uppercase tracking-[0.16em] text-white/65">
            {beat.mood ?? t("newVibe")} {beat.bpm ? `· ${beat.bpm} BPM` : ""}
          </p>
        </div>
        <div className="shrink-0 text-right">
          <p className="text-lg font-semibold text-[#d8fa6d]">
            {license ? formatPrice(license.priceCents, language) : t("consult")}
          </p>
          <p className="mt-1 text-[10px] uppercase tracking-widest text-white/65">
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
        <span className="flex items-center gap-1.5 text-xs text-white/65">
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
        {isReadyProd ? (
          <button
            type="button"
            onClick={onAddToCart}
            disabled={!license}
            className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-white/[0.08] px-4 py-3 text-xs font-bold text-white transition hover:bg-[#d8fa6d] hover:text-[#0b0d0b] disabled:cursor-not-allowed disabled:opacity-40"
          >
            <ShoppingCart size={15} /> {t("addCart")}
          </button>
        ) : (
          <LaunchDisabledAction
            label={t("addCart")}
            wrapperClassName="flex-1"
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-white/[0.08] px-4 py-3 text-xs font-bold text-white"
            noteClassName="mt-2 text-[10px] leading-4 text-white/50"
          />
        )}
      </div>
    </article>
  );
}

export function LandingPage({
  initialUser,
  beats,
  kits,
  services,
  recommendations,
  kitCount,
  unavailable,
}: {
  initialUser: { displayName: string; avatarUrl: string | null } | null;
  beats: PublicCatalogBeat[];
  kits: PublicKit[];
  services: PublicService[];
  recommendations: LandingRecommendation[];
  kitCount: number;
  unavailable: { beats: boolean; kits: boolean; services: boolean };
}) {
  const { t, language } = useLanguage();
  const [advancedDiscovery, setAdvancedDiscovery] = useState(false);
  const [currentUser, setCurrentUser] = useState(initialUser);
  const [beatLimit, setBeatLimit] = useState(INITIAL_LANDING_BEATS);
  const [activeTestimonialIndex, setActiveTestimonialIndex] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const [showAllFaqs, setShowAllFaqs] = useState(false);
  const [activeBeat, setActiveBeat] = useState<string | null>(null);
  const [favorites, setFavorites] = useState<string[]>([]);
  const [likeCounts, setLikeCounts] = useState<Record<string, number>>({});
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [playlists, setPlaylists] = useState<Playlist[]>([]);
  const [playlistPickerBeat, setPlaylistPickerBeat] = useState<PublicCatalogBeat | null>(null);
  const [playlistName, setPlaylistName] = useState("");
  const [playlistDescription, setPlaylistDescription] = useState("");
  const [playlistSaving, setPlaylistSaving] = useState(false);
  const [playlistNotice, setPlaylistNotice] = useState<string | null>(null);
  const [activePlaylistId, setActivePlaylistId] = useState<string | null>(null);
  const authChecked = true;
  const isAuthenticated = currentUser !== null;
  const [drawer, setDrawer] = useState<Drawer>(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [genre, setGenre] = useState("Todos");
  const [discoveryFilters, setDiscoveryFilters] = useState<DiscoveryFilters>({
    semantic: false,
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
  const [historyIds, setHistoryIds] = useState<string[]>([]);
  const [savedSearches, setSavedSearches] = useState<Array<{ id: string; label: string; query: string; genre: string; createdAt: string }>>([]);
  const [hydrated, setHydrated] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const pendingLikeIds = useRef(new Set<string>());
  const legacyProducerPreferencesRef = useRef({
    following: [] as string[],
    subscribed: [] as string[],
    notificationsEnabled: [] as string[],
  });
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    setFavorites(readLikedBeatIds());
    const storedCart = readLocalValue("mundo-sonoro:cart");
    if (Array.isArray(storedCart)) setCartItems(storedCart.filter((item) => typeof item?.beatId === "string" && typeof item?.licenseId === "string"));
    const storedDiscovery = readLocalValue("mundo-sonoro:discovery");
    if (storedDiscovery && typeof storedDiscovery === "object") {
      if (Array.isArray(storedDiscovery.followedProducers)) {
        setFollowedProducers(storedDiscovery.followedProducers);
        legacyProducerPreferencesRef.current.following = storedDiscovery.followedProducers;
      }
      if (Array.isArray(storedDiscovery.subscribedProducers)) {
        setSubscribedProducers(storedDiscovery.subscribedProducers);
        legacyProducerPreferencesRef.current.subscribed = storedDiscovery.subscribedProducers;
      }
      if (Array.isArray(storedDiscovery.notificationProducers)) {
        setNotificationProducers(storedDiscovery.notificationProducers);
        legacyProducerPreferencesRef.current.notificationsEnabled = storedDiscovery.notificationProducers;
      }
      if (Array.isArray(storedDiscovery.historyIds)) setHistoryIds(storedDiscovery.historyIds);
      const searches = storedDiscovery.savedSearches;
      if (Array.isArray(searches)) {
        setSavedSearches(searches.filter((item) =>
          item && ["id", "label", "query", "genre"].every((key) => typeof item[key] === "string"),
        ));
      }
    }
    setHydrated(true);
    let cancelled = false;
    if (!initialUser) {
      void getCurrentCommentUser()
        .then((user) => {
          if (!cancelled && user) setCurrentUser({ displayName: user.displayName, avatarUrl: user.avatarUrl ?? null });
        })
        .catch(() => {});
    }
    return () => { cancelled = true; };
  }, [initialUser]);

  useEffect(() => {
    if (!currentUser) return;
    let cancelled = false;
    void getMyPlaylists()
      .then((items) => { if (!cancelled) setPlaylists(items); })
      .catch(() => { if (!cancelled) setPlaylistNotice("playlistLoadError"); });
    return () => { cancelled = true; };
  }, [currentUser]);

  useEffect(() => {
    if (!currentUser) return;
    let cancelled = false;
    setSavedSearches([]);
    const api = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001/api/v1";
    fetch(`${api}/users/me/saved-searches`, { credentials: "include" })
      .then((response) => { if (!response.ok) throw new Error(); return response.json(); })
      .then((items) => { if (!cancelled && Array.isArray(items)) setSavedSearches(items); })
      .catch(() => { if (!cancelled) toast.error(t("savedSearchSyncError")); });
    return () => { cancelled = true; };
  }, [currentUser, t]);

  const producerHandles = useMemo(
    () => [...new Set(beats.map((beat) => beat.producer.username))],
    [beats],
  );

  useEffect(() => {
    if (!hydrated) return;
    let cancelled = false;
    void Promise.all([fetchLikedBeatIds(), fetchProducerEngagements(producerHandles)])
      .then(([likedBeatIds, producerStatuses]) => {
        if (cancelled) return;
        setFavorites(likedBeatIds);
        setFollowedProducers(producerHandles.filter((handle) => producerStatuses[handle]?.following));
        setSubscribedProducers(producerHandles.filter((handle) => producerStatuses[handle]?.subscribed));
        setNotificationProducers(producerHandles.filter((handle) => producerStatuses[handle]?.notificationsEnabled));

        const legacyPreferences = legacyProducerPreferencesRef.current;
        for (const handle of producerHandles) {
          const status = producerStatuses[handle];
          const migration = {
            ...(legacyPreferences.following.includes(handle) && !status?.following ? { following: true } : {}),
            ...(legacyPreferences.subscribed.includes(handle) && !status?.subscribed ? { subscribed: true } : {}),
            ...(legacyPreferences.notificationsEnabled.includes(handle) && !status?.notificationsEnabled ? { notificationsEnabled: true } : {}),
          };
          if (Object.keys(migration).length > 0) {
            void setProducerEngagement(handle, migration).then((updated) => {
              if (cancelled) return;
              if (updated.following) setFollowedProducers((current) => [...new Set([...current, handle])]);
              if (updated.subscribed) setSubscribedProducers((current) => [...new Set([...current, handle])]);
              if (updated.notificationsEnabled) setNotificationProducers((current) => [...new Set([...current, handle])]);
            }).catch(() => undefined);
          }
        }
      })
      .catch(() => undefined);
    return () => { cancelled = true; };
  }, [hydrated, producerHandles]);

  useEffect(() => {
    if (hydrated)
      writeLikedBeatIds(favorites);
  }, [favorites, hydrated]);
  useEffect(() => {
    if (hydrated)
      writeLocalValue(
        "mundo-sonoro:cart",
        JSON.stringify(cartItems),
      );
  }, [cartItems, hydrated]);
  useEffect(() => {
    if (!hydrated) return;
    writeDiscoveryPreferences({
      followedProducers,
      subscribedProducers,
      notificationProducers,
      historyIds,
      ...(!currentUser ? { savedSearches } : {}),
    });
  }, [currentUser, followedProducers, historyIds, hydrated, notificationProducers, savedSearches, subscribedProducers]);
  useEffect(
    () => () => {
      audioRef.current?.pause();
      audioRef.current = null;
    },
    [],
  );

  useEffect(() => {
    if (!menuOpen) return;
    const dismiss = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setMenuOpen(false);
      menuButtonRef.current?.focus();
    };
    window.addEventListener("keydown", dismiss);
    return () => window.removeEventListener("keydown", dismiss);
  }, [menuOpen]);

  useEffect(() => {
    if (!drawer) return;
    const dialog = dialogRef.current;
    dialog?.showModal();
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      dialog?.close();
      document.body.style.overflow = overflow;
    };
  }, [drawer]);

  const genres = useMemo(
    () => [
      "Todos",
      ...Array.from(
        new Set(beats.map((beat) => beat.genre).filter(Boolean) as string[]),
      ),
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
      const minPrice = beat.licenses.filter((license) => license.enabled).reduce((min, license) => Math.min(min, license.priceCents), Number.POSITIVE_INFINITY);
      const hasFiles = (needle: string) => beat.tags.some((tag) => tag.toLowerCase().includes(needle)) || beat.licenses.some((license) => (license.deliveryFormat ?? "").toLowerCase().includes(needle));
      const matchesPrice = discoveryFilters.price === "all" ||
        (discoveryFilters.price === "free" && (beat.freeDownloadEnabled || minPrice === 0)) ||
        (discoveryFilters.price === "under-10k" && minPrice <= 1_000_000) ||
        (discoveryFilters.price === "under-25k" && minPrice <= 2_500_000) ||
        (discoveryFilters.price === "over-25k" && Number.isFinite(minPrice) && minPrice > 2_500_000);
      const matchesFiles = discoveryFilters.files === "all" || hasFiles(discoveryFilters.files);
      const matchesLicense = discoveryFilters.license === "all" || beat.licenses.some((license) => license.enabled && license.type === discoveryFilters.license);
      return matchesPrice && matchesFiles && matchesLicense && (!discoveryFilters.verifiedOnly || Boolean(beat.producer.verified));
    };
    const matches = beats.filter((beat) => {
      const matchesGenre = genre === "Todos" || beat.genre === genre;
      return matchesGenre && matchesQuery(beat) && matchesAdvancedFilters(beat);
    });
    return [...matches].sort((a, b) => {
      if (discoveryFilters.sort === "likes") return b.likeCount - a.likeCount;
      if (discoveryFilters.sort === "oldest") return new Date(a.createdAt ?? 0).getTime() - new Date(b.createdAt ?? 0).getTime();
      if (discoveryFilters.sort === "newest") return new Date(b.createdAt ?? 0).getTime() - new Date(a.createdAt ?? 0).getTime();
      if (query && discoveryFilters.semantic) {
        const tokenCount = (beat: PublicCatalogBeat) => query.split(/\s+/).filter((token) => [beat.title, beat.genre, beat.mood, ...beat.tags].join(" ").toLowerCase().includes(token)).length;
        return tokenCount(b) - tokenCount(a);
      }
      return 0;
    });
  }, [beats, discoveryFilters, genre, searchTerm]);
  const visibleBeats = filteredBeats.slice(0, beatLimit);
  const cart = cartItems.flatMap((item) => {
    const beat = beats.find((candidate) => candidate.id === item.beatId);
    const license =
      beat?.licenses.find((candidate) => candidate.id === item.licenseId && candidate.enabled);
    return beat && license ? [{ beat, license }] : [];
  });
  const cartTotal = cart.reduce(
    (total, item) => total + item.license.priceCents,
    0,
  );

  const togglePlay = (beat: PublicCatalogBeat) => {
    if (!beat.audio?.audioUrl) return;
    if (activeBeat === beat.id) {
      audioRef.current?.pause();

      setActiveBeat(null);
      return;
    }
    audioRef.current?.pause();
    const audio = new Audio(beat.audio.audioUrl);
    audio.preload = "auto";

    audio.onplay = () => {
      if (audioRef.current !== audio) return;
      setActiveBeat(beat.id);
      setHistoryIds((current) => [beat.id, ...current.filter((id) => id !== beat.id)].slice(0, 12));
      void trackBeatEvent(beat.id, "PLAY");
    };
    audio.onended = () => {
      if (audioRef.current !== audio) return;

      setActiveBeat(null);
    };
    const handleError = () => {
      if (audioRef.current !== audio) return;
      audioRef.current = null;

      setActiveBeat(null);
      toast.error(t("audioPlaybackError"));
    };
    audio.onerror = handleError;
    audioRef.current = audio;
    void audio.play().catch(handleError);
  };
  const addToCart = (beat: PublicCatalogBeat) => {
    if (!isReadyProd) return;
    const license = beat.licenses.find((item) => item.enabled);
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
      setPlaylistNotice("playlistSignIn");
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
      setPlaylistNotice("playlistSaved");
    } catch {
      setPlaylistNotice("playlistSaveError");
    } finally {
      setPlaylistSaving(false);
    }
  };
  const addBeatToExistingPlaylist = async (playlist: Playlist) => {
    if (!playlistPickerBeat) return;
    if (playlist.items.some((item) => item.beat.id === playlistPickerBeat.id)) {
      setPlaylistNotice("playlistDuplicate");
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
      setPlaylistNotice("playlistAdded");
    } catch {
      setPlaylistNotice("playlistAddError");
    }
  };
  const removeBeatFromCurrentPlaylist = async (playlist: Playlist, beatId: string) => {
    try {
      const next = playlist.slug
        ? await removeBeatFromPlaylist(playlist.id, beatId)
        : { ...playlist, items: playlist.items.filter((item) => item.beat.id !== beatId).map((item, index) => ({ ...item, sortOrder: index })) };
      replacePlaylist(next);
    } catch {
      setPlaylistNotice("playlistRemoveError");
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
      setPlaylistNotice("playlistReorderError");
    }
  };
  const sharePlaylist = async (playlist: Playlist) => {
    if (!playlist.slug) {
      setPlaylistNotice("playlistAccountRequired");
      return;
    }
    let shareable = playlist;
    if (!playlist.isPublic) {
      try {
        shareable = await updatePlaylist(playlist.id, { isPublic: true });
        replacePlaylist(shareable);
      } catch {
        setPlaylistNotice("playlistShareError");
        return;
      }
    }
    const url = `${window.location.origin}/playlist/${shareable.slug}`;
    try {
      if (navigator.share) await navigator.share({ title: shareable.name, url });
      else {
        await navigator.clipboard.writeText(url);
        setPlaylistNotice("playlistCopied");
      }
    } catch {
      // El usuario puede cancelar el diálogo nativo.
    }
  };
  const activePlaylist = playlists.find((playlist) => playlist.id === activePlaylistId) ?? playlists[0] ?? null;
  const toggleLike = async (beat: PublicCatalogBeat) => {
    if (pendingLikeIds.current.has(beat.id)) return;
    pendingLikeIds.current.add(beat.id);
    const wasLiked = favorites.includes(beat.id);
    setFavorites((current) =>
      wasLiked ? current.filter((id) => id !== beat.id) : [...new Set([...current, beat.id])],
    );
    try {
      const result = await toggleBeatLike(beat.id);
      setFavorites((current) =>
        result.liked ? [...new Set([...current, beat.id])] : current.filter((id) => id !== beat.id),
      );
      setLikeCounts((current) => ({ ...current, [beat.id]: result.likeCount }));
      void trackBeatEvent(beat.id, "FAVORITE", { liked: result.liked });
    } catch {
      setFavorites((current) =>
        wasLiked ? [...new Set([...current, beat.id])] : current.filter((id) => id !== beat.id),
      );
      toast.error(t("likeError"));
    } finally {
      pendingLikeIds.current.delete(beat.id);
    }
  };
  const shareBeat = async (beat: PublicCatalogBeat) => {
    const url = `${window.location.origin}/${beat.producer.username}#beat-${beat.id}`;
    try {
      if (typeof navigator.share === "function")
        await navigator.share({
          title: beat.title,
          text: `${beat.title} · ${beat.producer.displayName}`,
          url,
        });
      else await navigator.clipboard.writeText(url);
      void trackBeatEvent(beat.id, "SHARE");
    } catch {
      // El usuario puede cancelar el diálogo nativo.
    }
  };
  const toggleFollow = async (username: string) => {
    const wasFollowing = followedProducers.includes(username);
    const nextFollowing = !wasFollowing;
    setFollowedProducers((current) =>
      nextFollowing ? [...new Set([...current, username])] : current.filter((item) => item !== username),
    );
    try {
      const result = await setProducerEngagement(username, { following: nextFollowing });
      setFollowedProducers((current) =>
        result.following ? [...new Set([...current, username])] : current.filter((item) => item !== username),
      );
    } catch {
      setFollowedProducers((current) =>
        wasFollowing ? [...new Set([...current, username])] : current.filter((item) => item !== username),
      );
      toast.error(t("engagementUpdateError"));
    }
  };
  const toggleSubscription = async (username: string) => {
    const wasSubscribed = subscribedProducers.includes(username);
    const nextSubscribed = !wasSubscribed;
    setSubscribedProducers((current) =>
      nextSubscribed ? [...new Set([...current, username])] : current.filter((item) => item !== username),
    );
    try {
      const result = await setProducerEngagement(username, { subscribed: nextSubscribed });
      setSubscribedProducers((current) =>
        result.subscribed ? [...new Set([...current, username])] : current.filter((item) => item !== username),
      );
    } catch {
      setSubscribedProducers((current) =>
        wasSubscribed ? [...new Set([...current, username])] : current.filter((item) => item !== username),
      );
      toast.error(t("engagementUpdateError"));
    }
  };
  const toggleProducerNotifications = async (username: string) => {
    const wereEnabled = notificationProducers.includes(username);
    const nextEnabled = !wereEnabled;
    setNotificationProducers((current) =>
      nextEnabled ? [...new Set([...current, username])] : current.filter((item) => item !== username),
    );
    try {
      const result = await setProducerEngagement(username, { notificationsEnabled: nextEnabled });
      setNotificationProducers((current) =>
        result.notificationsEnabled ? [...new Set([...current, username])] : current.filter((item) => item !== username),
      );
    } catch {
      setNotificationProducers((current) =>
        wereEnabled ? [...new Set([...current, username])] : current.filter((item) => item !== username),
      );
      toast.error(t("engagementUpdateError"));
    }
  };
  const saveDiscoverySearch = () => {
    const query = searchTerm.trim();
    const label = query || (genre !== "Todos" ? genre : t("allSounds"));
    persistSavedSearches([{ id: crypto.randomUUID(), label: label.slice(0, 120), query: query.slice(0, 120), genre: genre.slice(0, 80), createdAt: new Date().toISOString() }, ...savedSearches].slice(0, 8));
    setDiscoveryTab("saved");
  };
  const persistSavedSearches = (searches: typeof savedSearches) => {
    if (!currentUser) { setSavedSearches(searches); return; }
    const api = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001/api/v1";
    void fetch(`${api}/users/me/saved-searches`, { method: "PATCH", credentials: "include", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ searches }) })
      .then((response) => { if (!response.ok) throw new Error(); setSavedSearches(searches); })
      .catch(() => toast.error(t("savedSearchSyncError")));
  };
  const useSavedSearch = (savedSearch: { query: string; genre: string }) => {
    setSearchTerm(savedSearch.query);
    setGenre(savedSearch.genre);
    setDiscoveryTab("forYou");
  };
  const signOut = async () => {
    try {
      const apiUrl = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:3001/api/v1";
      const response = await fetch(`${apiUrl}/auth/logout`, {
        method: "POST",
        credentials: "include",
      });
      if (!response.ok) throw new Error("logout");
      setCurrentUser(null);
      setSavedSearches([]);
      setPlaylists([]);
      setActivePlaylistId(null);
      setPlaylistPickerBeat(null);
      setMenuOpen(false);
    } catch {
      toast.error(t("logoutError"));
    }
  };
  const heroBeat = beats.find((beat) => beat.audio?.audioUrl);
  const favoriteBeats = beats.filter((beat) => favorites.includes(beat.id));
  const supportEmail = process.env.NEXT_PUBLIC_SUPPORT_EMAIL?.trim() || process.env.NEXT_PUBLIC_LEGAL_EMAIL?.trim() || "estudioaws9@gmail.com";

  return (
    <main id="top" className="overflow-hidden bg-[#0b0d0b] text-[#f4f3ec]">
      <section className="grain relative min-h-[760px] border-b border-white/10">
        <div className="hero-grid absolute inset-0 opacity-80" />
        <div className="ambient absolute -left-32 top-20 h-72 w-72 rounded-full bg-[#d8fa6d]/10 blur-3xl" />
        <div className="ambient-delay absolute right-[-10rem] top-44 h-96 w-96 rounded-full bg-[#ff846c]/10 blur-3xl" />
        <header className="relative z-20 mx-auto flex max-w-[1800px] items-center justify-between gap-4 px-6 py-6 lg:px-10">
          <a
            href="#top"
            className="flex shrink-0 items-center gap-3"
            aria-label={t("backHome")}
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#d8fa6d] text-[#0b0d0b]">
              <Disc3 size={19} strokeWidth={2.6} />
            </span>
            <span className="hidden text-sm font-black uppercase tracking-[0.22em] text-white min-[480px]:inline">
              Mundo Sonoro
            </span>
          </a>
          <nav className="hidden items-center gap-5 text-sm text-white/55 min-[1800px]:flex">
            <a href="#explore" className="transition hover:text-white">
              {t("navExplore")}
            </a>
            <a href="#kits-services" className="transition hover:text-white">
              {t("navKits")}
            </a>
            <a href="#producers" className="transition hover:text-white">
              {t("navProducers")}
            </a>
            {recommendations.length > 0 && <a href="#testimonials" className="transition hover:text-white">
              {t("navTestimonials")}
            </a>}
            <a href="#pricing" className="transition hover:text-white">
              {t("navPlans")}
            </a>
          </nav>
          <div className="flex shrink-0 items-center gap-2">
            <div className="hidden lg:block">
              <LanguageSwitcher dark />
            </div>
            <button
              type="button"
              aria-label={t("viewFavorites")}
              onClick={() => { setMenuOpen(false); setDrawer("favorites"); }}
              className="relative flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-white/75 transition hover:border-white/35 hover:text-[#d8fa6d]"
            >
              <Heart
                size={17}
                fill={drawer === "favorites" ? "currentColor" : "none"}
              />
              {favoriteBeats.length > 0 && (
                <span className="absolute -right-1 -top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#ff846c] px-1 text-[9px] font-black text-[#0b0d0b]">
                  {favoriteBeats.length}
                </span>
              )}
            </button>
            <button
              type="button"
              aria-label={t("viewCart")}
              onClick={() => { setMenuOpen(false); setDrawer("cart"); }}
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
              aria-label={t("playlists")}
              onClick={() => { setMenuOpen(false); setPlaylistPickerBeat(null); setDrawer("playlists"); }}
              className="relative flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-white/75 transition hover:border-white/35 hover:text-[#d8fa6d]"
            >
              <ListMusic size={17} />
              {playlists.length > 0 && (
                <span className="absolute -right-1 -top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#9eece0] px-1 text-[9px] font-black text-[#0b0d0b]">
                  {playlists.length}
                </span>
              )}
            </button>
            <div className="hidden items-center gap-3 min-[1800px]:flex">
              {authChecked && isAuthenticated ? (
                <>
                  <a
                    href={getBackofficeUrl()}
                    className="rounded-full bg-[#d8fa6d] px-5 py-3 text-sm font-bold text-[#0b0d0b] transition hover:bg-white"
                  >
                    {t("goToBackoffice")} <ArrowRight className="ml-2 inline" size={16} />
                  </a>
                  <button
                    type="button"
                    onClick={() => void signOut()}
                    className="px-4 py-2 text-sm font-medium text-white/70 transition hover:text-white"
                  >
                    {t("logout")}
                  </button>
                </>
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
                  >
                    {t("navStore")} <ArrowRight className="ml-2 inline" size={16} />
                  </Link>
                </>
              )}
            </div>
            <button
              type="button"
              aria-label={menuOpen ? t("closeMenu") : t("openMenu")}
              aria-expanded={menuOpen}
              ref={menuButtonRef}
              aria-controls="landing-navigation-menu"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 min-[1800px]:hidden"
              onClick={() => setMenuOpen(!menuOpen)}
            >
              {menuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </header>
        {menuOpen && (
          <div id="landing-navigation-menu" className="absolute inset-x-6 top-[88px] z-30 max-h-[calc(100dvh-7rem)] overflow-y-auto rounded-2xl border border-white/10 bg-[#131712]/95 p-5 shadow-2xl backdrop-blur sm:inset-x-auto sm:right-10 sm:w-80 min-[1800px]:hidden">
            <div className="flex flex-col gap-4 text-sm text-white/70">
              {authChecked && isAuthenticated && (
                <div className="flex items-center gap-3 border-b border-white/10 pb-4">
                  {currentUser.avatarUrl ? (
                    <Image
                      src={currentUser.avatarUrl}
                      alt=""
                      width={40}
                      height={40}
                      unoptimized
                      className="h-10 w-10 shrink-0 rounded-full border border-white/15 object-cover"
                    />
                  ) : (
                    <span aria-hidden="true" className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#d8fa6d] font-bold text-[#0b0d0b]">
                      {currentUser.displayName.slice(0, 1).toUpperCase()}
                    </span>
                  )}
                  <p className="truncate font-semibold text-white">{currentUser.displayName}</p>
                </div>
              )}
              <div className="flex items-center justify-between border-b border-white/10 pb-4 lg:hidden">
                <span>{t("language")}</span>
                <LanguageSwitcher dark />
              </div>
              <a href="#explore" onClick={() => setMenuOpen(false)}>
                {t("navExplore")}
              </a>
              <a href="#kits-services" onClick={() => setMenuOpen(false)}>
                {t("navKits")}
              </a>
              <a href="#producers" onClick={() => setMenuOpen(false)}>
                {t("navProducers")}
              </a>
              {recommendations.length > 0 && <a href="#testimonials" onClick={() => setMenuOpen(false)}>
                {t("navTestimonials")}
              </a>}
              <a href="#pricing" onClick={() => setMenuOpen(false)}>
                {t("navPlans")}
              </a>
              {authChecked && (
                isAuthenticated ? (
                  <div className="flex flex-col gap-4 border-t border-white/10 pt-4">
                    <a
                      href={getBackofficeUrl()}
                      className="rounded-full bg-[#d8fa6d] px-4 py-3 font-bold text-[#0b0d0b]"
                      onClick={() => setMenuOpen(false)}
                    >
                      {t("goToBackoffice")} <ArrowRight className="ml-2 inline" size={15} />
                    </a>
                    <button
                      type="button"
                      onClick={() => void signOut()}
                      className="text-left"
                    >
                      {t("logout")}
                    </button>
                  </div>
                ) : (
                  <div className="flex flex-col gap-4 border-t border-white/10 pt-4">
                    <Link href="/login" onClick={() => setMenuOpen(false)}>{t("signIn")}</Link>
                    <Link href="/register" onClick={() => setMenuOpen(false)}>{t("navRegister")}</Link>
                    <Link
                      href="/register?type=producer"
                      className="rounded-full bg-[#d8fa6d] px-4 py-3 font-bold text-[#0b0d0b]"
                      onClick={() => setMenuOpen(false)}
                    >
                      {t("navStore")} <ArrowRight className="ml-2 inline" size={15} />
                    </Link>
                  </div>
                )
              )}
            </div>
          </div>
        )}

        <div
          className="relative mx-auto grid grid-cols-1 max-w-7xl items-center gap-16 px-6 pb-24 pt-16 lg:grid-cols-[1fr_0.82fr] lg:px-10 lg:pb-32 lg:pt-20"
        >
          <div className="max-w-2xl">
            <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-[#d8fa6d]/25 bg-[#d8fa6d]/10 px-3 py-1.5 text-[11px] font-bold uppercase tracking-[0.18em] text-[#d8fa6d]">
              <Sparkles size={13} /> {t("heroKicker")}
            </div>
            <h1 className="[overflow-wrap:anywhere] max-w-3xl text-6xl font-black leading-[0.93] tracking-[-0.07em] text-white sm:text-7xl lg:text-[6.75rem]">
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
              <p className="text-xs leading-5 text-white/65">
                {t("artistSpace")}
              </p>
            </div>
          </div>
          <div className="relative mx-auto w-full max-w-[510px] lg:mr-0">
            <div className="absolute -right-10 top-8 h-40 w-40 rounded-full bg-[#ff846c]/25 blur-3xl" />
            <div
              className={`hero-interactive-card relative rounded-[2rem] border border-white/15 bg-[#161b14]/90 p-4 shadow-2xl shadow-black/40 backdrop-blur-xl ${activeBeat ? "hero-is-listening" : ""}`}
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
              <div className="hero-visual-surface relative aspect-[1.12] overflow-hidden rounded-[1.35rem] bg-[#a7bf78] p-6 text-[#0b0d0b]">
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

                  </div>
                  <div>
                    <p className="line-clamp-2 break-words text-4xl font-black leading-none tracking-[-0.08em] sm:text-6xl">
                      {heroBeat?.title ?? t("catalog")}
                    </p>
                    <p className="mt-4 text-xs font-bold uppercase tracking-[0.2em] text-black/70">
                      {t("soundSelection")}
                    </p>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-4 px-2 pb-1 pt-5">
                <button
                  type="button"
                  disabled={!heroBeat}
                  aria-label={heroBeat ? `${activeBeat === heroBeat.id ? t("pause") : t("play")} ${heroBeat.title}` : t("noReleases")}
                  onClick={() => heroBeat && togglePlay(heroBeat)}
                  className="flex h-12 w-12 disabled:opacity-40 shrink-0 items-center justify-center rounded-full bg-[#d8fa6d] text-[#0b0d0b] transition hover:scale-105"
                >
                  {activeBeat === heroBeat?.id ? <Pause fill="currentColor" size={18} /> : <Play fill="currentColor" size={18} className="ml-0.5" />}
                </button>
                <div className="min-w-0 flex-1">
                  <div className="flex justify-between text-xs">
                    <span className="min-w-0 truncate font-semibold text-white">
                      {heroBeat?.title ?? t("noReleases")}
                    </span>
                    {heroBeat && <span className="ml-2 truncate text-white/65">{heroBeat.producer.displayName}</span>}
                  </div>
                  <div className="mt-2">
                    <Waveform compact playing={Boolean(heroBeat && activeBeat === heroBeat.id)} />
                  </div>
                </div>
              </div>
            </div>
            <div className="pointer-events-none absolute -bottom-12 -left-8 hidden rounded-2xl border border-white/15 bg-[#20261d] p-4 shadow-xl sm:block">
              <div className="flex items-center gap-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#ff846c] text-[#0b0d0b]">
                  <Headphones size={16} />
                </span>
                <div>
                  <p className="text-xs font-bold text-white">
                    {t("goFurther")}
                  </p>
                  <p className="mt-1 text-[10px] uppercase tracking-widest text-white/65">
                    {t("withYourStore")}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="overflow-hidden border-b border-white/10 bg-[#d8fa6d] py-4 text-[#0b0d0b]">
        <div className="marquee-track flex w-max items-center gap-8 whitespace-nowrap text-[11px] font-black uppercase tracking-[0.25em]">
          <span>{t("beatsThatSpeak")}</span>
          <span>✳</span>
          <span>{t("storesForSound")}</span>
          <span>✳</span>
          <span>{t("clearLicenses")}</span>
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
        className="mx-auto max-w-7xl px-6 py-24 lg:px-10 lg:py-32"

      >
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div>
            <p className="mb-5 text-xs font-bold uppercase tracking-[0.25em] text-[#d8fa6d]">
              {t("exploreKicker")}
            </p>
            <h2 className="[overflow-wrap:anywhere] max-w-2xl text-4xl font-black leading-none tracking-[-0.05em] text-white sm:text-6xl">
              {t("exploreTitle")}
            </h2>
          </div>
          {!unavailable.beats && <span className="text-sm font-semibold text-white/65">
            {filteredBeats.length.toLocaleString(language)} {t("published")}
          </span>}
        </div>
        {!unavailable.beats && <div className="mt-8 space-y-4">
          {!advancedDiscovery && <><label className="block"><span className="sr-only">{t("searchPlaceholder")}</span><input type="search" value={searchTerm} onChange={(event) => { setSearchTerm(event.target.value); setBeatLimit(INITIAL_LANDING_BEATS); }} placeholder={t("searchPlaceholder")} className="w-full rounded-2xl border border-white/20 bg-white/5 px-5 py-4 text-base outline-none focus:border-[#d8fa6d]" /></label>
          <div className="flex flex-wrap gap-2">{genres.map((item) => <button type="button" key={item} aria-pressed={genre === item} onClick={() => { setGenre(item); setBeatLimit(INITIAL_LANDING_BEATS); }} className={`rounded-full border px-4 py-2 text-sm ${genre === item ? "border-[#d8fa6d] bg-[#d8fa6d] text-black" : "border-white/20 text-white/70"}`}>{item === "Todos" ? t("allSounds") : item}</button>)}</div></>}
          <p className="text-sm leading-6 text-white/65">{t("simpleBuyingSteps")}</p>
          <button type="button" aria-expanded={advancedDiscovery} aria-controls="advanced-discovery" onClick={() => { if (advancedDiscovery) { setDiscoveryFilters({ semantic: false, license: "all", price: "all", files: "all", verifiedOnly: false, sort: "relevance" }); setDiscoveryTab("forYou"); setBeatLimit(INITIAL_LANDING_BEATS); } setAdvancedDiscovery((value) => !value); }} className="text-sm font-semibold text-[#d8fa6d] underline underline-offset-4">{t(advancedDiscovery ? "simpleDiscovery" : "advancedDiscovery")}</button>
        </div>}
        {!unavailable.beats && advancedDiscovery && <div id="advanced-discovery"><DiscoveryHub
          beats={beats}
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
          savedSearches={savedSearches}
          onSaveSearch={saveDiscoverySearch}
          onUseSavedSearch={useSavedSearch}
          onDeleteSavedSearch={(id) => persistSavedSearches(savedSearches.filter((item) => item.id !== id))}
        /></div>}
        {visibleBeats.length > 0 ? (
          <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {visibleBeats.map((beat) => (
              <BeatCard
                key={beat.id}
                beat={{
                  ...beat,
                  likeCount: likeCounts[beat.id] ?? beat.likeCount,
                }}
                active={activeBeat === beat.id}
                liked={favorites.includes(beat.id)}
                onPlay={() => togglePlay(beat)}
                onLike={() => void toggleLike(beat)}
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
              {unavailable.beats ? t("catalogLoadError") : t("noFilteredTitle")}
            </p>
            <p className="mt-2 text-sm text-white/65">
              {!unavailable.beats && t("noFilteredHint")}
            </p>
          </div>
        )}
        {beatLimit === INITIAL_LANDING_BEATS && visibleBeats.length < filteredBeats.length && (
          <button type="button" onClick={() => setBeatLimit(INITIAL_LANDING_BEATS + MORE_LANDING_BEATS)}
            className="mx-auto mt-6 block rounded-full border border-white/20 px-6 py-3 text-sm font-semibold hover:border-white/50">
            {t("moreBeats")}
          </button>
        )}
        {beatLimit > INITIAL_LANDING_BEATS && (
          <Link href="/beats" className="mx-auto mt-6 block w-fit rounded-full bg-[#d8fa6d] px-6 py-3 text-sm font-bold text-[#0b0d0b] transition hover:bg-white">
            {t("viewAllBeats")}
          </Link>
        )}
      </section>

      <section id="kits-services" className="border-y border-white/10 bg-[#111510]">
        <div className="mx-auto max-w-7xl px-6 py-24 lg:px-10 lg:py-32">
          <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
            <div>
              <p className="mb-5 text-xs font-bold uppercase tracking-[0.25em] text-[#9eece0]">
                {t("moreForCreating")}
              </p>
              <h2 className="[overflow-wrap:anywhere] max-w-2xl text-4xl font-black leading-none tracking-[-0.06em] text-white sm:text-6xl">
                {t("readySounds")}
                <br />
                <span className="text-white/65">{t("advancingServices")}</span>
              </h2>
            </div>
            <p className="max-w-md text-sm leading-6 text-white/65">
              {t("kitsDescription")}
            </p>
          </div>

          <div className="mt-14 grid grid-cols-1 gap-12 lg:grid-cols-[1.25fr_0.75fr]">
            <div>
              <div className="mb-5 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#d8fa6d] text-[#0b0d0b]"><Package size={19} /></span>
                  <div>
                    <h3 className="font-bold text-white">{t("soundKits")}</h3>
                    <p className="text-xs text-white/65">{t("soundKitsHint")}</p>
                  </div>
                </div>
                {!unavailable.kits && <span className="text-xs text-white/65">{kitCount.toLocaleString(language)} {t("publishedCount")}</span>}
              </div>
              {kits.length > 0 ? (
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {kits.map((kit) => (
                    <article key={kit.id} className="group overflow-hidden rounded-[1.5rem] border border-white/10 bg-white/[0.045] transition hover:-translate-y-1 hover:border-white/25">
                      <div className="relative aspect-[1.7] overflow-hidden bg-gradient-to-br from-[#d8fa6d] via-[#718c35] to-[#1b2924]">
                        {kit.cover?.imageUrl && <Image src={kit.cover.imageUrl} alt="" fill unoptimized className="object-cover opacity-70" />}
                        <div className="absolute inset-0 flex items-end justify-between p-4">
                          <span className="rounded-full bg-black/35 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-white backdrop-blur">{kit.type.replaceAll("_", " ")}</span>
                          <span className="rounded-full bg-[#d8fa6d] px-3 py-1 text-xs font-black text-[#0b0d0b]">{formatPrice(kit.priceCents, language)}</span>
                        </div>
                      </div>
                      <div className="p-4">
                        <h4 className="truncate font-bold text-white"><Link href={`/kit/${kit.slug}`} className="hover:text-[#d8fa6d]">{kit.title}</Link></h4>
                        <p className="mt-1 text-xs text-white/65">{t("byProducer")} {kit.producer.displayName}</p>
                        <div className="mt-4 flex flex-wrap gap-4">{isReadyProd ? <Link href={`/kit/${kit.slug}`} className="inline-flex items-center text-xs font-bold text-[#d8fa6d]">{t("buy")} <ArrowRight className="ml-2" size={14} /></Link> : <LaunchDisabledAction label={t("buy")} className="inline-flex items-center text-xs font-bold text-[#d8fa6d]" noteClassName="mt-2 text-[10px] leading-4 text-white/50" />}<Link href={`/${kit.producer.username}`} className="inline-flex items-center text-xs font-bold text-white/60">{t("viewStore")} <ArrowRight className="ml-2" size={14} /></Link></div>
                      </div>
                    </article>
                  ))}
                </div>
              ) : (
                <div className="rounded-[1.5rem] border border-dashed border-white/15 bg-white/[0.025] p-8 text-center">
                  <Package className="mx-auto text-[#d8fa6d]" size={26} />
                  <p className="mt-4 font-semibold text-white">{unavailable.kits ? t("catalogLoadError") : t("kitsComing")}</p>
                  <p className="mt-2 text-sm text-white/65">{!unavailable.kits && t("kitsComingHint")}</p>
                </div>
              )}
            </div>

            <div>
              <div className="mb-5 flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#ff846c] text-[#0b0d0b]"><BriefcaseBusiness size={19} /></span>
                <div>
                  <h3 className="font-bold text-white">{t("services")}</h3>
                  <p className="text-xs text-white/65">{t("servicesHint")}</p>
                </div>
              </div>
              <div className="space-y-3">
                {services.length > 0 ? services.map((service) => (
                  <article key={service.id} className="rounded-2xl border border-white/10 bg-white/[0.045] p-4">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <h4 className="font-bold text-white"><Link href={`/service/${service.slug}`} className="hover:text-[#ffb2a3]">{service.title}</Link></h4>
                        <p className="mt-1 text-xs text-white/65">{service.producer.displayName} · {service.deliveryDays} {t("days")}</p>
                      </div>
                      <span className="shrink-0 text-sm font-bold text-[#ff846c]">{formatPrice(service.priceCents, language)}</span>
                    </div>
                    <p className="mt-3 line-clamp-2 text-sm leading-6 text-white/65">{service.description}</p>
                    <div className="mt-4 flex flex-wrap gap-4">{isReadyProd ? <Link href={`/service/${service.slug}`} className="inline-flex text-xs font-bold text-[#ffb2a3]">{t("requestService")} <ArrowRight className="ml-2" size={14} /></Link> : <LaunchDisabledAction label={t("requestService")} className="inline-flex text-xs font-bold text-[#ffb2a3]" noteClassName="mt-2 text-[10px] leading-4 text-white/50" />}<Link href={`/${service.producer.username}#kits-services`} className="inline-flex text-xs font-bold text-white/60">{t("viewStore")} <ArrowRight className="ml-2" size={14} /></Link></div>
                  </article>
                )) : (
                  <div className="rounded-2xl border border-dashed border-white/15 p-6 text-center text-sm text-white/65">{unavailable.services ? t("catalogLoadError") : t("servicesComing")}</div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      <LaunchWaitlistSection />

      <section
        id="producers"
        className="relative border-y border-white/10 bg-[#f4f3ec] text-[#0b0d0b]"

      >
        <div className="mx-auto grid grid-cols-1 max-w-7xl gap-14 px-6 py-24 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:px-10 lg:py-32">
          <div>
            <p className="mb-5 text-xs font-bold uppercase tracking-[0.25em] text-[#4b5a20]">
              {t("producerSectionKicker")}
            </p>
            <h2 className="[overflow-wrap:anywhere] max-w-xl text-5xl font-black leading-[0.94] tracking-[-0.065em] sm:text-7xl">
              {t("producerSectionTitle")}
            </h2>
            <p className="mt-7 max-w-md text-lg leading-8 text-black/70">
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
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div className="rounded-[1.75rem] bg-[#d8fa6d] p-6 sm:translate-y-8">
                <Upload size={24} />
                <p className="mt-16 text-2xl font-black leading-tight tracking-[-0.05em]">
                  {t("uploadPublish")}
                  <br />
                  <span className="text-black/65">{t("atYourPace")}</span>
                </p>
                <p className="mt-4 text-sm leading-6 text-black/70">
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
                <p className="mt-4 text-sm leading-6 text-white/65">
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
                  <span className="text-black/65">{t("onePlace")}</span>
                </p>
                <div className="mt-6 flex items-end gap-2">
                  <span className="h-8 w-6 rounded-t bg-black/15" />
                  <span className="h-14 w-6 rounded-t bg-black/25" />
                  <span className="h-11 w-6 rounded-t bg-black/20" />
                  <span className="h-20 w-6 rounded-t bg-black/45" />
                  <span className="h-16 w-6 rounded-t bg-black/30" />
                  <span className="h-24 w-6 rounded-t bg-black/55" />
                  <span className="ml-3 text-sm font-bold">
                    {new Intl.NumberFormat(language, { style: "percent", maximumFractionDigits: 1, signDisplay: "always" }).format(0.248)} {t("thisMonth")}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-24 lg:px-10 lg:py-32">
        <div className="grid grid-cols-1 gap-16 lg:grid-cols-[0.8fr_1.2fr] lg:items-end">
          <div>
            <p className="mb-5 text-xs font-bold uppercase tracking-[0.25em] text-[#ff846c]">
              {t("madeToMove")}
            </p>
            <h2 className="[overflow-wrap:anywhere] max-w-md text-4xl font-black leading-none tracking-[-0.06em] text-white sm:text-6xl">
              {t("flowTitle")}
            </h2>
          </div>
          <p className="max-w-lg text-lg leading-8 text-white/65">
            {t("flowDescription")}
          </p>
        </div>
        <div className="mt-16 grid grid-cols-1 gap-px overflow-hidden rounded-[1.75rem] border border-white/10 bg-white/10 md:grid-cols-3">
          <div className="bg-[#131713] p-7">
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#d8fa6d] text-[#0b0d0b]">
              <Zap size={20} />
            </span>
            <h3 className="mt-10 text-xl font-bold text-white">
              {t("listenWithoutFriction")}
            </h3>
            <p className="mt-3 text-sm leading-6 text-white/65">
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
            <p className="mt-3 text-sm leading-6 text-white/65">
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
            <p className="mt-3 text-sm leading-6 text-white/65">
              {t("goFurtherHint")}
            </p>
          </div>
        </div>
      </section>

      <section className="border-y border-white/10 bg-[#111510]">
        <div className="mx-auto max-w-7xl px-6 py-20 lg:px-10">
          <div className="max-w-3xl">
            <p className="mb-4 text-xs font-bold uppercase tracking-[0.25em] text-[#9eece0]">{t("transactionGuideKicker")}</p>
            <h2 className="text-4xl font-black leading-tight tracking-[-0.06em] text-white sm:text-5xl">{t("transactionGuideTitle")}</h2>
          </div>
          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {[
              { title: t("transactionLicenseTitle"), body: t("transactionLicenseBody"), number: "01" },
              { title: t("transactionPaymentTitle"), body: t("transactionPaymentBody"), number: "02" },
              { title: t("transactionDeliveryTitle"), body: t("transactionDeliveryBody"), number: "03" },
            ].map((step) => (
              <article key={step.number} className="rounded-2xl border border-white/10 bg-white/[0.035] p-6">
                <span className="text-xs font-black tracking-[0.2em] text-[#d8fa6d]">{step.number}</span>
                <h3 className="mt-5 text-xl font-bold text-white">{step.title}</h3>
                <p className="mt-3 text-sm leading-6 text-white/65">{step.body}</p>
              </article>
            ))}
          </div>
          <div className="mt-5 flex flex-col gap-3 rounded-2xl border border-[#9eece0]/20 bg-[#9eece0]/[0.06] p-6 sm:flex-row sm:items-start">
            <CircleDollarSign className="mt-0.5 shrink-0 text-[#9eece0]" size={20} />
            <div>
              <h3 className="font-bold text-white">{t("sellerEarningsTitle")}</h3>
              <p className="mt-2 max-w-4xl text-sm leading-6 text-white/65">{t("sellerEarningsBody")}</p>
            </div>
          </div>
        </div>
      </section>

      {recommendations.length > 0 && <section
        id="testimonials"
        className="testimonials-section border-y border-black/10 bg-[#f4f3ec] text-[#0b0d0b]"

      >
        <div className="mx-auto max-w-7xl px-6 py-24 lg:px-10 lg:py-32">
          <div className="testimonials-heading grid grid-cols-1 gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
            <div>
              <div className="mb-6 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.25em] text-[#4b5a20]">
                <span className="h-px w-10 bg-[#4b5a20]/50" />
                <span>{t("testimonialsKicker")}</span>
              </div>
              <h2 className="[overflow-wrap:anywhere] max-w-3xl text-5xl font-black leading-[0.92] tracking-[-0.07em] sm:text-7xl">
                {t("testimonialsTitle")}
              </h2>
            </div>
            <p className="max-w-xl text-lg leading-8 text-black/70 lg:justify-self-end">
              {t("testimonialsDescription")}
            </p>
          </div>

          <div className="mt-12 hidden grid-cols-1 gap-4 lg:grid lg:grid-cols-4">
            {recommendations.map((recommendation) => (
              <TestimonialCard key={recommendation.id} recommendation={recommendation} />
            ))}
          </div>
          <div className="mt-12 flex items-center gap-3 lg:hidden">
            <button
              type="button"
              aria-label={t("previousTestimonial")}
              onClick={() => setActiveTestimonialIndex((index) => (index - 1 + recommendations.length) % recommendations.length)}
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-black/15 bg-white text-black transition hover:bg-black hover:text-white"
            >
              <ChevronLeft size={20} />
            </button>
            <div className="min-w-0 flex-1">
              <TestimonialCard recommendation={recommendations[activeTestimonialIndex % recommendations.length]} />
            </div>
            <button
              type="button"
              aria-label={t("nextTestimonial")}
              onClick={() => setActiveTestimonialIndex((index) => (index + 1) % recommendations.length)}
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-black/15 bg-white text-black transition hover:bg-black hover:text-white"
            >
              <ChevronRight size={20} />
            </button>
          </div>

        </div>
      </section>}

      <section id="pricing" className="border-y border-white/10 bg-[#111510]">
        <div className="mx-auto max-w-7xl px-6 py-24 lg:px-10 lg:py-32">
          <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
            <div>
              <p className="mb-5 text-xs font-bold uppercase tracking-[0.25em] text-[#9eece0]">
                {t("pricingKicker")}
              </p>
              <h2 className="[overflow-wrap:anywhere] text-4xl font-black leading-none tracking-[-0.06em] text-white sm:text-6xl">
                {t("pricingTitle")}
              </h2>
            </div>
            <p className="max-w-sm text-sm leading-6 text-white/65">
              {t("pricingHint")}
            </p>
          </div>
          <div className="mt-14 grid grid-cols-1 gap-5 lg:grid-cols-3">
            <div className="rounded-[1.75rem] border border-white/10 bg-white/[0.04] p-7 sm:p-9">
              <div className="flex items-center justify-between">
                <h3 className="text-xl font-bold text-white">{t("starter")}</h3>
                <span className="rounded-full border border-white/15 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-white/65">
                  {t("trial")}
                </span>
              </div>
              <div className="mt-8 flex items-baseline gap-2">
                <span className="text-5xl font-black tracking-[-0.07em] text-white">
                  {formatPrice(0, language)}
                </span>
                <span className="text-sm text-white/65">{t("freeTrial")}</span>
              </div>
              <p className="mt-4 max-w-sm text-sm leading-6 text-white/65">
                {t("trialSummary")}
              </p>
              <ul className="mt-8 space-y-3 text-sm text-white/70">
                <li>
                  <Check className="mr-2 inline text-[#d8fa6d]" size={16} />{" "}
                  {t("trialBeatLimit")}
                </li>
                <li>
                  <Check className="mr-2 inline text-[#d8fa6d]" size={16} />{" "}
                  {t("publicProducerPage")}
                </li>
                <li>
                  <Check className="mr-2 inline text-[#d8fa6d]" size={16} />{" "}
                  {t("analyticsCatalog")}
                </li>
              </ul>
              <Link
                href="/register?type=producer"
                className="mt-9 inline-flex w-full items-center justify-center rounded-full border border-white/15 px-5 py-3.5 text-sm font-bold text-white transition hover:border-white/40 hover:bg-white/5"
              >
                {t("startFree")} <ArrowRight className="ml-3" size={16} />
              </Link>
            </div>
            <div className="relative z-10 overflow-hidden rounded-[1.75rem] bg-[#d8fa6d] p-7 text-[#0b0d0b] sm:p-9">
              <div className="absolute -right-16 -top-16 h-56 w-56 rounded-full border-[30px] border-black/10" />
              <div className="relative flex items-center justify-between">
                <h3 className="text-xl font-bold">{t("monthly")}</h3>
                <span className="rounded-full bg-black/10 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.18em]">
                  {t("unlimited")}
                </span>
              </div>
              <div className="relative mt-8 flex items-baseline gap-2">
                <span className="text-5xl font-black tracking-[-0.07em]">
                  {formatPrice(100, language)}
                </span>
                <span className="text-sm text-black/65">{t("perMonth")}</span>
              </div>
              <p className="relative mt-4 max-w-sm text-sm leading-6 text-black/70">
                {t("monthlySummary")}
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
                <h3 className="text-xl font-bold">{t("proPlanName")}</h3>
                <span className="rounded-full bg-[#9eece0] px-3 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-[#0b0d0b]">{t("yourWebsite")}</span>
              </div>
              <div className="relative mt-8 flex items-baseline gap-2">
                <span className="text-5xl font-black tracking-[-0.07em]">{formatPrice(100, language)}</span>
                <span className="text-sm text-white/65">{t("perMonth")}</span>
              </div>
              <p className="relative mt-4 max-w-sm text-sm leading-6 text-white/55">{t("proSummary")}</p>
              <ul className="relative mt-8 space-y-3 text-sm text-white/75">
                <li><Check className="mr-2 inline text-[#9eece0]" size={16} /> {t("proDomain")}</li>
                <li><Check className="mr-2 inline text-[#9eece0]" size={16} /> {t("proIdentity")}</li>
                <li><Check className="mr-2 inline text-[#9eece0]" size={16} /> {t("proCatalog")}</li>
              </ul>
              {isReadyProd ? (
                <Link href="/register?type=producer&plan=PRO" className="relative mt-9 inline-flex w-full items-center justify-center rounded-full bg-[#9eece0] px-5 py-3.5 text-sm font-bold text-[#0b0d0b] transition hover:bg-white">
                  {t("createProWeb")} <ArrowRight className="ml-3" size={16} />
                </Link>
              ) : (
                <LaunchDisabledAction
                  label={t("createProWeb")}
                  wrapperClassName="relative mt-9"
                  className="inline-flex w-full items-center justify-center rounded-full bg-[#9eece0] px-5 py-3.5 text-sm font-bold text-[#0b0d0b]"
                  noteClassName="mt-2 text-xs leading-5 text-white/55"
                />
              )}
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-24 lg:px-10">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-[0.7fr_1.3fr]">
          <div>
            <p className="mb-5 text-xs font-bold uppercase tracking-[0.25em] text-white/65">
              {t("faq")}
            </p>
            <h2 className="[overflow-wrap:anywhere] text-4xl font-black leading-none tracking-[-0.06em] text-white">
              {t("importantWithoutNoise")}
              <br />
              <span className="text-white/70">{t("withoutNoise")}</span>
            </h2>
          </div>
          <div className="divide-y divide-white/10">
            {[
              { q: t("faqAboutQ"), a: t("faqAboutA") },
              { q: t("faqProducerQ"), a: t("faqProducerA") },
              { q: t("faqDomainQ"), a: t("faqDomainA") },
              { q: t("faqLicenseTermsQ"), a: t("faqLicenseTermsA") },
              { q: t("faqDeliveryQ"), a: t("faqDeliveryA") },
              { q: t("faqPaymentMethodsQ"), a: t("faqPaymentMethodsA") },
              { q: t("faqProducerFeesQ"), a: t("faqProducerFeesA") },
              { q: t("faqMultipleProducersQ"), a: t("faqMultipleProducersA") },
              { q: t("faqSubscriptionRenewalQ"), a: t("faqSubscriptionRenewalA") },
            ].slice(0, showAllFaqs ? 9 : 4).map((item) => (
              <details key={item.q} className="group py-6">
                <summary className="flex cursor-pointer list-none items-center justify-between text-lg font-semibold text-white">
                  <span>{item.q}</span>
                  <ChevronDown
                    className="transition group-open:rotate-180"
                    size={19}
                  />
                </summary>
                <p className="mt-4 max-w-2xl text-sm leading-7 text-white/65">
                  {item.a}
                </p>
              </details>
            ))}
            <button
              type="button"
              aria-expanded={showAllFaqs}
              onClick={() => setShowAllFaqs((visible) => !visible)}
              className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#d8fa6d] transition hover:text-white"
            >
              {showAllFaqs ? t("hide") : t("faqShowMore")}
              {showAllFaqs ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
            </button>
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
          <div className="flex items-center gap-5 text-white/65">
            <a
              href="#explore"
              aria-label={t("listenMusic")}
              className="transition hover:text-white"
            >
              <Headphones size={17} />
            </a>
            <a
              href="https://www.linkedin.com/company/mundosonoro/"
              target="_blank"
              rel="noreferrer"
              aria-label={t("socialLinkedin")}
              className="transition hover:text-white"
            >
              <Linkedin size={17} aria-hidden="true" />
            </a>
            <a
              href="https://x.com/MundoSonoro_"
              target="_blank"
              rel="noreferrer"
              aria-label={t("socialX")}
              className="transition hover:text-white"
            >
              <svg viewBox="0 0 24 24" className="h-[17px] w-[17px] fill-current" aria-hidden="true">
                <path d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.64 7.584H.474l8.6-9.83L0 1.153h7.594l5.243 6.932zm-1.293 19.49h2.039L6.486 3.24H4.298z" />
              </svg>
            </a>
            <a
              href="https://www.instagram.com/mundosonoro._/"
              target="_blank"
              rel="noreferrer"
              aria-label={t("socialInstagram")}
              className="transition hover:text-white"
            >
              <Instagram size={17} aria-hidden="true" />
            </a>
            <a
              href="https://www.facebook.com/profile.php?id=61597108604872"
              target="_blank"
              rel="noreferrer"
              aria-label={t("socialFacebook")}
              className="transition hover:text-white"
            >
              <svg viewBox="0 0 24 24" className="h-[17px] w-[17px] fill-current" aria-hidden="true">
                <path d="M24 12.073C24 5.405 18.627 0 12 0S0 5.405 0 12.073C0 18.1 4.388 23.094 10.125 24v-8.437H7.078v-3.49h3.047V9.413c0-3.025 1.792-4.697 4.533-4.697 1.313 0 2.686.236 2.686.236v2.973h-1.513c-1.49 0-1.955.93-1.955 1.884v2.264h3.328l-.532 3.49h-2.796V24C19.612 23.094 24 18.1 24 12.073Z" />
              </svg>
            </a>
            <a
              href="https://www.tiktok.com/@mundosonorok"
              target="_blank"
              rel="noreferrer"
              aria-label={t("socialTikTok")}
              className="transition hover:text-white"
            >
              <svg viewBox="0 0 24 24" className="h-[17px] w-[17px] fill-current" aria-hidden="true">
                <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.76 4.17 1.12 1.09 2.67 1.61 4.19 1.71v4.02c-1.42-.05-2.86-.35-4.14-.96-.56-.26-1.07-.59-1.58-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.07-1.07-2.01-1.25-3.38-3.52-3.42-5.9-.03-.5-.04-1 .02-1.49.21-2.1 1.3-4.11 3.03-5.34 1.94-1.43 4.54-1.94 6.88-1.4.02 1.48-.04 2.96-.04 4.44-1.01-.33-2.19-.24-3.07.37-.64.41-1.13 1.05-1.38 1.77-.21.5-.15 1.05-.14 1.58.24 1.64 1.81 3.01 3.48 2.86 1.11-.01 2.18-.66 2.77-1.6.19-.33.4-.67.41-1.06.1-1.78.06-3.57.07-5.35.01-4.02-.01-8.03.02-12.05Z" />
              </svg>
            </a>
            <a
              href="https://www.youtube.com/@mundosonorok"
              target="_blank"
              rel="noreferrer"
              aria-label={t("socialYouTube")}
              className="transition hover:text-white"
            >
              <svg viewBox="0 0 24 24" className="h-[17px] w-[17px] fill-current" aria-hidden="true">
                <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.5 12 3.5 12 3.5s-7.505 0-9.377.55A3.016 3.016 0 0 0 .501 6.186C0 8.07 0 12 0 12s0 3.93.501 5.814a3.016 3.016 0 0 0 2.122 2.136C4.495 20.5 12 20.5 12 20.5s7.505 0 9.376-.55a3.016 3.016 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814ZM9.6 15.5v-7l6.3 3.5-6.3 3.5Z" />
              </svg>
            </a>
            <span className="ml-3 text-[11px]">© {new Date().getFullYear()} Mundo Sonoro</span>
          </div>
        </div>
        <div className="mx-auto flex max-w-7xl flex-wrap gap-x-5 gap-y-2 px-6 pb-8 text-xs text-white/65 lg:px-10">
          <Link href="/legal/terms" className="transition hover:text-white">{t("legalTermsTitle")}</Link>
          <Link href="/legal/privacy" className="transition hover:text-white">{t("legalPrivacyTitle")}</Link>
          <Link href="/legal/cookies" className="transition hover:text-white">{t("legalCookiesTitle")}</Link>
          <Link href="/legal/refunds" className="transition hover:text-white">{t("legalRefundsTitle")}</Link>
          <Link href="/legal/content" className="transition hover:text-white">{t("legalContentTitle")}</Link>
          <a href={`mailto:${process.env.NEXT_PUBLIC_LEGAL_EMAIL?.trim() || "estudioaws9@gmail.com"}?subject=${encodeURIComponent(t("legalWithdrawalAction"))}`} className="font-semibold text-[#d8fa6d] transition hover:text-white">{t("legalWithdrawalAction")}</a>
          <a href={`mailto:${supportEmail}?subject=${encodeURIComponent(t("supportContact"))}`} className="inline-flex items-center gap-1.5 font-semibold text-[#9eece0] transition hover:text-white"><Mail size={14} aria-hidden="true" />{t("supportContact")}</a>
        </div>
        <p className="mx-auto max-w-7xl px-6 pb-8 text-xs leading-5 text-white/50 lg:px-10">{t("supportContactHint")} <a className="underline underline-offset-4 hover:text-white" href={`mailto:${supportEmail}?subject=${encodeURIComponent(t("supportContact"))}`}>{supportEmail}</a></p>
      </footer>

      {drawer && (
        <dialog
          ref={dialogRef}
          aria-labelledby="landing-panel-title"
          className="fixed inset-0 m-0 h-dvh max-h-none w-screen max-w-none bg-transparent p-0 text-white backdrop:bg-black/60 backdrop:backdrop-blur-sm"
          onCancel={() => setDrawer(null)}
          onClick={(event) => { if (event.target === event.currentTarget) setDrawer(null); }}
        >
          <aside
            className="ml-auto h-full w-full max-w-md overflow-y-auto border-l border-white/10 bg-[#111510] p-6 shadow-2xl"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#d8fa6d]">
                  {t("drawerSelection")}
                </p>
                <h3 id="landing-panel-title" className="mt-2 text-2xl font-black text-white">
                  {drawer === "cart" ? t("cart") : drawer === "playlists" ? t("playlists") : t("favorites")}
                </h3>
              </div>
              <button
                type="button"
                aria-label={t("closePanel")}
                onClick={() => setDrawer(null)}
                className="rounded-full p-2 text-white/65 transition hover:bg-white/10 hover:text-white"
              >
                <X size={20} />
              </button>
            </div>
            {drawer === "cart" ? (
              <>
                {cart.length === 0 ? (
                  <div className="mt-12 rounded-2xl border border-dashed border-white/15 p-6 text-center">
                    <ShoppingCart className="mx-auto text-white/65" size={28} />
                    <p className="mt-4 font-semibold text-white">
                      {t("emptyCart")}
                    </p>
                    <p className="mt-2 text-sm leading-6 text-white/65">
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
                            <p className="mt-1 text-sm text-white/65">
                              {beat.producer.displayName} · {license.name}
                            </p>
                          </div>
                          <p className="shrink-0 font-semibold text-[#d8fa6d]">
                            {formatPrice(license.priceCents, language)}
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
                            className="text-xs font-semibold text-white/65 hover:text-[#ff846c]"
                          >
                            {t("remove")}
                          </button>
                          <a
                            href={`/${beat.producer.username}#beat-${beat.id}`}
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
                      <span className="text-white/65">
                        {t("selectedTotal")}
                      </span>
                      <span className="text-xl font-bold text-white">
                        {formatPrice(cartTotal, language)}
                      </span>
                    </div>
                    <p className="mt-3 text-xs leading-5 text-white/65">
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
                    <p className="mt-1 text-xs text-white/65">{t("choosePlaylistHint")}</p>
                  </div>
                )}
                <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-4">
                  <p className="text-sm font-semibold text-white">{t("newPlaylist")}</p>
                  <input value={playlistName} onChange={(event) => setPlaylistName(event.target.value)} placeholder={t("playlistName")} className="mt-3 w-full rounded-xl border border-white/10 bg-black/20 px-3 py-2.5 text-sm text-white outline-none placeholder:text-white/65 focus:border-[#d8fa6d]/60" />
                  <input value={playlistDescription} onChange={(event) => setPlaylistDescription(event.target.value)} placeholder={t("optionalDescription")} className="mt-2 w-full rounded-xl border border-white/10 bg-black/20 px-3 py-2.5 text-sm text-white outline-none placeholder:text-white/65 focus:border-[#d8fa6d]/60" />
                  <button type="button" disabled={!playlistName.trim() || playlistSaving} onClick={() => void createNewPlaylist()} className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl bg-[#d8fa6d] px-4 py-3 text-xs font-black text-[#0b0d0b] transition hover:bg-white disabled:cursor-not-allowed disabled:opacity-40">
                    <ListPlus size={15} /> {playlistSaving ? t("saving") : t("createPlaylist")}
                  </button>
                </div>
                {playlistNotice && <p className="rounded-xl border border-[#9eece0]/25 bg-[#9eece0]/10 px-4 py-3 text-xs leading-5 text-[#9eece0]">{t(playlistNotice)}</p>}
                {playlists.length === 0 ? (
                  <div className="rounded-2xl border border-dashed border-white/15 p-6 text-center">
                    <ListMusic className="mx-auto text-white/65" size={28} />
                    <p className="mt-4 font-semibold text-white">{t("emptyPlaylists")}</p>
                    <p className="mt-2 text-sm leading-6 text-white/65">{t("saveBeatsHint")}</p>
                  </div>
                ) : (
                  <>
                    <div className="space-y-2">
                      {playlists.map((playlist) => (
                        <button key={playlist.id} type="button" onClick={() => setActivePlaylistId(playlist.id)} className={`flex w-full items-center justify-between rounded-xl border px-4 py-3 text-left transition ${activePlaylist?.id === playlist.id ? "border-[#d8fa6d]/50 bg-[#d8fa6d]/10" : "border-white/10 bg-white/[0.03] hover:border-white/25"}`}>
                          <span className="min-w-0 truncate text-sm font-semibold text-white">{playlist.name}</span>
                          <span className="ml-3 shrink-0 text-xs text-white/65">{playlist.items.length} {t("beats")}</span>
                        </button>
                      ))}
                    </div>
                    {activePlaylist && (
                      <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-4">
                        <div className="flex items-start justify-between gap-3">
                          <div><p className="font-semibold text-white">{activePlaylist.name}</p><p className="mt-1 text-xs text-white/65">{activePlaylist.description}</p></div>
                          <button type="button" onClick={() => void sharePlaylist(activePlaylist)} className="shrink-0 rounded-full bg-white/[0.08] px-3 py-2 text-xs font-bold text-white hover:bg-[#d8fa6d] hover:text-[#0b0d0b]">{t("sharePlaylist")}</button>
                        </div>
                        {playlistPickerBeat && <button type="button" onClick={() => void addBeatToExistingPlaylist(activePlaylist)} className="mt-4 w-full rounded-xl bg-[#d8fa6d] px-4 py-3 text-xs font-black text-[#0b0d0b]">{t("addToThisPlaylist")}</button>}
                        <div className="mt-4 space-y-2">
                          {activePlaylist.items.length === 0 ? <p className="rounded-xl border border-dashed border-white/10 p-4 text-center text-xs text-white/65">{t("emptyPlaylist")}</p> : activePlaylist.items.map((item, index) => (
                            <div key={item.id} className="flex items-center gap-2 rounded-xl border border-white/10 bg-black/10 p-3">
                              <button type="button" disabled={!item.beat.audio?.audioUrl} aria-label={`${activeBeat === item.beat.id ? t("pause") : t("play")} ${item.beat.title}`} onClick={() => item.beat.audio && togglePlay(item.beat as PublicCatalogBeat)} className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#d8fa6d] text-[#0b0d0b]"><Play size={13} fill="currentColor" /></button>
                              <div className="min-w-0 flex-1"><p className="truncate text-sm font-semibold text-white">{item.beat.title}</p><p className="truncate text-xs text-white/65">{item.beat.producer?.displayName ?? "Mundo Sonoro"}</p></div>
                              <button type="button" aria-label={t("moveUp")} onClick={() => void movePlaylistItem(activePlaylist, index, -1)} className="text-white/65 hover:text-white"><ChevronUp size={15} /></button>
                              <button type="button" aria-label={t("moveDown")} onClick={() => void movePlaylistItem(activePlaylist, index, 1)} className="text-white/65 hover:text-white"><ChevronDown size={15} /></button>
                              <button type="button" aria-label={`${t("removeBeat")} ${item.beat.title}`} onClick={() => void removeBeatFromCurrentPlaylist(activePlaylist, item.beat.id)} className="text-white/65 hover:text-[#ff846c]"><X size={15} /></button>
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
                {favoriteBeats.length === 0 ? (
                  <div className="mt-12 rounded-2xl border border-dashed border-white/15 p-6 text-center">
                    <Heart className="mx-auto text-white/65" size={28} />
                    <p className="mt-4 font-semibold text-white">
                      {t("emptyFavorites")}
                    </p>
                    <p className="mt-2 text-sm leading-6 text-white/65">
                      {t("favoritesHint")}
                    </p>
                  </div>
                ) : (
                  <div className="mt-8 space-y-3">
                    {favoriteBeats
                      .map((beat) => (
                        <div
                          key={beat.id}
                          className="flex items-center justify-between gap-4 rounded-2xl border border-white/10 bg-white/[0.04] p-4"
                        >
                          <div className="min-w-0">
                            <p className="truncate font-semibold text-white">
                              {beat.title}
                            </p>
                            <p className="mt-1 text-sm text-white/65">
                              {beat.producer.displayName}
                            </p>
                          </div>
                          <a
                            href={`/${beat.producer.username}`}
                            className="shrink-0 rounded-full bg-white/[0.08] px-3 py-2 text-xs font-bold text-white transition hover:bg-[#d8fa6d] hover:text-[#0b0d0b]"
                          >
                            {t("viewStore")}
                          </a>
                          <button
                            type="button"
                            aria-label={`${t("removeFavorite")} ${beat.title}`}
                            title={`${t("removeFavorite")} ${beat.title}`}
                            onClick={() => {
                              if (window.confirm(`${t("confirmRemoveFavorite")}\n\n${beat.title}`)) {
                                void toggleLike(beat);
                              }
                            }}
                            className="shrink-0 rounded-full p-2 text-[#ff846c] transition hover:bg-[#ff846c]/10"
                          >
                            <Heart size={18} fill="currentColor" />
                          </button>
                        </div>
                      ))}
                  </div>
                )}
              </>
            )}
          </aside>
        </dialog>
      )}
    </main>
  );
}
