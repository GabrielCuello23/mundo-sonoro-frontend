"use client";
import { apiErrorMessage } from "@/lib/api-error";

import { useEffect, useRef, useState, type CSSProperties, type FormEvent } from "react";
import Link from "next/link";
import Image from "next/image";
import { createPortal } from "react-dom";
import {
  LanguageSwitcher,
  mercadoPagoLocale,
  useLanguage,
} from "@/components/i18n/language-provider";
import { LaunchDisabledAction } from "@/components/launch/launch-disabled-action";
import { isReadyProd } from "@/lib/platform-readiness";
import { CardPayment, initMercadoPago } from "@mercadopago/sdk-react";
import { toast } from "sonner";
import {
  ArrowLeft,
  BriefcaseBusiness,
  CheckCircle2,
  CircleX,
  Clock3,
  Crown,
  Disc3,
  Download,
  ExternalLink,
  Heart,
  LockKeyhole,
  Loader2,
  Mail,
  MessageCircle,
  Music2,
  Play,
  Package,
  Share2,
  ShoppingBag,
  ShoppingCart,
  Search,
  SlidersHorizontal,
  RotateCcw,
  UserPlus,
  X,
} from "lucide-react";
import {
  fetchLikedBeatIds,
  requestFreeDownload,
  toggleBeatLike,
  trackBeatEvent,
} from "@/lib/public-engagement";
import { LandingBlocks, STOREFRONT_ACCENT, type LandingDocument } from "@/components/storefront/landing-blocks";
import { colorContrast, sectionColors, validColor } from "@/components/storefront/color-utils";
import { BeatComments } from "@/components/storefront/beat-comments";
import {
  readLikedBeatIds,
  writeLikedBeatIds,
} from "@/lib/viewer-engagement";

import { publicApiUrl, usePagedCatalog, type CatalogFacets, type CatalogPagination } from "@/hooks/use-paged-catalog";

export type PublicLicense = {
  id: string;
  type: "BASIC" | "PREMIUM" | "UNLIMITED" | "EXCLUSIVE" | "CUSTOM";
  name: string;
  priceCents: number;
  deliveryFormat: string;
  maxStreams: number | null;
  maxDownloads: number | null;
  maxVideos: number | null;
  commercialUse: boolean;
  exclusive: boolean;
  terms?: string | null;
  requiresCredit?: boolean;
  enabled: boolean;
  sortOrder: number;
};

export type PublicBeat = {
  id: string;
  title: string;
  description: string | null;
  tags: string[];
  genre: string | null;
  mood: string | null;
  bpm: number | null;
  musicalKey: string | null;
  status: "PUBLISHED";
  scheduledAt: string | null;
  createdAt: string;
  updatedAt: string;
  freeDownloadEnabled: boolean;
  freeDownloadMode: "PERSONAL" | "COMMERCIAL";
  freeDownloadLicense: PublicLicense | null;
  likeCount: number;
  audio: {
    id: string;
    originalName: string;
    extension: string;
    sizeBytes: number;
    audioUrl: string;
  };
  cover: { id: string; originalName: string; imageUrl: string } | null;
  licenses: PublicLicense[];
};

export type PublicBundle = {
  id: string;
  name: string;
  description: string | null;
  licenseType: PublicLicense["type"];
  priceCents: number;
  items: Array<{ beatId: string; title: string }>;
};

export type PublicDigitalProduct = {
  id: string;
  slug?: string;
  title: string;
  description: string | null;
  type: string;
  priceCents: number;
  soundCount?: number;
  visibility?: "PUBLIC" | "PRIVATE" | "UNLISTED";
  licenseName: string;
  licenses: Array<{ id: string; kind: "ROYALTY_FREE" | "FUTURE_PARTICIPATION"; name: string; priceCents: number; deliveryFormat: string; terms: string | null; royaltyFree: boolean; futureParticipation: boolean; profitShareBps: number; publishingShareBps: number; commercialUse: boolean; requiresCredit: boolean; enabled: boolean }>;
  previews?: Array<{ id: string; label: string | null; audioUrl: string | null }>;
  cover: { imageUrl: string | null } | null;
  preview: { audioUrl: string | null } | null;
};

export type PublicServiceOffering = {
  id: string;
  slug?: string;
  title: string;
  category: string;
  description: string;
  priceCents: number;
  deliveryDays: number;
  revisionsIncluded: number;
  includes: string[];
};

export type PublicMemberships = {
  plans: Array<{
    id: string;
    name: string;
    description: string | null;
    priceCents: number;
    currency: string;
    monthlyDownloads: number;
    benefits: string[];
  }>;
  contents: Array<{
    id: string;
    title: string;
    description: string | null;
    type: "AUDIO" | "VIDEO" | "DOWNLOAD" | "POST";
    publishedAt: string;
    requiredPlan: { id: string; name: string } | null;
  }>;
};

type StoreCartItem = {
  beatId: string;
  licenseId: string;
  title: string;
  licenseName: string;
  priceCents: number;
  deliveryFormat: string;
  maxStreams: number | null;
  maxDownloads: number | null;
  maxVideos: number | null;
  commercialUse: boolean;
  exclusive: boolean;
  requiresCredit: boolean;
  terms: string | null;
};

type PublicExtras = { products: PublicDigitalProduct[]; services: PublicServiceOffering[]; pagination?: { page: number; pageSize: number; productsHasMore: boolean; servicesHasMore: boolean } };

export type PublicProducerStore = {
  producer: {
    id: string;
    email: string | null;
    username: string;
    displayName: string;
    storeName?: string | null;
    bio?: string | null;
    avatarUrl?: string | null;
    socialLinks?: Record<string, string> | null;
    paypalEmail?: string | null;
    paymentMethods: { mercadopago: boolean; paypal: boolean };
    followersCount: number;
    followingCount: number;
  };
  landing: {
    enabled: boolean;
    heroTitle: string | null;
    heroSubtitle: string | null;
    logoUrl: string | null;
    coverUrl: string | null;
    primaryColor: string;
    secondaryColor: string;
    seoTitle: string | null;
    seoDescription: string | null;
    document?: LandingDocument | null;
  } | null;
  beats: PublicBeat[];
  pagination?: CatalogPagination;
  facets?: CatalogFacets;
  bundles: PublicBundle[];
  extras?: PublicExtras;
  memberships?: PublicMemberships;
  playlists?: Array<{ name: string; description: string | null; slug: string; itemCount: number }>;
};

function formatPrice(cents: number, language: string): string {
  const activeLanguage = language;
  return new Intl.NumberFormat(activeLanguage === "es" ? "es-AR" : activeLanguage, {
    style: "currency",
    currency: "ARS",
    minimumFractionDigits: 2, maximumFractionDigits: 2,
  }).format(cents / 100);
}

function formatMembershipPrice(cents: number, currency: string, language: string): string {
  return new Intl.NumberFormat(language, {
    style: "currency",
    currency,
    minimumFractionDigits: 2, maximumFractionDigits: 2,
  }).format(cents / 100);
}

function formatLimit(value: number | null, unlimited: string, language: string): string {
  return value === null ? unlimited : value.toLocaleString(language);
}

type BeatSort = "newest" | "oldest" | "likes" | "priceAsc" | "priceDesc";

export function ProducerStorefront({ store, preview = false }: { store: PublicProducerStore; preview?: boolean }) {
  const [previewLanding, setPreviewLanding] = useState<PublicProducerStore["landing"]>(null);
  useEffect(() => {
    if (!preview || window.parent === window) return;
    let origin: string;
    try { origin = new URL(process.env.NEXT_PUBLIC_BACKOFFICE_URL ?? "http://localhost:5173").origin; } catch { return; }
    const receive = (event: MessageEvent) => {
      if (event.origin !== origin || event.source !== window.parent || event.data?.type !== "mundo-sonoro-landing-draft") return;
      const draft = event.data.landing;
      if (draft && typeof draft === "object" && draft.document?.version === 1 && Array.isArray(draft.document.blocks)) setPreviewLanding(draft);
    };
    window.addEventListener("message", receive);
    window.parent.postMessage({ type: "mundo-sonoro-preview-ready" }, origin);
    return () => window.removeEventListener("message", receive);
  }, [preview]);
  useEffect(() => {
    if (!preview || window.parent === window) return;
    const backofficeOrigin = (() => { try { return new URL(process.env.NEXT_PUBLIC_BACKOFFICE_URL ?? "http://localhost:5173").origin; } catch { return null; } })();
    if (!backofficeOrigin) return;
    const selectSection = (event: MouseEvent) => {
      const target = event.target instanceof Element ? event.target : null;
      const section = target?.closest<HTMLElement>("[data-landing-block-id]");
      if (!section) return;
      if (target?.closest("a, button")) event.preventDefault();
      event.stopPropagation();
      window.parent.postMessage({ type: "mundo-sonoro-preview-select", blockId: section.dataset.landingBlockId }, backofficeOrigin);
    };
    window.document.addEventListener("click", selectSection, true);
    return () => window.document.removeEventListener("click", selectSection, true);
  }, [preview]);
  const { language, t } = useLanguage();
  const [activeBeat, setActiveBeat] = useState<string | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [likedBeats, setLikedBeats] = useState<string[]>([]);
  const [engagementHydrated, setEngagementHydrated] = useState(false);
  const [likeCounts, setLikeCounts] = useState<Record<string, number>>({});
  const [searchTerm, setSearchTerm] = useState("");
  const [genreFilter, setGenreFilter] = useState("");
  const [moodFilter, setMoodFilter] = useState("");
  const [keyFilter, setKeyFilter] = useState("");
  const [minBpm, setMinBpm] = useState("");
  const [maxBpm, setMaxBpm] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [sort, setSort] = useState<BeatSort>("newest");
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [cartItems, setCartItems] = useState<StoreCartItem[]>([]);
  const [cartHydrated, setCartHydrated] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [extras, setExtras] = useState<PublicExtras>(store.extras ?? { products: [], services: [] });
  const [extrasLoading, setExtrasLoading] = useState(false);
  const [extrasError, setExtrasError] = useState(false);
  async function loadMoreExtras() {
    if (extrasLoading) return;
    setExtrasLoading(true); setExtrasError(false);
    try {
      const response = await fetch(`${publicApiUrl()}/public/producers/${encodeURIComponent(store.producer.username)}/extras?page=${(extras.pagination?.page ?? 1) + 1}&pageSize=30`);
      if (!response.ok) throw new Error("EXTRAS_LOAD_FAILED");
      const result = await response.json() as PublicExtras;
      setExtras((current) => ({ ...result,
        products: [...current.products, ...result.products.filter((item) => !current.products.some(({ id }) => id === item.id))],
        services: [...current.services, ...result.services.filter((item) => !current.services.some(({ id }) => id === item.id))],
      }));
    } catch { setExtrasError(true); }
    finally { setExtrasLoading(false); }
  }

  const [memberships] = useState<PublicMemberships>(store.memberships ?? { plans: [], contents: [] });
  const [selectedDigitalProduct, setSelectedDigitalProduct] = useState<PublicDigitalProduct | null>(null);
  const [selectedService, setSelectedService] = useState<PublicServiceOffering | null>(null);
  const landing = previewLanding ?? store.landing;
  const landingBlocks = landing?.document?.blocks ?? [];
  const hasCustomLanding = landingBlocks.length > 0;
  const catalogBlock = landingBlocks.find((block) => block.type === "catalog");
  const catalogLayout = "list";
  const storefrontHeroBlocks = landingBlocks.some((block) => block.type === "hero")
    ? landingBlocks.filter((block) => block.type === "hero")
    : [{ id: "storefront-default-hero", type: "hero" as const, settings: { align: "center" } }];
  const storefrontContentBlocks = landingBlocks.filter((block) => !["hero", "catalog", "licenseInfo", "contact"].includes(block.type));
  const storefrontLicenseBlocks = landingBlocks.filter((block) => block.type === "licenseInfo");
  const storefrontContactBlocks = landingBlocks.some((block) => block.type === "contact")
    ? landingBlocks.filter((block) => block.type === "contact")
    : [{ id: "storefront-default-contact", type: "contact" as const, settings: {} }];
  const hasLandingBlock = (type: string) => landingBlocks.some((block) => block.type === type);
  const landingLicenses = Array.from(new Map(store.beats.flatMap((beat) => beat.licenses).map((license) => [`${license.type}:${license.name}:${license.priceCents}`, license])).values());
  const navItems = [
    ...(hasLandingBlock("richText") ? [{ label: t("storeNavAbout"), href: "#store-about" }] : []),
    { label: t("storeNavTracks"), href: "#store-catalog-grid" },
    ...(hasLandingBlock("video") ? [{ label: t("storeNavVideos"), href: "#store-videos" }] : []),
    ...(hasLandingBlock("services") ? [{ label: t("storeNavServices"), href: "#store-services" }] : []),
    { label: t("licensingInfo"), href: "#store-licenses" },
    { label: t("storeNavContact"), href: "#store-contact" },
  ];
  const primaryColor = landing?.primaryColor ?? STOREFRONT_ACCENT;
  const themeStyle = {
    "--store-primary": primaryColor,
    "--store-primary-rgb": /^#[0-9a-f]{6}$/i.test(primaryColor) ? [1, 3, 5].map((index) => parseInt(primaryColor.slice(index, index + 2), 16)).join(" ") : "165 217 74",
    "--store-on-primary": colorContrast(primaryColor),
    "--store-secondary": landing?.secondaryColor ?? "#050505",
    "--store-on-secondary": colorContrast(landing?.secondaryColor ?? "#050505"),
  } as CSSProperties;
  const cartStorageKey = `mundo-sonoro:cart:${store.producer.username}`;

  const catalog = usePagedCatalog(store.beats, store.pagination ?? { page: 1, pageSize: 30, total: store.beats.length, totalPages: 1 }, {
    ownerId: store.producer.id, q: searchTerm, genre: genreFilter, mood: moodFilter,
    musicalKey: keyFilter, minBpm, maxBpm, maxPriceCents: maxPrice ? String(Math.round(Number(maxPrice) * 100)) : "",
    sort: sort === "likes" ? "popular" : sort,
  });
  const filterOptions = store.facets ?? {
    genres: [...new Set(store.beats.map((beat) => beat.genre).filter((value): value is string => Boolean(value)))],
    moods: [...new Set(store.beats.map((beat) => beat.mood).filter((value): value is string => Boolean(value)))],
    keys: [...new Set(store.beats.map((beat) => beat.musicalKey).filter((value): value is string => Boolean(value)))],
  };
  const filteredBeats = catalog.items;

  const activeFilterCount = [
    genreFilter,
    moodFilter,
    keyFilter,
    minBpm,
    maxBpm,
    maxPrice,
    searchTerm,
  ].filter(Boolean).length;
  const clearFilters = () => {
    setSearchTerm("");
    setGenreFilter("");
    setMoodFilter("");
    setKeyFilter("");
    setMinBpm("");
    setMaxBpm("");
    setMaxPrice("");
    setSort("newest");
  };

  useEffect(() => {
    setCartHydrated(false);
    setEngagementHydrated(false);
    setLikedBeats(readLikedBeatIds());
    setEngagementHydrated(true);

    let cancelled = false;
    void fetchLikedBeatIds().catch(() => null).then((serverLikedBeats) => {
      if (cancelled) return;
      if (serverLikedBeats) setLikedBeats(serverLikedBeats);
    });
    return () => { cancelled = true; };
  }, [store.producer.username]);
  useEffect(() => {
    if (engagementHydrated) writeLikedBeatIds(likedBeats);
  }, [engagementHydrated, likedBeats]);

  useEffect(() => {
    try {
      const stored = window.localStorage.getItem(cartStorageKey);
      setCartItems(stored ? (JSON.parse(stored) as StoreCartItem[]) : []);
    } catch {
      setCartItems([]);
    } finally {
      setCartHydrated(true);
    }
  }, [cartStorageKey]);

  useEffect(() => {
    if (!cartHydrated) return;
    try { window.localStorage.setItem(cartStorageKey, JSON.stringify(cartItems)); } catch { /* The cart remains usable when storage is unavailable. */ }
  }, [cartHydrated, cartItems, cartStorageKey]);

  useEffect(() => () => audioRef.current?.pause(), []);

  async function handleLike(beat: PublicBeat) {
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
      toast.error(t("likeError",));
    }
  }

  function addToCart(beat: PublicBeat, license: PublicLicense) {
    if (!isReadyProd) return;
    setCartItems((current) => [
      ...current.filter((item) => item.beatId !== beat.id),
      {
        beatId: beat.id,
        licenseId: license.id,
        title: beat.title,
        licenseName: license.name,
        priceCents: license.priceCents,
        deliveryFormat: license.deliveryFormat,
        maxStreams: license.maxStreams,
        maxDownloads: license.maxDownloads,
        maxVideos: license.maxVideos,
        commercialUse: license.commercialUse,
        exclusive: license.exclusive,
        requiresCredit: license.requiresCredit ?? true,
        terms: license.terms ?? null,
      },
    ]);
    void trackBeatEvent(beat.id, "ADD_TO_CART", { licenseId: license.id });
    toast.success(`${beat.title} ${t("addedToCart")}`);
  }

  function removeFromCart(beatId: string) {
    setCartItems((current) => current.filter((item) => item.beatId !== beatId));
  }

  async function handleShare(beat: PublicBeat) {
    const url = `${window.location.origin}/${store.producer.username}#beat-${beat.id}`;
    const canShare = typeof navigator.share === "function";
    try {
      if (canShare)
        await navigator.share({
          title: beat.title,
          text: `Escuchá ${beat.title} de ${store.producer.displayName}`,
          url,
        });
      else await navigator.clipboard.writeText(url);
      toast.success(
        canShare
          ? t("beatShared",)
          : t("linkCopied",),
      );
      void trackBeatEvent(beat.id, "SHARE");
    } catch {
      // El usuario puede cancelar el diálogo nativo.
    }
  }

  function togglePlay(beat: PublicBeat) {
    if (activeBeat === beat.id) {
      audioRef.current?.pause();
      setActiveBeat(null);
      return;
    }
    audioRef.current?.pause();
    const audio = new Audio(beat.audio.audioUrl);
    audio.onended = () => setActiveBeat(null);
    audioRef.current = audio;
    void audio.play().catch(() => setActiveBeat(null));
    setActiveBeat(beat.id);
    void trackBeatEvent(beat.id, "PLAY");
  }

  useEffect(() => {
    const publicKey = process.env.NEXT_PUBLIC_MERCADOPAGO_PUBLIC_KEY;
    if (publicKey) {
      try {
        initMercadoPago(publicKey, { locale: mercadoPagoLocale(language) });
      } catch {
        toast.error(t("checkoutInitError"));
      }
    }
  }, [language, t]);

  return (
    <main className="storefront-page min-h-screen overflow-hidden bg-[#090909] text-[#f4f3ec]" data-preview-editable={preview ? "true" : undefined} style={themeStyle}>
      <div className="storefront-grain pointer-events-none fixed inset-0" />
      <header className="storefront-header sticky top-0 z-40 border-b border-white/[0.08] bg-black/95 backdrop-blur-xl">
        <div className="storefront-header-inner mx-auto flex min-h-[62px] max-w-[1600px] items-center gap-6 px-4 sm:px-6 lg:px-8">
          <Link href={hasCustomLanding ? "#store-home" : "/"} className="flex shrink-0 items-center gap-3 text-white transition hover:text-[var(--store-primary,#d8fa6d)]">
            {landing?.logoUrl ? <Image src={landing.logoUrl} alt={store.producer.storeName || store.producer.displayName} width={40} height={40} unoptimized className="h-8 w-8 rounded-full object-cover" /> : <span className="flex h-8 w-8 items-center justify-center overflow-hidden rounded-full bg-white text-black">{store.producer.avatarUrl ? <Image src={store.producer.avatarUrl} alt="" width={32} height={32} unoptimized className="h-full w-full object-cover" /> : <Disc3 size={17} strokeWidth={2.6} />}</span>}
            <span className="max-w-36 truncate text-[15px] font-extrabold uppercase tracking-[0.04em] sm:max-w-48">{store.producer.storeName || store.producer.displayName}</span>
          </Link>
          {hasCustomLanding && <nav aria-label={t("storeNavigation")} className="hidden min-w-0 flex-1 items-center justify-center gap-7 overflow-x-auto lg:flex">{navItems.map((item) => <a key={item.href} href={item.href} className="shrink-0 text-[13px] font-medium text-white/55 transition hover:text-white">{item.label}</a>)}</nav>}
          <div className="ml-auto flex shrink-0 items-center gap-2 sm:gap-4">
            <button type="button" aria-label={t("searchStoreBeats")} onClick={() => window.document.getElementById("store-home")?.scrollIntoView({ behavior: "smooth" })} className="px-2 text-white/55 transition hover:text-white"><Search size={19} /></button>
            <button type="button" onClick={() => setCartOpen(true)} className="relative flex items-center gap-2 border-l border-white/10 px-3 py-2 text-xs font-semibold text-white/70 transition hover:text-white" aria-label={`${t("cart")} (${cartItems.length})`}><ShoppingCart size={17} /><span className="hidden sm:inline">{formatPrice(cartItems.reduce((total, item) => total + item.priceCents, 0), language)}</span>{cartItems.length > 0 && <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-[var(--store-primary,#d8fa6d)] px-1 text-[10px] font-black text-[var(--store-on-primary,#0b0d0b)]">{cartItems.length}</span>}</button>
            <LanguageSwitcher dark />
            {hasCustomLanding ? <Link href="/login" className="hidden items-center gap-2 border-l border-white/10 pl-3 text-xs font-semibold text-white/55 transition hover:text-white sm:flex"><UserPlus size={16} />{t("storeNavLogin")}</Link> : <Link href="/" className="hidden items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-white/45 transition hover:text-white"><ArrowLeft size={15} />{t("backHome")}</Link>}
          </div>
        </div>
        {hasCustomLanding && <nav aria-label={t("storeNavigation")} className="flex gap-6 overflow-x-auto border-t border-white/[0.06] px-4 py-2.5 lg:hidden">{navItems.map((item) => <a key={item.href} href={item.href} className="shrink-0 text-xs font-medium text-white/55">{item.label}</a>)}</nav>}
      </header>

      <LandingBlocks document={{ version: 1, blocks: storefrontHeroBlocks }} theme={{ primaryColor, secondaryColor: landing?.secondaryColor ?? "#050505" }} producerName={store.producer.displayName} contactEmail={store.producer.email} licenses={landingLicenses} searchTerm={searchTerm} onSearchChange={setSearchTerm} />

      <section id="store-catalog-grid" data-landing-block-id={catalogBlock?.id} data-custom-catalog={validColor(catalogBlock?.settings.sectionColor) ? "true" : undefined} style={{ ...sectionColors(catalogBlock), ...(validColor(catalogBlock?.settings.sectionColor) ? { backgroundColor: validColor(catalogBlock?.settings.sectionColor) } : {}), ...(validColor(catalogBlock?.settings.buttonColor) ? { "--store-primary": validColor(catalogBlock?.settings.buttonColor), "--store-on-primary": colorContrast(String(catalogBlock?.settings.buttonColor)) } as CSSProperties : {}) }} className="storefront-catalog relative z-10 mx-auto max-w-[1120px] scroll-mt-20 px-4 pb-24 sm:px-6 lg:pb-36">
        <div className="storefront-track-head hidden grid-cols-[minmax(0,1.7fr)_76px_72px_minmax(0,1fr)_240px] gap-4 border-b border-white/[0.14] px-3 py-3 text-[10px] font-bold uppercase tracking-[0.16em] text-white/45 md:grid">
          <span className="pl-[6.75rem]">{t("storeTrackColumn")}</span><span>{t("storeTimeColumn")}</span><span>{t("storeBpmColumn")}</span><span>{t("storeTagsColumn")}</span><span aria-hidden="true" />
        </div>
        <div className="storefront-filters mb-6 border-b border-white/[0.12] py-2.5">
          <div className="flex items-center justify-between gap-3">
            <span className="text-[11px] text-white/45">{catalog.total.toLocaleString(language)} {t("results")}</span>
            <button
              type="button"
              onClick={() => setFiltersOpen((current) => !current)}
              className="inline-flex shrink-0 items-center justify-center gap-2 px-2 py-1.5 text-[11px] font-bold text-white/65 transition hover:text-white"
            >
              <SlidersHorizontal size={16} /> {t("filters")}
              {activeFilterCount > 0 && (
                <span className="rounded-full bg-[var(--store-primary,#d8fa6d)] px-2 py-0.5 text-[var(--store-on-primary,#0b0d0b)]">
                  {activeFilterCount}
                </span>
              )}
            </button>
          </div>
          <div
            className={`${filtersOpen ? "grid" : "hidden"} mt-3 gap-3 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-8`}
          >
            <label className="text-xs font-semibold text-white/55">
              {t("genre")}
              <select
                value={genreFilter}
                onChange={(event) => setGenreFilter(event.target.value)}
                className="mt-2 h-10 w-full rounded-xl border border-white/10 bg-[#151b16] px-3 text-sm font-normal text-white outline-none focus:border-[var(--store-primary,#d8fa6d)]"
              >
                <option value="">{t("allGenres")}</option>
                {filterOptions.genres.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </label>
            <label className="text-xs font-semibold text-white/55">
              {t("mood")}
              <select
                value={moodFilter}
                onChange={(event) => setMoodFilter(event.target.value)}
                className="mt-2 h-10 w-full rounded-xl border border-white/10 bg-[#151b16] px-3 text-sm font-normal text-white outline-none focus:border-[var(--store-primary,#d8fa6d)]"
              >
                <option value="">{t("allMoods")}</option>
                {filterOptions.moods.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </label>
            <label className="text-xs font-semibold text-white/55">
              {t("musicalKey")}
              <select
                value={keyFilter}
                onChange={(event) => setKeyFilter(event.target.value)}
                className="mt-2 h-10 w-full rounded-xl border border-white/10 bg-[#151b16] px-3 text-sm font-normal text-white outline-none focus:border-[var(--store-primary,#d8fa6d)]"
              >
                <option value="">{t("allKeys")}</option>
                {filterOptions.keys.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </label>
            <label className="text-xs font-semibold text-white/55">
              {t("minBpm")}
              <input
                type="number"
                min="1"
                max="300"
                value={minBpm}
                onChange={(event) => setMinBpm(event.target.value)}
                placeholder="80"
                className="mt-2 h-10 w-full rounded-xl border border-white/10 bg-[#151b16] px-3 text-sm font-normal text-white outline-none placeholder:text-white/25 focus:border-[var(--store-primary,#d8fa6d)]"
              />
            </label>
            <label className="text-xs font-semibold text-white/55">
              {t("maxBpm")}
              <input
                type="number"
                min="1"
                max="300"
                value={maxBpm}
                onChange={(event) => setMaxBpm(event.target.value)}
                placeholder="180"
                className="mt-2 h-10 w-full rounded-xl border border-white/10 bg-[#151b16] px-3 text-sm font-normal text-white outline-none placeholder:text-white/25 focus:border-[var(--store-primary,#d8fa6d)]"
              />
            </label>
            <label className="text-xs font-semibold text-white/55">
              {t("maxPrice")}
              <input
                type="number"
                min="0"
                value={maxPrice}
                onChange={(event) => setMaxPrice(event.target.value)}
                placeholder="10000"
                className="mt-2 h-10 w-full rounded-xl border border-white/10 bg-[#151b16] px-3 text-sm font-normal text-white outline-none placeholder:text-white/25 focus:border-[var(--store-primary,#d8fa6d)]"
              />
            </label>
            <label className="text-xs font-semibold text-white/55 xl:col-span-2">
              {t("sortBy")}
              <select
                value={sort}
                onChange={(event) => setSort(event.target.value as BeatSort)}
                className="mt-2 h-10 w-full rounded-xl border border-white/10 bg-[#151b16] px-3 text-sm font-normal text-white outline-none focus:border-[var(--store-primary,#d8fa6d)]"
              >
                <option value="newest">{t("newest")}</option>
                <option value="oldest">{t("oldest")}</option>
                <option value="likes">{t("mostLiked")}</option>
                <option value="priceAsc">{t("lowestPrice")}</option>
                <option value="priceDesc">{t("highestPrice")}</option>
              </select>
            </label>
          </div>
          <div className="mt-3 flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.08] pt-3 text-[11px] text-white/45">
            {activeFilterCount > 0 && (
              <button
                type="button"
                onClick={clearFilters}
                className="inline-flex items-center gap-2 font-bold text-[var(--store-primary,#d8fa6d)] hover:text-white"
              >
                <RotateCcw size={14} /> {t("clearFilters")}
              </button>
            )}
          </div>
        </div>
        {store.bundles.length > 0 && (
          <div className="mb-10 grid gap-5 md:grid-cols-2">
            {store.bundles.map((bundle) => (
              <BundleCard
                key={bundle.id}
                bundle={bundle}
                contactEmail={store.producer.email}
                paypalEmail={store.producer.paypalEmail}
                paymentMethods={store.producer.paymentMethods}
              />
            ))}
          </div>
        )}
        {catalog.loading && <p role="status" className="mb-5 text-sm text-white/60">{t("catalogLoading")}</p>}
        {catalog.error && <p role="alert" className="mb-5 text-sm text-white/60">{t("catalogLoadError")} <button type="button" onClick={catalog.retry}>{t("catalogRetry")}</button></p>}
        {(catalog.loading || catalog.error) && filteredBeats.length === 0 ? null : catalog.total === 0 && !activeFilterCount ? (
          <div className="rounded-[1.75rem] border border-white/10 bg-white/[0.04] px-6 py-20 text-center">
            <Music2 className="mx-auto text-white/25" size={36} />
            <p className="mt-4 text-lg font-semibold text-white/70">
              {t("producerBeatsEmpty")}
            </p>
            <p className="mt-2 text-sm text-white/35">
              {t("producerBeatsEmptyHint")}
            </p>
          </div>
        ) : filteredBeats.length === 0 ? (
          <div className="rounded-[1.75rem] border border-dashed border-white/15 bg-white/[0.03] px-6 py-20 text-center">
            <Search className="mx-auto text-white/25" size={36} />
            <p className="mt-4 text-lg font-semibold text-white/70">
              {t("noFilteredBeats")}
            </p>
            <button
              type="button"
              onClick={clearFilters}
              className="mt-5 rounded-full bg-[var(--store-primary,#d8fa6d)] px-5 py-2.5 text-sm font-bold text-[var(--store-on-primary,#0b0d0b)]"
            >
              {t("clearFilters")}
            </button>
          </div>
        ) : (
          <div className={catalogLayout === "list" ? "grid items-start gap-3" : "grid items-start gap-5 md:grid-cols-2 xl:grid-cols-3"}>
            {filteredBeats.map((beat) => (
              <PublicBeatCard
                key={beat.id}
                beat={{
                  ...beat,
                  likeCount: likeCounts[beat.id] ?? beat.likeCount,
                }}
                active={activeBeat === beat.id}
                liked={likedBeats.includes(beat.id)}
                onLike={() => void handleLike(beat)}
                onShare={() => void handleShare(beat)}
                onPlay={() => togglePlay(beat)}
                producerAvatarUrl={store.producer.avatarUrl ?? null}
                contactEmail={store.producer.email}
                paypalEmail={store.producer.paypalEmail}
                paymentMethods={store.producer.paymentMethods}
                onAddToCart={(license) => addToCart(beat, license)}
                compact={catalogLayout === "list"}
                cardColor={validColor(catalogBlock?.settings[`beatCardColor:${beat.id}`])}
                buttonColor={validColor(catalogBlock?.settings[`beatButtonColor:${beat.id}`])}
              />
            ))}
          </div>
        )}
        {catalog.hasMore && <button type="button" disabled={catalog.loading} onClick={catalog.loadMore} className="mx-auto mt-10 block rounded-full bg-[var(--store-primary,#a5d94a)] px-8 py-4 font-bold text-[var(--store-on-primary,#0b0d0b)] disabled:opacity-50">{t("catalogLoadMore")}</button>}
      </section>

      {storefrontContentBlocks.length > 0 && <LandingBlocks document={{ version: 1, blocks: storefrontContentBlocks }} theme={{ primaryColor, secondaryColor: landing?.secondaryColor ?? "#050505" }} producerName={store.producer.displayName} contactEmail={store.producer.email} licenses={landingLicenses} />}

      <LandingBlocks document={{ version: 1, blocks: storefrontLicenseBlocks.length > 0 ? storefrontLicenseBlocks : [{ id: "storefront-default-licenses", type: "licenseInfo" as const, settings: {} }] }} theme={{ primaryColor, secondaryColor: landing?.secondaryColor ?? "#050505" }} producerName={store.producer.displayName} contactEmail={store.producer.email} licenses={landingLicenses} />

      {storefrontContactBlocks.length > 0 && <LandingBlocks document={{ version: 1, blocks: storefrontContactBlocks }} theme={{ primaryColor, secondaryColor: landing?.secondaryColor ?? "#050505" }} producerName={store.producer.displayName} contactEmail={store.producer.email} licenses={landingLicenses} />}

      {store.playlists && store.playlists.length > 0 && (
        <section className="relative z-10 mx-auto max-w-7xl px-6 pb-20 lg:px-10">
          <div className="mb-8">
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.25em] text-[var(--store-primary,#d8fa6d)]">{t("publicPlaylists")}</p>
            <h2 className="text-3xl font-black tracking-[-0.05em] text-white sm:text-5xl">{t("publicPlaylists")}</h2>
          </div>
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {store.playlists.map((playlist) => (
              <Link key={playlist.slug} href={`/playlist/${encodeURIComponent(playlist.slug)}`} className="group rounded-2xl border border-white/10 bg-white/[0.045] p-6 transition hover:border-[rgb(var(--store-primary-rgb)/0.5)] hover:bg-white/[0.07]">
                <h3 className="text-xl font-bold text-white group-hover:text-[var(--store-primary,#d8fa6d)]">{playlist.name}</h3>
                <p className="mt-2 line-clamp-2 min-h-10 text-sm leading-5 text-white/55">{playlist.description || t("publicPlaylistDefaultDescription")}</p>
                <p className="mt-5 text-xs font-bold uppercase tracking-wider text-white/40">{playlist.itemCount} {t("beats")}</p>
              </Link>
            ))}
          </div>
        </section>
      )}

      {(memberships.plans.length > 0 || memberships.contents.length > 0) && (
        <section className="relative z-10 mx-auto max-w-7xl px-6 pb-24 lg:px-10 lg:pb-36">
          <div className="mb-8">
            <p className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.25em] text-[var(--store-primary,#d8fa6d)]"><Crown size={14} /> {t("membershipKicker")}</p>
            <h2 className="text-3xl font-black tracking-[-0.05em] text-white sm:text-5xl">{t("membershipTitle")}</h2>
            <p className="mt-3 max-w-2xl text-sm leading-6 text-white/50">{t("membershipDescription")}</p>
          </div>
          {memberships.plans.length > 0 && <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {memberships.plans.map((plan, index) => <article key={plan.id} className={`rounded-[1.75rem] border p-6 ${index === memberships.plans.length - 1 ? "border-[rgb(var(--store-primary-rgb)/0.45)] bg-[rgb(var(--store-primary-rgb)/0.08)]" : "border-white/10 bg-white/[0.045]"}`}>
              <div className="flex items-start justify-between gap-4"><div><p className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--store-primary,#d8fa6d)]">{t("membershipLevel")}</p><h3 className="mt-2 text-2xl font-black text-white">{plan.name}</h3></div><Crown className="text-[var(--store-primary,#d8fa6d)]" size={22} /></div>
              <p className="mt-4 text-sm leading-6 text-white/55">{plan.description || t("membershipDefaultDescription")}</p>
              <p className="mt-6 text-3xl font-black text-white">{formatMembershipPrice(plan.priceCents, plan.currency, language)}<span className="ml-1 text-sm font-semibold text-white/40">{t("perMonth")}</span></p>
              <ul className="mt-6 space-y-3 border-t border-white/10 pt-5 text-sm text-white/70">{plan.benefits.map((benefit) => <li key={benefit} className="flex gap-2"><span className="mt-1 text-[var(--store-primary,#d8fa6d)]">✓</span>{benefit}</li>)}{plan.monthlyDownloads > 0 && <li className="flex gap-2"><Download size={15} className="mt-0.5 text-[var(--store-primary,#d8fa6d)]" />{plan.monthlyDownloads} {t("monthlyDownloads")}</li>}</ul>
              {store.producer.email ? <a href={`mailto:${store.producer.email}?subject=${encodeURIComponent(`${t("membershipInquirySubject")} · ${plan.name}`)}`} className="mt-7 flex w-full items-center justify-center rounded-full bg-[var(--store-primary,#d8fa6d)] px-4 py-3 text-sm font-bold text-[var(--store-on-primary,#0b0d0b)] transition hover:bg-white hover:text-[#0b0d0b]">{t("joinMembership")}</a> : <p className="mt-7 rounded-xl border border-white/10 px-4 py-3 text-center text-xs text-white/45">{t("membershipContactHint")}</p>}
            </article>)}
          </div>}
          {memberships.contents.length > 0 && <div className="mt-10 rounded-[1.75rem] border border-white/10 bg-white/[0.03] p-6 sm:p-8"><div className="mb-5 flex items-center gap-3"><LockKeyhole size={19} className="text-[var(--store-primary,#a5d94a)]" /><h3 className="text-xl font-black text-white">{t("exclusiveLibrary")}</h3></div><div className="grid gap-3 md:grid-cols-2">{memberships.contents.map((content) => <article key={content.id} className="flex items-start gap-4 rounded-2xl border border-white/10 bg-black/10 p-4"><span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[rgb(var(--store-primary-rgb)/0.15)] text-[var(--store-primary,#a5d94a)]"><LockKeyhole size={17} /></span><div className="min-w-0"><div className="flex flex-wrap items-center gap-2"><h4 className="font-bold text-white">{content.title}</h4>{content.requiredPlan && <span className="rounded-full bg-white/10 px-2 py-1 text-[10px] font-bold uppercase tracking-wider text-white/55">{content.requiredPlan.name}</span>}</div><p className="mt-1 text-sm leading-6 text-white/45">{content.description || t("exclusiveContentHint")}</p><p className="mt-3 text-[11px] uppercase tracking-[0.16em] text-white/30">{t("membersOnly")}</p></div></article>)}</div></div>}
        </section>
      )}

      {(extras.products.length > 0 || extras.services.length > 0) && (
        <section id="store-extras" className="relative z-10 mx-auto max-w-7xl px-6 pb-24 lg:px-10 lg:pb-36">
          <div className="grid gap-12 lg:grid-cols-[1.15fr_0.85fr]">
            {extras.products.length > 0 && (
              <div>
                <div className="mb-6 flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--store-primary,#d8fa6d)] text-[var(--store-on-primary,#0b0d0b)]"><Package size={19} /></span>
                  <div><h2 className="text-2xl font-black text-white">{t("soundKits")}</h2><p className="text-xs text-white/40">{t("producerSoundPacks")} {store.producer.displayName}.</p></div>
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  {extras.products.map((product) => (
                    <article key={product.id} className="overflow-hidden rounded-2xl border border-white/10 bg-white/[0.045]">
                      <div className="relative aspect-[1.6] bg-gradient-to-br from-[var(--store-primary,#d8fa6d)] via-[#718c35] to-[#1b2924]">
                        {product.cover?.imageUrl && <Image src={product.cover.imageUrl} alt={`${t("coverFor")} ${product.title}`} fill unoptimized className="object-cover opacity-75" />}
                        <span className="absolute left-3 top-3 rounded-full bg-black/35 px-2.5 py-1 text-[10px] font-bold uppercase tracking-widest text-white backdrop-blur">{product.type.replaceAll("_", " ")}</span>
                      </div>
                      <div className="p-4">
                        <div className="flex items-start justify-between gap-3"><h3 className="font-bold text-white"><Link href={`/kit/${product.slug}`} className="hover:text-[var(--store-primary,#d8fa6d)]">{product.title}</Link></h3><span className="text-sm font-bold text-[var(--store-primary,#d8fa6d)]">{t("startingAt")} {formatPrice(product.licenses?.[0]?.priceCents ?? product.priceCents, language)}</span></div>
                        <p className="mt-2 line-clamp-2 text-sm leading-6 text-white/45">{product.description ?? product.licenseName}</p>
                        {product.preview?.audioUrl && <audio className="mt-3 h-8 w-full" controls preload="none" src={product.preview.audioUrl}>{t("audioUnsupported")}</audio>}
                        {product.soundCount ? <p className="mt-2 text-xs text-white/35">{product.soundCount.toLocaleString(language)} {t("soundsLabel")} · {(product.licenses?.length ?? 0).toLocaleString(language)} {t("licensesLabel")}</p> : null}
                        {isReadyProd ? <button type="button" onClick={() => setSelectedDigitalProduct(product)} className="mt-4 w-full rounded-full bg-[var(--store-primary,#d8fa6d)] px-4 py-2.5 text-xs font-bold text-[var(--store-on-primary,#0b0d0b)]">{t("buyKit")}</button> : <LaunchDisabledAction label={t("buyKit")} className="mt-4 w-full rounded-full bg-[var(--store-primary,#d8fa6d)] px-4 py-2.5 text-xs font-bold text-[var(--store-on-primary,#0b0d0b)]" noteClassName="mt-2 text-[11px] leading-5 text-white/50" />}
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            )}
            {extras.services.length > 0 && (
              <div>
                <div className="mb-6 flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--store-primary,#a5d94a)] text-[var(--store-on-primary,#0b0d0b)]"><BriefcaseBusiness size={19} /></span>
                  <div><h2 className="text-2xl font-black text-white">{t("services")}</h2><p className="text-xs text-white/40">{t("workTogether")}</p></div>
                </div>
                <div className="space-y-3">
                  {extras.services.map((service) => (
                    <article key={service.id} className="rounded-2xl border border-white/10 bg-white/[0.045] p-4">
                      <div className="flex items-start justify-between gap-3"><div><h3 className="font-bold text-white"><Link href={`/service/${service.slug ?? service.id}`} className="hover:text-[var(--store-primary,#a5d94a)]">{service.title}</Link></h3><p className="mt-1 text-xs uppercase tracking-widest text-white/35">{service.category.replaceAll("_", " ")}</p></div><span className="text-sm font-bold text-[var(--store-primary,#a5d94a)]">{t("startingAt")} {formatPrice(service.priceCents, language)}</span></div>
                      <p className="mt-3 text-sm leading-6 text-white/45">{service.description}</p>
                      <p className="mt-3 text-xs text-white/40">{t("deliveryInDays").replace("{days}", service.deliveryDays.toLocaleString(language))} · {service.revisionsIncluded.toLocaleString(language)} {t(service.revisionsIncluded === 1 ? "revisionSingular" : "revisionPlural")}</p>
                      {isReadyProd ? <button type="button" onClick={() => setSelectedService(service)} className="mt-4 w-full rounded-full border border-[rgb(var(--store-primary-rgb)/0.5)] px-4 py-2.5 text-xs font-bold text-[var(--store-primary,#a5d94a)]">{t("requestService")}</button> : <LaunchDisabledAction label={t("requestService")} className="mt-4 w-full rounded-full border border-[rgb(var(--store-primary-rgb)/0.5)] px-4 py-2.5 text-xs font-bold text-[var(--store-primary,#a5d94a)]" noteClassName="mt-2 text-[11px] leading-5 text-white/50" />}
                    </article>
                  ))}
                </div>
              </div>
            )}
          </div>
          {extrasError && <p role="alert" className="mt-5 text-sm text-white/60">{t("catalogLoadError")}</p>}
          {(extras.pagination?.productsHasMore || extras.pagination?.servicesHasMore) && <button type="button" onClick={() => void loadMoreExtras()} disabled={extrasLoading} className="mx-auto mt-8 block rounded-full bg-[var(--store-primary,#d8fa6d)] px-6 py-3 font-bold text-[var(--store-on-primary,#0b0d0b)] disabled:opacity-50">{t(extrasLoading ? "catalogLoading" : extrasError ? "catalogRetry" : "catalogLoadMore")}</button>}

        </section>
      )}

      <footer className="relative z-10 border-t border-white/10">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-8 lg:px-10">
          <Link href="/" className="flex items-center gap-3">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[var(--store-primary,#d8fa6d)] text-[var(--store-on-primary,#0b0d0b)]">
              <Music2 size={17} />
            </span>
            <span className="text-xs font-black uppercase tracking-[0.2em] text-white">
              Mundo Sonoro
            </span>
          </Link>
          <Link
            href="/"
            className="text-xs font-bold uppercase tracking-[0.16em] text-white/35 transition hover:text-white"
          >
            {t("createStore")}
          </Link>
        </div>
      </footer>
      {cartOpen && (
        <CartModal
          items={cartItems}
          contactEmail={store.producer.email}
          paypalEmail={store.producer.paypalEmail}
          paymentMethods={store.producer.paymentMethods}
          onRemove={removeFromCart}
          onClose={() => setCartOpen(false)}
        />
      )}
      {selectedDigitalProduct && (
        <CheckoutModal
          digitalProduct={selectedDigitalProduct}
          contactEmail={store.producer.email}
          paypalEmail={store.producer.paypalEmail}
          paymentMethods={store.producer.paymentMethods}
          onClose={() => setSelectedDigitalProduct(null)}
        />
      )}
      {selectedService && (
        <ServiceRequestModal
          service={selectedService}
          contactEmail={store.producer.email}
          paypalEmail={store.producer.paypalEmail}
          paymentMethods={store.producer.paymentMethods}
          onClose={() => setSelectedService(null)}
        />
      )}
    </main>
  );
}

function BundleCard({
  bundle,
  contactEmail,
  paypalEmail,
  paymentMethods,
}: {
  bundle: PublicBundle;
  contactEmail: string | null;
  paypalEmail?: string | null;
  paymentMethods: PublicProducerStore["producer"]["paymentMethods"];
}) {
  const { t, language } = useLanguage();
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  return (
    <>
      <article className="rounded-[1.75rem] border border-[rgb(var(--store-primary-rgb)/0.25)] bg-[rgb(var(--store-primary-rgb)/0.07)] p-6">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[var(--store-primary,#d8fa6d)]">
              {t("producerBundle")}
            </p>
            <h3 className="mt-2 text-2xl font-black text-white">
              {bundle.name}
            </h3>
            <p className="mt-2 text-sm leading-6 text-white/55">
              {bundle.description ||
                `${bundle.items.length} ${t("beats") || "beats"} ${t("withLicense",)} ${bundle.licenseType.toLowerCase()}.`}
            </p>
          </div>
          <div className="shrink-0 text-right">
            <p className="text-2xl font-black text-[var(--store-primary,#d8fa6d)]">
              {formatPrice(bundle.priceCents, language)}
            </p>
            <p className="text-[10px] uppercase tracking-widest text-white/35">
              {t("fixedPrice")}
            </p>
          </div>
        </div>
        <div className="mt-5 flex flex-wrap gap-2">
          {bundle.items.map((item) => (
            <span
              key={item.beatId}
              className="rounded-full bg-white/[0.08] px-3 py-1.5 text-xs text-white/70"
            >
              {item.title}
            </span>
          ))}
        </div>
        {isReadyProd ? <button
          type="button"
          onClick={() => setCheckoutOpen(true)}
          className="mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-[var(--store-primary,#d8fa6d)] px-5 py-3 text-sm font-bold text-[var(--store-on-primary,#0b0d0b)] transition hover:bg-white hover:text-[#0b0d0b]"
        >
          <ShoppingBag size={16} /> {t("buyBundle")}
        </button> : <LaunchDisabledAction label={t("buyBundle")} wrapperClassName="mt-6" className="flex w-full items-center justify-center gap-2 rounded-full bg-[var(--store-primary,#d8fa6d)] px-5 py-3 text-sm font-bold text-[var(--store-on-primary,#0b0d0b)]" noteClassName="mt-2 text-xs leading-5 text-white/50" />}
      </article>
      {checkoutOpen && (
        <CheckoutModal
          bundle={bundle}
          contactEmail={contactEmail}
          paypalEmail={paypalEmail}
          paymentMethods={paymentMethods}
          onClose={() => setCheckoutOpen(false)}
        />
      )}
    </>
  );
}

function PublicBeatCard({
  beat,
  active,
  liked,
  onLike,
  onShare,
  onPlay,
  producerAvatarUrl,
  contactEmail,
  paypalEmail,
  paymentMethods,
  onAddToCart,
  compact = false,
  cardColor,
  buttonColor,
}: {
  beat: PublicBeat;
  active: boolean;
  liked: boolean;
  onLike: () => void;
  onShare: () => void;
  onPlay: () => void;
  producerAvatarUrl: string | null;
  contactEmail: string | null;
  paypalEmail?: string | null;
  paymentMethods: PublicProducerStore["producer"]["paymentMethods"];
  onAddToCart: (license: PublicLicense) => void;
  compact?: boolean;
  cardColor?: string;
  buttonColor?: string;
}) {
  const { t, language } = useLanguage();
  const firstLicense = beat.licenses[0];
  const [showLicenses, setShowLicenses] = useState(false);
  const [freeDownloadOpen, setFreeDownloadOpen] = useState(false);
  const [duration, setDuration] = useState("--:--");
  if (compact) {
    return (
      <article id={`beat-${beat.id}`} data-custom-beat={cardColor ? "true" : undefined} style={cardColor ? { backgroundColor: cardColor, color: colorContrast(cardColor) } : undefined} className="storefront-track-row group mx-1 rounded-2xl border border-white/10 bg-white/[0.025] px-3 py-3 transition-colors hover:border-white/20 hover:bg-white/[0.045] sm:mx-0 sm:px-4">
        <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-2 md:grid-cols-[minmax(0,1.5fr)_56px_56px_minmax(0,1fr)_288px] md:gap-3 lg:grid-cols-[minmax(0,1.7fr)_76px_72px_minmax(0,1fr)_344px] lg:gap-4">
          <div className="flex min-w-0 items-center gap-3">
            <button type="button" onClick={onPlay} aria-label={`${t(active ? "pauseTrack" : "playTrack")} ${beat.title}`} className="group/art relative h-11 w-11 shrink-0 overflow-hidden rounded-xl bg-[#161616] sm:h-12 sm:w-12">
              {beat.cover ? <Image src={beat.cover.imageUrl} alt={`${t("coverFor")} ${beat.title}`} fill unoptimized className="object-cover" /> : <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,#555,transparent_35%),linear-gradient(135deg,#292929,#090909)]" />}
              <span className="absolute inset-0 flex items-center justify-center bg-black/45 text-white opacity-100 transition group-hover/art:bg-black/60 md:opacity-0 md:group-hover/art:opacity-100">{active ? <span className="text-xs font-black">Ⅱ</span> : <Play size={16} fill="currentColor" />}</span>
            </button>
            <div className="min-w-0 flex-1">
              <h3 className="truncate text-sm font-bold tracking-[-0.015em] text-white sm:text-base">{beat.title}</h3>
              <p className="mt-1 truncate text-[11px] text-white/45 md:hidden">{duration} · {beat.bpm ? `${beat.bpm} BPM` : t("instrumental")}{beat.musicalKey ? ` · ${beat.musicalKey}` : ""}</p>
            </div>
          </div>
          <span className="hidden text-sm tabular-nums text-white/70 md:block">{duration}</span>
          <span className="hidden text-sm tabular-nums text-white/70 md:block">{beat.bpm ?? "—"}</span>
          <div className="hidden min-w-0 flex-wrap items-center gap-1.5 md:flex">
            {beat.tags.slice(0, 3).map((tag) => <span key={tag} className="max-w-24 truncate rounded-full bg-[#151515] px-3 py-2 text-xs text-white">{tag}</span>)}
          </div>
          <div className="flex items-center justify-end gap-1.5 sm:gap-2">
            <button type="button" aria-label={`${t("downloadTrack")} ${beat.title}`} onClick={() => beat.freeDownloadEnabled ? setFreeDownloadOpen(true) : setShowLicenses((current) => !current)} className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#151515] text-white transition hover:bg-[#242424] sm:h-11 sm:w-11"><Download size={18} /></button>
            <button type="button" aria-label={`${t("shareTrack")} ${beat.title}`} onClick={onShare} className="hidden h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#151515] text-white transition hover:bg-[#242424] sm:flex sm:h-11 sm:w-11"><Share2 size={18} /></button>
            {firstLicense && <OfferTrigger beat={beat} license={firstLicense} iconOnly />}
            {isReadyProd ? (
              <button type="button" aria-label={`${t("addLicenseToCart")} ${firstLicense?.name ?? beat.title}`} onClick={() => firstLicense && onAddToCart(firstLicense)} style={buttonColor ? { backgroundColor: buttonColor, color: colorContrast(buttonColor) } : undefined} className="flex min-h-10 min-w-0 items-center justify-center gap-1.5 rounded-full bg-[var(--store-primary,#a5d94a)] px-3 text-xs font-black text-[var(--store-on-primary,#0b0d0b)] transition hover:brightness-95 sm:min-h-11 sm:min-w-[128px] sm:gap-2 sm:px-4 sm:text-sm"><ShoppingBag size={16} /><span>+</span><span className="whitespace-nowrap">{firstLicense ? formatPrice(firstLicense.priceCents, language) : "—"}</span></button>
            ) : (
              <LaunchDisabledAction
                label={`${t("addLicenseToCart")} ${firstLicense?.name ?? beat.title}`}
                className="flex min-h-10 min-w-0 items-center justify-center gap-1.5 rounded-full bg-[var(--store-primary,#a5d94a)] px-3 text-xs font-black text-[var(--store-on-primary,#0b0d0b)] sm:min-h-11 sm:min-w-[128px] sm:gap-2 sm:px-4 sm:text-sm"
                noteClassName="sr-only"
                style={buttonColor ? { backgroundColor: buttonColor, color: colorContrast(buttonColor) } : undefined}
              >
                <ShoppingBag size={16} /><span>+</span><span className="whitespace-nowrap">{firstLicense ? formatPrice(firstLicense.priceCents, language) : "—"}</span>
              </LaunchDisabledAction>
            )}
          </div>
        </div>
        {beat.tags.length > 0 && <div className="mt-2 flex flex-wrap gap-1.5 pl-14 md:hidden">{beat.tags.slice(0, 3).map((tag) => <span key={tag} className="rounded-full bg-[#151515] px-2.5 py-1 text-[10px] text-white/75">{tag}</span>)}</div>}
        {showLicenses && <div className="ml-14 mt-3 space-y-2 border-t border-white/10 pt-3 sm:ml-16">{beat.licenses.map((license) => <LicenseOption key={license.id} beat={beat} license={license} contactEmail={contactEmail} paypalEmail={paypalEmail} paymentMethods={paymentMethods} onAddToCart={onAddToCart} />)}</div>}
        {freeDownloadOpen && <FreeDownloadModal beat={beat} onClose={() => setFreeDownloadOpen(false)} />}
        <BeatComments beatId={beat.id} />
        <audio hidden preload="metadata" src={beat.audio.audioUrl} onLoadedMetadata={(event) => { const seconds = event.currentTarget.duration; if (Number.isFinite(seconds)) setDuration(`${Math.floor(seconds / 60).toString().padStart(2, "0")}:${Math.floor(seconds % 60).toString().padStart(2, "0")}`); }} />
      </article>
    );
  }
  return (
    <article id={`beat-${beat.id}`} data-custom-beat={cardColor ? "true" : undefined} style={cardColor ? { backgroundColor: cardColor, color: colorContrast(cardColor) } : undefined} className={`group overflow-hidden transition duration-200 ${compact ? "flex min-h-[92px] items-center border-b border-white/[0.13] bg-transparent hover:bg-white/[0.035]" : "rounded-[1.75rem] border border-white/10 bg-white/[0.045] hover:-translate-y-1 hover:border-white/25 hover:bg-white/[0.075]"}`}>
      <div className={`relative overflow-hidden bg-[#202020] ${compact ? "ml-2 h-14 w-14 shrink-0 sm:ml-3 sm:h-16 sm:w-16" : "aspect-[1.25]"}`}>
        {beat.cover ? (
          <Image
            src={beat.cover.imageUrl}
            alt={`${t("coverFor")} ${beat.title}`}
            fill
            unoptimized
            className="object-cover transition duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,#d8fa6d,transparent_25%),linear-gradient(135deg,#2f4426,#121713_65%,#a5d94a)]" />
        )}
        <div className="absolute inset-0 bg-black/20" />
        <span className={`absolute left-2 top-2 rounded-full bg-black/45 px-2 py-0.5 text-[8px] font-bold uppercase tracking-[0.12em] text-white backdrop-blur ${compact ? "hidden" : "left-4 top-4 px-3 py-1 text-[10px] tracking-[0.18em]"}`}>
          {beat.genre ?? "Beat"}
        </span>
        <div className={`absolute flex gap-1.5 ${compact ? "right-1 top-1" : "right-4 top-4 gap-2"}`}>
          <button
            type="button"
            aria-label={`${liked ? t("removeFavorite") : t("favorite")} ${beat.title}`}
            onClick={onLike}
            className={`flex items-center justify-center rounded-full backdrop-blur transition ${compact ? "h-6 w-6" : "h-9 w-9"} ${liked ? "bg-[var(--store-primary,#d8fa6d)] text-[var(--store-on-primary,#0b0d0b)]" : "bg-black/40 text-white hover:bg-white hover:text-[#0b0d0b]"}`}
          >
            <Heart size={compact ? 12 : 16} fill={liked ? "currentColor" : "none"} />
          </button>
          <button
            type="button"
            aria-label={`${t("share")} ${beat.title}`}
            onClick={onShare}
            className={`flex items-center justify-center rounded-full bg-black/40 text-white backdrop-blur transition hover:bg-white hover:text-[#0b0d0b] ${compact ? "h-6 w-6" : "h-9 w-9"}`}
          >
            <Share2 size={compact ? 12 : 16} />
          </button>
        </div>
        <button
          aria-label={`${active ? t("pause") : t("play")} ${beat.title}`}
          onClick={onPlay}
          className={`absolute flex items-center justify-center rounded-full bg-[var(--store-primary,#a5d94a)] text-[var(--store-on-primary,#0b0d0b)] shadow-xl transition hover:scale-105 ${compact ? "left-1/2 top-1/2 h-8 w-8 -translate-x-1/2 -translate-y-1/2 opacity-100 sm:opacity-0 sm:group-hover:opacity-100" : "bottom-4 left-4 h-12 w-12"}`}
        >
          {active ? (
            <span className="text-xs font-black">||</span>
          ) : (
            <Play size={18} fill="currentColor" className="ml-0.5" />
          )}
        </button>
        <div className={`absolute bottom-5 left-20 right-4 ${compact ? "hidden" : ""}`}>
          <div className="flex h-7 items-center gap-[3px]" aria-hidden="true">
            {[
              18, 34, 24, 48, 38, 62, 30, 52, 22, 44, 66, 28, 46, 36, 58, 26,
              44, 20, 36, 54, 29, 42,
            ].map((height, index) => (
              <span
                className="block w-[3px] rounded-full bg-white/80"
                style={{
                  height: `${Math.max(8, height * 0.55)}%`,
                  opacity: active ? 1 : 0.75,
                }}
                key={`${height}-${index}`}
              />
            ))}
          </div>
        </div>
      </div>
      <div className={`min-w-0 flex-1 ${compact ? "p-2.5 sm:px-4 sm:py-3" : "p-5"}`}>
        <div className="flex items-start justify-between gap-4">
          <div className="min-w-0">
            <h3 className={`truncate font-semibold tracking-[-0.02em] text-white ${compact ? "text-sm sm:text-base" : "text-xl"}`}>
              {beat.title}
            </h3>
            <div className={`mt-1.5 flex items-center gap-2 text-[10px] uppercase tracking-[0.12em] text-white/45 sm:text-[11px] ${compact ? "" : "text-xs tracking-[0.16em] text-white/35"}`}>
              {producerAvatarUrl ? (
                <Image
                  src={producerAvatarUrl}
                  alt=""
                  width={20}
                  height={20}
                  unoptimized
                  className="h-5 w-5 rounded-full object-cover"
                />
              ) : (
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-white/15 text-[10px]">
                  {contactEmail?.slice(0, 1).toUpperCase() ?? ""}
                </span>
              )}
              <span>
                {beat.bpm ? `${beat.bpm} BPM` : t("instrumental")}
                {beat.musicalKey ? ` · ${beat.musicalKey}` : ""}
                {beat.mood ? ` · ${beat.mood}` : ""}
              </span>
            </div>
          </div>
          {firstLicense && (
            <div className="shrink-0 pl-2 text-right">
              <p className={`font-semibold text-white ${compact ? "text-xs sm:text-sm" : "text-lg text-[var(--store-primary,#d8fa6d)]"}`}>
                {t("startingAt")} {formatPrice(firstLicense.priceCents, language)}
              </p>
              <p className="mt-1 text-[9px] uppercase tracking-widest text-white/40">
                {firstLicense.name}
              </p>
            </div>
          )}
        </div>
        {beat.tags.length > 0 && (
          <div className={`mt-3 flex flex-wrap gap-1.5 ${compact ? "hidden md:flex" : ""}`}>
            {beat.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full bg-white/[0.07] px-2.5 py-1 text-[11px] text-white/50"
              >
                #{tag}
              </span>
            ))}
          </div>
        )}
        <audio
          className={`mt-5 h-9 w-full ${compact ? "hidden" : ""}`}
          controls
          preload="none"
          src={beat.audio.audioUrl}
        >
          {t("audioUnsupported")}
        </audio>
        <div className={`mt-3 flex items-center justify-between gap-3 border-t border-white/[0.08] pt-2.5 ${compact ? "text-[10px]" : "mt-4 pt-4 text-xs"}`}>
          <span className={`flex min-w-0 items-center gap-1.5 text-white/45 ${compact ? "truncate" : "gap-2"}`}>
            <Heart size={14} fill={liked ? "currentColor" : "none"} />{" "}
            {beat.likeCount.toLocaleString(language)} {t("likes")} · <ShoppingBag size={14} />{" "}
            {beat.licenses.length}{" "}
            {beat.licenses.length === 1
              ? t("availableLicenseSingular")
              : t("availableLicensesPlural")}
          </span>
          <div className="flex shrink-0 items-center gap-3">
            {firstLicense && <OfferTrigger beat={beat} license={firstLicense} />}
            <button
              type="button"
              onClick={() => setShowLicenses((current) => !current)}
              className={`font-bold uppercase tracking-[0.12em] text-white/75 transition hover:text-white ${compact ? "text-[10px]" : "text-xs text-[var(--store-primary,#d8fa6d)] tracking-[0.14em]"}`}
            >
              {showLicenses ? t("hide") : t("seeLicenses")}
            </button>
          </div>
        </div>
        {beat.freeDownloadEnabled && (
          <button
            type="button"
            onClick={() => setFreeDownloadOpen(true)}
            className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl border border-[rgb(var(--store-primary-rgb)/0.4)] px-4 py-3 text-xs font-bold text-[var(--store-primary,#d8fa6d)] transition hover:bg-[var(--store-primary,#d8fa6d)] hover:text-[#0b0d0b]"
          >
            <Download size={15} />
            {beat.freeDownloadMode === "COMMERCIAL"
              ? t("freeCommercialLicense")
              : t("freePracticeDownload")}
          </button>
        )}
        {showLicenses && (
          <div className="mt-4 space-y-2">
            {beat.licenses.map((license) => (
              <LicenseOption
                key={license.id}
                beat={beat}
                license={license}
                contactEmail={contactEmail}
                paypalEmail={paypalEmail}
                paymentMethods={paymentMethods}
                onAddToCart={onAddToCart}
              />
            ))}
          </div>
        )}
        {freeDownloadOpen && (
          <FreeDownloadModal
            beat={beat}
            onClose={() => setFreeDownloadOpen(false)}
          />
        )}
        <BeatComments beatId={beat.id} />
      </div>
    </article>
  );
}

export function OfferTrigger({
  beat,
  license,
  iconOnly = false,
}: {
  beat: PublicBeat;
  license: PublicLicense;
  iconOnly?: boolean;
}) {
  const { t } = useLanguage();
  const [offerOpen, setOfferOpen] = useState(false);
  if (!isReadyProd)
    return (
      <LaunchDisabledAction
        label={t("negotiate")}
        wrapperClassName={iconOnly ? "flex w-24 shrink-0 flex-col items-stretch" : ""}
        className={iconOnly ? "flex min-h-10 w-full items-center justify-center rounded-xl bg-[#151515] px-2 text-[11px] font-bold text-white" : "inline-flex items-center gap-1.5 rounded-full px-3 py-2 font-bold uppercase tracking-[0.12em] text-white/75"}
        noteClassName={iconOnly ? "mt-2 w-full text-center text-[10px] leading-4 text-white/50" : "mt-2 text-[10px] leading-4 text-white/45"}
      />
    );
  return (
    <>
      <button
        type="button"
        title={iconOnly ? t("negotiate") : undefined}
        aria-label={iconOnly ? `${t("negotiate")} ${beat.title}` : undefined}
        onClick={() => setOfferOpen(true)}
        className={iconOnly
          ? "flex h-10 w-10 shrink-0 items-center justify-center bg-[#151515] text-white transition hover:bg-[var(--store-primary,#d8fa6d)] hover:text-[var(--store-on-primary,#0b0d0b)] sm:h-11 sm:w-11"
          : "inline-flex items-center gap-1.5 font-bold uppercase tracking-[0.12em] text-white/75 transition hover:text-[var(--store-primary,#d8fa6d)]"}
      >
        <MessageCircle size={iconOnly ? 17 : 14} />
        {!iconOnly && t("negotiate")}
      </button>
      {offerOpen && <OfferModal beat={beat} license={license} onClose={() => setOfferOpen(false)} />}
    </>
  );
}

function LicenseOption({
  beat,
  license,
  contactEmail,
  paypalEmail,
  paymentMethods,
  onAddToCart,
}: {
  beat: PublicBeat;
  license: PublicLicense;
  contactEmail: string | null;
  paypalEmail?: string | null;
  paymentMethods: PublicProducerStore["producer"]["paymentMethods"];
  onAddToCart: (license: PublicLicense) => void;
}) {
  const { t, language } = useLanguage();
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [offerOpen, setOfferOpen] = useState(false);
  return (
    <>
      <div className="rounded-xl bg-white/[0.05] p-3 text-xs sm:p-4">
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex min-w-[8rem] flex-[1_1_12rem] items-center justify-between gap-3">
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-white/75">
                <span className="break-words font-semibold">{license.name}</span>
                {license.exclusive && (
                  <span className="rounded-full bg-[rgb(var(--store-primary-rgb)/0.2)] px-2 py-1 text-[10px] font-bold uppercase tracking-wider text-[var(--store-primary,#a5d94a)]">
                    {t("exclusive")}
                  </span>
                )}
              </div>
              <span className="mt-1 block text-[11px] text-white/40">
                {license.deliveryFormat}
              </span>
            </div>
            <span className="shrink-0 font-semibold text-[var(--store-primary,#d8fa6d)]">
              {formatPrice(license.priceCents, language)}
            </span>
          </div>
          <fieldset
            disabled={!isReadyProd}
            title={!isReadyProd ? t("paymentsUnavailableUntilLaunch") : undefined}
            className="flex min-w-0 flex-[2_1_24rem] flex-wrap items-center gap-2 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <button
              type="button"
              onClick={() => onAddToCart(license)}
              className="min-h-10 min-w-[7.5rem] flex-[1_1_7.5rem] rounded-full border border-[rgb(var(--store-primary-rgb)/0.5)] px-2 py-1.5 font-bold text-[var(--store-primary,#d8fa6d)] transition hover:bg-[var(--store-primary,#d8fa6d)] hover:text-[#0b0d0b] sm:px-3 whitespace-nowrap"
            >
              {t("add")}
            </button>
            <button
              type="button"
              onClick={() => setCheckoutOpen(true)}
              className="min-h-10 min-w-[7.5rem] flex-[1_1_7.5rem] rounded-full bg-[var(--store-primary,#d8fa6d)] px-2 py-1.5 font-bold text-[var(--store-on-primary,#0b0d0b)] transition hover:bg-white hover:text-[#0b0d0b] sm:px-3 whitespace-nowrap"
            >
              {t("buy")}
            </button>
            <button
              type="button"
              onClick={() => setOfferOpen(true)}
              className="min-h-10 min-w-[11rem] flex-[1.5_1_11rem] rounded-full border border-white/20 px-3 py-1.5 text-center font-bold text-white/70 transition hover:border-[var(--store-primary,#d8fa6d)] hover:text-[var(--store-primary,#d8fa6d)]"
            >
              <MessageCircle className="mr-1 inline" size={13} />
              {t("makeAnOffer")}
            </button>
          </fieldset>
      </div>
        {!isReadyProd && <p className="mt-2 w-full text-xs leading-5 text-white/50">{t("paymentsUnavailableUntilLaunch")}</p>}
      </div>
      <div className="mt-3 grid grid-cols-2 gap-2 text-[11px] text-white/50 xl:grid-cols-4">
        <span className="min-w-0 break-normal rounded-lg bg-black/10 px-3 py-2 leading-snug">
          {t("streams")}:{" "}
          <strong className="text-white/80">
            {formatLimit(license.maxStreams, t("unlimited"), language)}
          </strong>
        </span>
        <span className="min-w-0 break-normal rounded-lg bg-black/10 px-3 py-2 leading-snug">
          {t("copies")}:{" "}
          <strong className="text-white/80">
            {formatLimit(license.maxDownloads, t("unlimited"), language)}
          </strong>
        </span>
        <span className="min-w-0 break-normal rounded-lg bg-black/10 px-3 py-2 leading-snug">
          {t("videos")}:{" "}
          <strong className="text-white/80">
            {formatLimit(license.maxVideos, t("unlimited"), language)}
          </strong>
        </span>
        <span className="min-w-0 break-words rounded-lg bg-black/10 px-3 py-2 leading-snug">
          {license.commercialUse ? t("commercialUse") : t("nonCommercialUse")}
        </span>
      </div>
      {(license.terms || license.requiresCredit) && (
        <div className="mt-3 px-3 text-[11px] text-white/45">
          {license.requiresCredit && <p className="rounded-lg border border-[rgb(var(--store-primary-rgb)/0.15)] bg-[rgb(var(--store-primary-rgb)/0.04)] px-3 py-2 text-[var(--store-primary,#d8fa6d)]">{t("creditProducer")}</p>}
          {license.terms && <details className="mt-2"><summary className="cursor-pointer text-white/60 hover:text-white">{t("terms")}</summary><p className="mt-2 whitespace-pre-wrap leading-5">{license.terms}</p></details>}
        </div>
      )}
      {checkoutOpen && (
        <CheckoutModal
          beat={beat}
          license={license}
          contactEmail={contactEmail}
          paypalEmail={paypalEmail}
          paymentMethods={paymentMethods}
          onClose={() => setCheckoutOpen(false)}
        />
      )}
      {offerOpen && <OfferModal beat={beat} license={license} onClose={() => setOfferOpen(false)} />}
    </>
  );
}

const MAX_OFFER_EXPIRATION_DAYS = 30;

function toDateTimeLocalValue(date: Date) {
  const localDate = new Date(date.getTime() - date.getTimezoneOffset() * 60_000);
  return localDate.toISOString().slice(0, 16);
}

function OfferModal({
  beat,
  license,
  onClose,
}: {
  beat: PublicBeat;
  license: PublicLicense;
  onClose: () => void;
}) {
  const { t, language } = useLanguage();
  const [authChecked, setAuthChecked] = useState(false);
  const [authenticated, setAuthenticated] = useState(false);
  const [amount, setAmount] = useState(String(Math.max(1, Math.round(license.priceCents / 100))));
  const [message, setMessage] = useState("");
  const [expiresAt, setExpiresAt] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [sent, setSent] = useState(false);
  const [formError, setFormError] = useState("");
  const now = Date.now();
  const maxExpiresAtMs = now + MAX_OFFER_EXPIRATION_DAYS * 24 * 60 * 60 * 1000;
  const selectedExpiresAtMs = expiresAt ? new Date(expiresAt).getTime() : null;
  const invalidExpiration = selectedExpiresAtMs !== null && (
    !Number.isFinite(selectedExpiresAtMs) ||
    selectedExpiresAtMs <= now ||
    selectedExpiresAtMs > maxExpiresAtMs
  );
  const minExpiration = toDateTimeLocalValue(new Date(Math.ceil(now / 60_000) * 60_000));
  const maxExpiration = toDateTimeLocalValue(new Date(Math.floor(maxExpiresAtMs / 60_000) * 60_000));
  const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001/api/v1";
  const backofficeUrl = process.env.NEXT_PUBLIC_BACKOFFICE_URL || "http://localhost:5173";

  useEffect(() => {
    fetch(`${apiUrl}/auth/me`, { credentials: "include" })
      .then((response) => setAuthenticated(response.ok))
      .catch(() => setAuthenticated(false))
      .finally(() => setAuthChecked(true));
  }, [apiUrl]);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (invalidExpiration) {
      const message = t("offerExpirationRange");
      setFormError(message);
      toast.error(message);
      return;
    }
    setFormError("");
    setSubmitting(true);
    try {
      const response = await fetch(`${apiUrl}/offers`, {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          beatId: beat.id,
          licenseId: license.id,
          amountCents: Math.round(Number(amount) * 100),
          ...(message.trim() ? { message: message.trim() } : {}),
          ...(expiresAt ? { expiresAt: new Date(expiresAt).toISOString() } : {}),
        }),
      });
      const data = await response.json().catch(() => ({}));
      const serverMessage = data?.error?.message ?? data?.message;
      const readableServerMessage = Array.isArray(serverMessage)
        ? serverMessage.join(" ")
        : typeof serverMessage === "string"
          ? serverMessage
          : null;
      if (!response.ok) throw new Error(readableServerMessage || t("offerSendError"));
      setSent(true);
      toast.success(t("offerSentToProducer"));
    } catch (error) {
      const message = error instanceof Error ? error.message : t("offerSendError");
      setFormError(message);
      toast.error(message);
    } finally {
      setSubmitting(false);
    }
  }

  return createPortal(<div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm" role="dialog" aria-modal="true" aria-label={`${t("makeOfferFor")} ${beat.title}`}>
    <div className="w-full max-w-lg rounded-3xl border border-white/10 bg-[#151b16] p-6 text-white shadow-2xl sm:p-8">
      <div className="flex items-start justify-between gap-4"><div><p className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--store-primary,#d8fa6d)]">{t("privateNegotiation")}</p><h3 className="mt-2 text-2xl font-black">{t("makeAnOffer")}</h3><p className="mt-2 text-sm text-white/50">{beat.title} · {license.name}</p></div><button type="button" onClick={onClose} className="rounded-full p-2 text-white/50 hover:bg-white/10 hover:text-white" aria-label={t("close")}><X size={20} /></button></div>
      {!authChecked ? <div className="py-12 text-center text-sm text-white/55"><Loader2 className="mx-auto mb-3 animate-spin" size={20} />{t("checkingSession")}</div> : !authenticated ? <div className="mt-8 rounded-2xl border border-[rgb(var(--store-primary-rgb)/0.2)] bg-[rgb(var(--store-primary-rgb)/0.06)] p-5"><p className="font-bold">{t("loginRequired")}</p><p className="mt-2 text-sm leading-6 text-white/55">{t("offerAccountHint")}</p><Link href="/login" className="mt-4 inline-flex rounded-full bg-[var(--store-primary,#d8fa6d)] px-4 py-2.5 text-sm font-bold text-[var(--store-on-primary,#0b0d0b)]">{t("signIn")}</Link></div> : sent ? <div className="mt-8 rounded-2xl border border-[rgb(var(--store-primary-rgb)/0.3)] bg-[rgb(var(--store-primary-rgb)/0.1)] p-6 text-center"><CheckCircle2 className="mx-auto text-[var(--store-primary,#d8fa6d)]" size={38} /><h4 className="mt-3 text-xl font-bold">{t("offerSent")}</h4><p className="mt-2 text-sm leading-6 text-white/55">{t("offerConversationBackofficeHint")}</p><div className="mt-5 flex flex-wrap justify-center gap-2"><Link href={backofficeUrl + "/offers"} className="rounded-full bg-[var(--store-primary,#d8fa6d)] px-4 py-2.5 text-sm font-bold text-[var(--store-on-primary,#0b0d0b)]">{t("viewNegotiation")}</Link><button type="button" onClick={onClose} className="rounded-full border border-white/20 px-4 py-2.5 text-sm font-bold text-white">{t("close")}</button></div></div> : <form onSubmit={submit} className="mt-7 space-y-5"><div className="rounded-xl bg-white/[0.05] p-4 text-sm text-white/65">{t("publishedPrice")}: <strong className="text-white">{formatPrice(license.priceCents, language)}</strong></div><label className="block"><span className="mb-2 block text-sm font-semibold text-white/70">{t("yourOfferArs")}</span><input required min="1" step="1" type="number" value={amount} onChange={(event) => setAmount(event.target.value)} className="w-full rounded-xl border border-white/15 bg-white/[0.06] px-4 py-3 text-white outline-none focus:border-[var(--store-primary,#d8fa6d)]" /></label><label className="block"><span className="mb-2 block text-sm font-semibold text-white/70">{t("messageLabel")} <span className="font-normal text-white/35">{t("optional")}</span></span><textarea maxLength={1000} value={message} onChange={(event) => setMessage(event.target.value)} placeholder={t("offerMessagePlaceholder")} className="min-h-24 w-full resize-y rounded-xl border border-white/15 bg-white/[0.06] px-4 py-3 text-sm text-white outline-none placeholder:text-white/25 focus:border-[var(--store-primary,#d8fa6d)]" /></label><label className="block"><span className="mb-2 block text-sm font-semibold text-white/70">{t("expiresAt")} <span className="font-normal text-white/35">{t("optionalMaxDays")}</span></span><input type="datetime-local" min={minExpiration} max={maxExpiration} value={expiresAt} onChange={(event) => { setExpiresAt(event.target.value); setFormError(""); }} aria-invalid={invalidExpiration} className={`w-full rounded-xl border bg-white/[0.06] px-4 py-3 text-white outline-none focus:border-[var(--store-primary,#d8fa6d)] ${invalidExpiration ? "border-[#ff846c]" : "border-white/15"}`} />{invalidExpiration && <span className="mt-2 block text-sm text-[#ffb2a3]" role="alert">{t("offerExpirationRange")}</span>}</label>{formError && <p className="rounded-xl border border-[#ff846c]/30 bg-[#ff846c]/10 px-4 py-3 text-sm leading-5 text-[#ffb2a3]" role="alert" aria-live="polite">{formError}</p>}<button type="submit" disabled={submitting || invalidExpiration} className="flex w-full items-center justify-center rounded-full bg-[var(--store-primary,#d8fa6d)] px-5 py-3.5 text-sm font-bold text-[var(--store-on-primary,#0b0d0b)] disabled:opacity-60">{submitting ? t("sending") : t("sendOffer")}</button></form>}
    </div>
  </div>, document.body);
}

function FreeDownloadModal({
  beat,
  onClose,
}: {
  beat: PublicBeat;
  onClose: () => void;
}) {
  const { t, language } = useLanguage();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const isCommercial = beat.freeDownloadMode === "COMMERCIAL";

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitting(true);
    try {
      const result = await requestFreeDownload(beat.id, name, email);
      setMessage(result.message);
      if (result.downloadUrl) window.location.href = result.downloadUrl;
    } catch (error) {
      toast.error(
        error instanceof Error
          ? error.message
          : t("downloadError",),
      );
    } finally {
      setSubmitting(false);
    }
  }

  return createPortal(
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label={`${t("beatDownloadAria")} ${beat.title}`}
    >
      <div className="w-full max-w-md rounded-3xl border border-white/10 bg-[#151b16] p-6 shadow-2xl sm:p-8">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--store-primary,#d8fa6d)]">
              {isCommercial
                ? t("freeCommercialLicense")
                : t("freePracticeDownload")}
            </p>
            <h3 className="mt-2 text-2xl font-black text-white">
              {beat.title}
            </h3>
            <p className="mt-2 text-sm leading-6 text-white/50">
              {isCommercial
                ? t("freeCommercialDownloadHint")
                : t("freePracticeDownloadHint")}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-full p-2 text-white/50 hover:bg-white/10 hover:text-white"
            aria-label={t("close")}
          >
            <X size={20} />
          </button>
        </div>
        <div className="mt-5 rounded-2xl border border-white/10 bg-white/[0.04] p-4 text-xs leading-5 text-white/60">
          {isCommercial && beat.freeDownloadLicense ? (
            <>
              <p className="font-bold text-[var(--store-primary,#d8fa6d)]">{t("rightsIncluded")}</p>
              <p className="mt-1">
                {t("commercialUse")} {t("nonExclusiveUse").toLowerCase()} ·{" "}
                {t("streams")}:{" "}
                {formatLimit(
                  beat.freeDownloadLicense.maxStreams,
                  t("unlimited"),
                  language,
                )}{" "}
                · {t("copies")}:{" "}
                {formatLimit(
                  beat.freeDownloadLicense.maxDownloads,
                  t("unlimited"),
                  language,
                )}{" "}
                · {t("videos")}:{" "}
                {formatLimit(
                  beat.freeDownloadLicense.maxVideos,
                  t("unlimited"),
                  language,
                )}
                .
              </p>
            </>
          ) : (
            <>
              <p className="font-bold text-[var(--store-primary,#a5d94a)]">{t("personalUse")}</p>
              <p className="mt-1">{t("personalUseFullHint")}</p>
            </>
          )}
        </div>
        {message ? (
          <div className="mt-6 rounded-2xl border border-[rgb(var(--store-primary-rgb)/0.3)] bg-[rgb(var(--store-primary-rgb)/0.1)] p-5 text-sm leading-6 text-white/70">
            {message}
            <button
              type="button"
              onClick={onClose}
              className="mt-4 block rounded-full bg-[var(--store-primary,#d8fa6d)] px-4 py-2 font-bold text-[var(--store-on-primary,#0b0d0b)]"
            >
              {t("close")}
            </button>
          </div>
        ) : (
          <form className="mt-6 space-y-4" onSubmit={submit}>
            <label
              className="block text-sm font-semibold text-white/70"
              htmlFor="free-download-name"
            >
              {t("name")}
              <input
                id="free-download-name"
                required
                maxLength={120}
                value={name}
                onChange={(event) => setName(event.target.value)}
                className="mt-2 w-full rounded-xl border border-white/15 bg-white/[0.06] px-4 py-3 font-normal text-white outline-none placeholder:text-white/25 focus:border-[var(--store-primary,#d8fa6d)]"
                placeholder={t("displayNamePlaceholder")}
              />
            </label>
            <label
              className="block text-sm font-semibold text-white/70"
              htmlFor="free-download-email"
            >
              {t("email")}
              <input
                id="free-download-email"
                required
                type="email"
                maxLength={320}
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                className="mt-2 w-full rounded-xl border border-white/15 bg-white/[0.06] px-4 py-3 font-normal text-white outline-none placeholder:text-white/25 focus:border-[var(--store-primary,#d8fa6d)]"
                placeholder={t("emailPlaceholder")}
              />
            </label>
            <button
              type="submit"
              disabled={submitting}
              className="flex w-full items-center justify-center gap-2 rounded-full bg-[var(--store-primary,#d8fa6d)] px-5 py-3.5 text-sm font-bold text-[var(--store-on-primary,#0b0d0b)] disabled:opacity-60"
            >
              {submitting ? (
                <Loader2 className="animate-spin" size={16} />
              ) : (
                <Download size={16} />
              )}{" "}
              {submitting ? t("prepare") : t("download")}
            </button>
          </form>
        )}
      </div>
    </div>,
    document.body,
  );
}

function CartModal({
  items,
  contactEmail,
  paypalEmail,
  paymentMethods,
  onRemove,
  onClose,
}: {
  items: StoreCartItem[];
  contactEmail: string | null;
  paypalEmail?: string | null;
  paymentMethods: PublicProducerStore["producer"]["paymentMethods"];
  onRemove: (beatId: string) => void;
  onClose: () => void;
}) {
  const { t, language } = useLanguage();
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const totalCents = items.reduce((sum, item) => sum + item.priceCents, 0);

  return (
    <>
      {createPortal(
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm" role="dialog" aria-modal="true" aria-label={t("cart")}>
      <div className="max-h-[92vh] w-full max-w-xl overflow-y-auto rounded-3xl border border-white/10 bg-[#151b16] p-6 shadow-2xl sm:p-8">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--store-primary,#d8fa6d)]">{t("secureCheckout")}</p>
            <h3 className="mt-2 text-3xl font-black text-white">{t("cart")}</h3>
            <p className="mt-2 text-sm text-white/45">{t("changeCartLicenseHint")}</p>
          </div>
          <button type="button" onClick={onClose} className="rounded-full p-2 text-white/50 transition hover:bg-white/10 hover:text-white" aria-label={t("close")}>
            <X size={20} />
          </button>
        </div>
        {items.length === 0 ? (
          <div className="mt-8 rounded-2xl border border-dashed border-white/15 p-8 text-center text-sm text-white/50">{t("emptyCart")}</div>
        ) : (
          <>
            <div className="mt-6 space-y-3">
              {items.map((item) => (
                <div key={`${item.beatId}-${item.licenseId}`} className="flex items-center justify-between gap-4 rounded-2xl border border-white/10 bg-white/[0.04] p-4">
                  <div className="min-w-0">
                    <p className="truncate font-bold text-white">{item.title}</p>
                    <p className="mt-1 text-xs text-white/45">{item.licenseName} · {item.deliveryFormat}{item.exclusive ? ` · ${t("exclusive")}` : ""}</p>
                  </div>
                  <div className="flex shrink-0 items-center gap-3">
                    <span className="font-bold text-[var(--store-primary,#d8fa6d)]">{formatPrice(item.priceCents, language)}</span>
                    <button type="button" onClick={() => onRemove(item.beatId)} className="rounded-full p-2 text-white/40 hover:bg-white/10 hover:text-[var(--store-primary,#a5d94a)]" aria-label={`${t("remove")} ${item.title}`}>
                      <X size={15} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-5">
              <span className="text-sm text-white/50">{t("subtotal")}</span>
              <span className="text-2xl font-black text-white">{formatPrice(totalCents, language)}</span>
            </div>
            {isReadyProd ? <button type="button" onClick={() => setCheckoutOpen(true)} className="mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-[var(--store-primary,#d8fa6d)] px-5 py-3.5 text-sm font-bold text-[var(--store-on-primary,#0b0d0b)] transition hover:bg-white hover:text-[#0b0d0b]">
              <ShoppingCart size={16} /> {t("continueToPayment")}
            </button> : <LaunchDisabledAction label={t("continueToPayment")} wrapperClassName="mt-6" className="flex w-full items-center justify-center gap-2 rounded-full bg-[var(--store-primary,#d8fa6d)] px-5 py-3.5 text-sm font-bold text-[var(--store-on-primary,#0b0d0b)]" noteClassName="mt-2 text-xs leading-5 text-white/50" />}
          </>
        )}
      </div>
    </div>,
    document.body,
      )}
      {checkoutOpen && items.length > 0 && (
        <CheckoutModal
          cartItems={items}
          contactEmail={contactEmail}
          paypalEmail={paypalEmail}
          paymentMethods={paymentMethods}
          onClose={() => {
            setCheckoutOpen(false);
            onClose();
          }}
        />
      )}
    </>
  );
}

function ServiceRequestModal({
  service,
  contactEmail,
  paypalEmail,
  paymentMethods,
  onClose,
}: {
  service: PublicServiceOffering;
  contactEmail: string | null;
  paypalEmail?: string | null;
  paymentMethods: PublicProducerStore["producer"]["paymentMethods"];
  onClose: () => void;
}) {
  const { t, language } = useLanguage();
  const [email, setEmail] = useState("");
  const [brief, setBrief] = useState("");
  const [reference, setReference] = useState<File | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [order, setOrder] = useState<{ id: string; title: string; priceCents: number } | null>(null);
  const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001/api/v1";

  async function uploadReference(file: File) {
    const kind = file.type.startsWith("audio/") ? "AUDIO" : "DOCUMENT";
    const intent = await fetch(`${apiUrl}/files/upload-intents`, { method: "POST", credentials: "include", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ originalName: file.name, contentType: file.type || "application/octet-stream", sizeBytes: file.size, kind }) });
    const data = await intent.json();
    if (!intent.ok) throw new Error(apiErrorMessage(data, t));
    const upload = await fetch(data.uploadUrl, { method: "PUT", headers: { "Content-Type": file.type || "application/octet-stream" }, body: file });
    if (!upload.ok) throw new Error(apiErrorMessage(null, t));
    const completed = await fetch(`${apiUrl}/files/${data.file.id}/complete`, { method: "POST", credentials: "include" });
    let asset = await completed.json();
    if (!completed.ok) throw new Error(apiErrorMessage(asset, t));
    for (let attempt = 0; attempt < 240 && asset.status !== "READY"; attempt += 1) {
      await new Promise((resolve) => setTimeout(resolve, 1500));
      const statusResponse = await fetch(`${apiUrl}/files/${data.file.id}`, { credentials: "include" });
      asset = await statusResponse.json();
      if (!statusResponse.ok) throw new Error(apiErrorMessage(asset, t));
    }
    if (asset.status !== "READY") throw new Error(apiErrorMessage(null, t));
    return asset.id as string;
  }

  async function submit(event: FormEvent) {
    event.preventDefault();
    if (!email.trim() || !brief.trim()) { toast.error(t("serviceOrderRequired")); return; }
    setSubmitting(true);
    try {
      const referenceAssetIds = reference ? [await uploadReference(reference)] : [];
      const response = await fetch(`${apiUrl}/service-orders`, { method: "POST", credentials: "include", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ offeringId: service.id, buyerEmail: email.trim(), brief: brief.trim(), priceCents: service.priceCents, referenceAssetIds }) });
      const data = await response.json();
      if (!response.ok) throw new Error(apiErrorMessage(data, t));
      setOrder({ id: data.id, title: service.title, priceCents: data.agreedPriceCents ?? service.priceCents });
    } catch (error) {
      toast.error(error instanceof Error ? error.message : t("serviceOrderCreateError"));
    } finally { setSubmitting(false); }
  }

  if (order) return <CheckoutModal serviceOrder={order} contactEmail={contactEmail} paypalEmail={paypalEmail} paymentMethods={paymentMethods} onClose={onClose} />;
  return createPortal(<div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm" role="dialog" aria-modal="true" aria-label={`${t("requestServiceFor")} ${service.title}`}>
    <form onSubmit={submit} className="max-h-[92vh] w-full max-w-xl overflow-y-auto rounded-3xl border border-white/10 bg-[#151b16] p-6 shadow-2xl sm:p-8">
      <div className="flex items-start justify-between gap-4"><div><p className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--store-primary,#a5d94a)]">{t("customRequest")}</p><h3 className="mt-2 text-2xl font-black text-white">{service.title}</h3><p className="mt-2 text-sm text-white/50">{t("startingAt")} {formatPrice(service.priceCents, language)} · {t("deliveryInDays").replace("{days}", service.deliveryDays.toLocaleString(language))} · {service.revisionsIncluded.toLocaleString(language)} {t(service.revisionsIncluded === 1 ? "revisionSingular" : "revisionPlural")}</p></div><button type="button" onClick={onClose} className="rounded-full p-2 text-white/50 hover:bg-white/10" aria-label={t("close")}><X size={20} /></button></div>
      <label className="mt-6 block text-sm font-semibold text-white/70">{t("contactEmail")}<input required type="email" value={email} onChange={(event) => setEmail(event.target.value)} placeholder={t("emailPlaceholder")} className="mt-2 w-full rounded-xl border border-white/15 bg-white/[0.06] px-4 py-3 text-white outline-none placeholder:text-white/25 focus:border-[var(--store-primary,#a5d94a)]" /></label>
      <label className="mt-5 block text-sm font-semibold text-white/70">{t("briefing")}<textarea required value={brief} onChange={(event) => setBrief(event.target.value)} placeholder={t("briefingPlaceholder")} className="mt-2 min-h-36 w-full rounded-xl border border-white/15 bg-white/[0.06] px-4 py-3 text-white outline-none placeholder:text-white/25 focus:border-[var(--store-primary,#a5d94a)]" /></label>
      <label className="mt-5 block text-sm font-semibold text-white/70">{t("referenceFile")} <span className="font-normal text-white/35">{t("optional")}</span><input type="file" accept="audio/*,.pdf,.doc,.docx,.zip" onChange={(event) => setReference(event.target.files?.[0] ?? null)} className="mt-2 block w-full text-sm text-white/55 file:mr-3 file:rounded-full file:border-0 file:bg-white/10 file:px-4 file:py-2 file:text-xs file:font-bold file:text-white" /></label>
      <div className="mt-6 rounded-2xl border border-[rgb(var(--store-primary-rgb)/0.2)] bg-[rgb(var(--store-primary-rgb)/0.06)] p-4 text-sm leading-6 text-white/60">{t("serviceOrderInfo")}</div>
      <div className="mt-6 flex justify-end gap-3"><button type="button" onClick={onClose} className="rounded-full border border-white/15 px-5 py-3 text-sm font-bold text-white/70">{t("cancel")}</button><button disabled={submitting} className="flex items-center gap-2 rounded-full bg-[var(--store-primary,#a5d94a)] px-5 py-3 text-sm font-bold text-[var(--store-on-primary,#0b0d0b)]">{submitting && <Loader2 size={16} className="animate-spin" />}{t("createOrder")}</button></div>
    </form>
  </div>, document.body);
}

function CheckoutModal({
  beat,
  license,
  bundle,
  cartItems,
  digitalProduct,
  serviceOrder,
  contactEmail,
  paypalEmail,
  paymentMethods,
  onClose,
}: {
  beat?: PublicBeat;
  license?: PublicLicense;
  bundle?: PublicBundle;
  cartItems?: StoreCartItem[];
  digitalProduct?: PublicDigitalProduct;
  serviceOrder?: { id: string; title: string; priceCents: number };
  contactEmail: string | null;
  paypalEmail?: string | null;
  paymentMethods: PublicProducerStore["producer"]["paymentMethods"];
  onClose: () => void;
}) {
  const { t, language } = useLanguage();
  const [email, setEmail] = useState("");
  const error = null;
  const [couponCode, setCouponCode] = useState("");
  const [referralCode, setReferralCode] = useState("");
  const [quote, setQuote] = useState<{
    subtotalCents: number;
    discountCents: number;
    totalCents: number;
  } | null>(null);
  const [couponMessage, setCouponMessage] = useState<string | null>(null);
  const [result, setResult] = useState<{
    status: string;
    orderId?: string;
    serviceOrderId?: string;
    digitalProductPurchaseId?: string;
    purchaseAccessToken?: string;
  } | null>(null);
  const idempotencyKeyRef = useRef<{ scope: string; key: string } | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [rightsAccepted, setRightsAccepted] = useState(false);
  const [platformTermsAccepted, setPlatformTermsAccepted] = useState(false);
  const [digitalProductLicenseId, setDigitalProductLicenseId] = useState(digitalProduct?.licenses?.[0]?.id ?? "");
  const apiUrl =
    process.env.NEXT_PUBLIC_API_URL ||
    process.env.API_URL ||
    "http://localhost:3001/api/v1";
  const publicKey = process.env.NEXT_PUBLIC_MERCADOPAGO_PUBLIC_KEY;
  const selectedKitLicense = digitalProduct?.licenses?.find((item) => item.id === digitalProductLicenseId) ?? digitalProduct?.licenses?.[0];
  const baseAmountCents = cartItems?.reduce((sum, item) => sum + item.priceCents, 0) ?? bundle?.priceCents ?? selectedKitLicense?.priceCents ?? digitalProduct?.priceCents ?? serviceOrder?.priceCents ?? license?.priceCents ?? 0;
  const rightsItems = cartItems ?? (digitalProduct ? [{
    title: digitalProduct.title,
    licenseName: digitalProduct.licenseName,
    deliveryFormat: t("digitalFilesFormat"),
    maxStreams: null,
    maxDownloads: null,
    maxVideos: null,
    commercialUse: true,
    exclusive: false,
    requiresCredit: false,
    terms: null,
  }] : serviceOrder ? [{
    title: serviceOrder.title,
    licenseName: t("customServiceLicense"),
    deliveryFormat: t("privateServiceDelivery"),
    maxStreams: null, maxDownloads: null, maxVideos: null,
    commercialUse: true, exclusive: false, requiresCredit: false, terms: null,
  }] : license && beat ? [{
    title: beat.title,
    licenseName: license.name,
    deliveryFormat: license.deliveryFormat,
    maxStreams: license.maxStreams,
    maxDownloads: license.maxDownloads,
    maxVideos: license.maxVideos,
    commercialUse: license.commercialUse,
    exclusive: license.exclusive,
    requiresCredit: license.requiresCredit ?? true,
    terms: license.terms ?? null,
  }] : []);
  const digitalRightsItem = digitalProduct && selectedKitLicense ? {
    title: digitalProduct.title,
    licenseName: selectedKitLicense.name,
    deliveryFormat: selectedKitLicense.deliveryFormat,
    maxStreams: null,
    maxDownloads: null,
    maxVideos: null,
    commercialUse: selectedKitLicense.commercialUse,
    exclusive: false,
    requiresCredit: selectedKitLicense.requiresCredit,
    terms: `${selectedKitLicense.terms ?? ""}${selectedKitLicense.futureParticipation ? ` ${t("futureParticipationSummary").replace("{profit}", new Intl.NumberFormat(language).format(selectedKitLicense.profitShareBps / 100)).replace("{publishing}", new Intl.NumberFormat(language).format(selectedKitLicense.publishingShareBps / 100))}` : ` ${t("royaltyFreeSummary")}`}`,
  } : null;
  const checkoutRightsItems = digitalRightsItem ? [digitalRightsItem] : rightsItems;
  const apiContext = serviceOrder
    ? { serviceOrderId: serviceOrder.id }
    : digitalProduct
    ? { digitalProductId: digitalProduct.id, ...(selectedKitLicense ? { digitalProductLicenseId: selectedKitLicense.id } : {}) }
    : bundle
    ? { bundleId: bundle.id }
    : cartItems
      ? { items: cartItems.map((item) => ({ beatId: item.beatId, licenseId: item.licenseId })) }
      : { beatId: beat!.id, licenseId: license!.id };
  const idempotencyScope = JSON.stringify(apiContext);
  const idempotencyStorageKey = `mundo-sonoro:checkout:${idempotencyScope}:${email.trim().toLowerCase()}`;

  async function applyCoupon() {
    if (!couponCode.trim()) return;
    try {
      const response = await fetch(`${apiUrl}/payments/mercadopago/quote`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...apiContext, couponCode, ...(referralCode.trim() ? { referralCode: referralCode.trim() } : {}) }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(apiErrorMessage(data, t));
      setQuote(data);
      setCouponMessage(
        t("discountApplied").replace(
          "{amount}",
          formatPrice(data.discountCents, language),
        ),
      );
    } catch (caught) {
      setQuote(null);
      setCouponMessage(
        caught instanceof Error ? caught.message : t("invalidCoupon"),
      );
    }
  }

  async function submitPayment(formData: {
    token: string;
    issuer_id?: string;
    payment_method_id: string;
    installments: number;
  }) {
    if (!email.trim()) {
      toast.error(t("emailRequired"));
      return;
    }
    if (!rightsAccepted) {
      toast.error(t("acceptLicenseBeforePaying"));
      return;
    }
    if (!platformTermsAccepted) {
      toast.error(t("acceptLegalBeforePaying"));
      return;
    }
    setSubmitting(true);
    try {
      let persistedKey: string | null = null;
      try { persistedKey = sessionStorage.getItem(idempotencyStorageKey); } catch { /* Use the in-memory key. */ }
      const idempotencyKey =
        idempotencyKeyRef.current?.scope === idempotencyScope
          ? idempotencyKeyRef.current.key
          : persistedKey ?? crypto.randomUUID();
      idempotencyKeyRef.current = { scope: idempotencyScope, key: idempotencyKey };
      try { sessionStorage.setItem(idempotencyStorageKey, idempotencyKey); } catch { /* In-memory retries remain protected. */ }
      const response = await fetch(`${apiUrl}/payments/mercadopago`, {
        method: "POST",
        credentials: "include",
        headers: {
          "Content-Type": "application/json",
          "Idempotency-Key": idempotencyKey,
        },
        body: JSON.stringify({
          ...apiContext,
          ...(couponCode.trim() ? { couponCode: couponCode.trim() } : {}),
          ...(referralCode.trim() ? { referralCode: referralCode.trim() } : {}),
          buyerEmail: email,
          language,
          acceptLicenseTerms: rightsAccepted,
          acceptPlatformTerms: platformTermsAccepted,
          token: formData.token,
          paymentMethodId: formData.payment_method_id,
          installments: formData.installments,
          issuerId: formData.issuer_id ? Number(formData.issuer_id) : undefined,
        }),
      });
      const data = await response.json();
      if ((response.status === 400 || (response.ok && ['approved', 'rejected', 'cancelled', 'refunded'].includes(data.status))) && idempotencyKeyRef.current?.key === idempotencyKey) {
        idempotencyKeyRef.current = null;
        try { sessionStorage.removeItem(idempotencyStorageKey); } catch { /* Nothing to clear. */ }
      }
      if (!response.ok) throw new Error(apiErrorMessage(data, t));
      const reference = data.orderId ?? data.serviceOrderId ?? data.digitalProductPurchaseId ?? "";
      toast.success(t("orderNumber").replace("{orderId}", reference));
      setResult({ status: data.status, orderId: data.orderId, serviceOrderId: data.serviceOrderId, digitalProductPurchaseId: data.digitalProductPurchaseId, purchaseAccessToken: data.purchaseAccessToken });
    } catch (caught) {
      toast.error(caught instanceof Error ? caught.message : t("paymentError"));
    } finally {
      setSubmitting(false);
    }
  }

  useEffect(() => {
    if (paymentMethods.mercadopago && !publicKey)
      toast.error(t("paymentSetup"));
  }, [paymentMethods.mercadopago, publicKey, t]);

  const normalizedResultStatus = result?.status.toLowerCase();
  const resultApproved = normalizedResultStatus === "approved";
  const resultPending = ["pending", "in_process"].includes(normalizedResultStatus ?? "");
  const resultStatusLabel = resultApproved
    ? t("paymentApprovedTitle")
    : resultPending
      ? t("paymentPendingTitle")
      : t("paymentFailedTitle");

  return createPortal(
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label={`${t("buy")} ${serviceOrder?.title ?? digitalProduct?.title ?? bundle?.name ?? beat?.title ?? "beats seleccionados"}`}
    >
      <div className="max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-white/10 bg-[#151b16] p-6 shadow-2xl sm:p-8">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--store-primary,#d8fa6d)]">
              {t("secureCheckout")}
            </p>
            <h3 className="mt-2 text-2xl font-black text-white">
              {serviceOrder ? serviceOrder.title : digitalProduct ? digitalProduct.title : bundle ? bundle.name : cartItems ? t("selectedBeats").replace("{count}", cartItems.length.toLocaleString(language)) : `${license?.name} · ${beat?.title}`}
            </h3>
            <p className="mt-2 text-sm text-white/45">
              {t("total",)}:{" "}
              <span className="font-semibold text-white">
                {formatPrice(quote?.totalCents ?? baseAmountCents, language)}
              </span>
            </p>
            {quote && (
              <p className="mt-1 text-xs text-[var(--store-primary,#d8fa6d)]">
                {t("discountApplied").replace(
                  "{amount}",
                  formatPrice(quote.discountCents, language),
                )}
              </p>
            )}
            {digitalProduct && digitalProduct.licenses?.length > 0 && (
              <label className="mt-4 block text-left text-xs font-semibold uppercase tracking-widest text-white/45">
                {t("kitLicense")}
                <select value={digitalProductLicenseId} onChange={(event) => setDigitalProductLicenseId(event.target.value)} className="mt-2 w-full rounded-xl border border-white/15 bg-white/[0.06] px-3 py-3 text-sm normal-case tracking-normal text-white outline-none focus:border-[var(--store-primary,#d8fa6d)]">
                  {digitalProduct.licenses.filter((item) => item.enabled).map((item) => <option key={item.id} value={item.id}>{item.name} · {formatPrice(item.priceCents, language)} · {item.futureParticipation ? t("futureParticipation") : t("royaltyFree")}</option>)}
                </select>
              </label>
            )}
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-full p-2 text-white/50 transition hover:bg-white/10 hover:text-white"
            aria-label={t("close")}
          >
            <X size={20} />
          </button>
        </div>
        {result ? (
          <div className={`mt-8 rounded-2xl border p-6 text-center ${resultApproved ? "border-[rgb(var(--store-primary-rgb)/0.3)] bg-[rgb(var(--store-primary-rgb)/0.1)]" : resultPending ? "border-amber-300/30 bg-amber-300/10" : "border-[#ff846c]/30 bg-[#ff846c]/10"}`}
          >
            {resultApproved ? (
              <CheckCircle2 className="mx-auto text-[var(--store-primary,#d8fa6d)]" size={40} />
            ) : resultPending ? (
              <Clock3 className="mx-auto text-amber-300" size={40} />
            ) : (
              <CircleX className="mx-auto text-[#ff846c]" size={40} />
            )}
            <h4 className="mt-4 text-xl font-bold text-white">
              {resultStatusLabel}
            </h4>
            <p className="mt-2 text-sm text-white/55">
              {t("paymentStatus")
                .replace("{status}", resultStatusLabel)
                .replace("{orderId}", result.orderId ?? result.serviceOrderId ?? result.digitalProductPurchaseId ?? "")}
            </p>
            {result.digitalProductPurchaseId && (
              <button type="button" className="mt-4 rounded-full border border-[rgb(var(--store-primary-rgb)/0.5)] px-4 py-2 text-sm font-bold text-[var(--store-primary,#d8fa6d)]" onClick={async () => {
                const api = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001/api/v1";
                const response = await fetch(`${api}/digital-purchases/${result.digitalProductPurchaseId}/downloads`, { credentials: "include", headers: result.purchaseAccessToken ? { "x-purchase-access-token": result.purchaseAccessToken } : undefined });
                const data = await response.json();
                (data.files ?? []).filter((file: { downloadUrl?: string | null }) => file.downloadUrl).forEach((file: { downloadUrl: string }) => window.open(file.downloadUrl, "_blank", "noopener,noreferrer"));
              }}>{t("downloadKit")}</button>
            )}
            <button
              type="button"
              onClick={onClose}
              className="mt-6 rounded-full bg-[var(--store-primary,#d8fa6d)] px-5 py-2.5 text-sm font-bold text-[var(--store-on-primary,#0b0d0b)]"
            >
              {t("close")}
            </button>
          </div>
        ) : (
          <div className="mt-6">
            <label
              className="mb-2 block text-sm font-semibold text-white/70"
              htmlFor="buyer-email"
            >
              {t("confirmationEmail")}
            </label>
            <input
              id="buyer-email"
              type="email"
              required
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder={t("emailPlaceholder")}
              className="mb-5 w-full rounded-xl border border-white/15 bg-white/[0.06] px-4 py-3 text-white outline-none placeholder:text-white/25 focus:border-[var(--store-primary,#d8fa6d)]"
            />
            <div className="mb-5 flex gap-2">
              <input
                value={couponCode}
                onChange={(event) =>
                  setCouponCode(event.target.value.toUpperCase())
                }
                placeholder={t("couponPlaceholder")}
                className="min-w-0 flex-1 rounded-xl border border-white/15 bg-white/[0.06] px-4 py-3 text-sm uppercase text-white outline-none placeholder:normal-case placeholder:text-white/25 focus:border-[var(--store-primary,#d8fa6d)]"
              />
              <button
                type="button"
                onClick={() => void applyCoupon()}
                className="rounded-xl border border-[rgb(var(--store-primary-rgb)/0.4)] px-4 text-xs font-bold text-[var(--store-primary,#d8fa6d)] hover:bg-[var(--store-primary,#d8fa6d)] hover:text-[#0b0d0b]"
              >
                {t("apply")}
              </button>
            </div>
            {couponMessage && (
              <p
                className={`-mt-3 mb-4 text-xs ${quote ? "text-[var(--store-primary,#d8fa6d)]" : "text-[#ffb2a3]"}`}
              >
                {couponMessage}
              </p>
            )}
            <label className="mb-2 mt-5 block text-sm font-semibold text-white/70" htmlFor="referral-code">
              {t("inviteCode")} <span className="font-normal text-white/40">{t("optional")}</span>
            </label>
            <input
              id="referral-code"
              value={referralCode}
              onChange={(event) => setReferralCode(event.target.value.toUpperCase())}
              placeholder="MSXXXXXXXX"
              className="mb-5 w-full rounded-xl border border-white/15 bg-white/[0.06] px-4 py-3 text-sm uppercase text-white outline-none placeholder:normal-case placeholder:text-white/25 focus:border-[var(--store-primary,#d8fa6d)]"
            />
            <div className="mb-5 rounded-2xl border border-[rgb(var(--store-primary-rgb)/0.25)] bg-[rgb(var(--store-primary-rgb)/0.06)] p-4">
              <p className="text-sm font-bold text-white">{t("rightsSummaryBeforePayment")}</p>
              <div className="mt-3 space-y-3 text-xs leading-5 text-white/65">
                {checkoutRightsItems.length > 0 ? checkoutRightsItems.map((item) => <div key={`${item.title}-${item.licenseName}`} className="rounded-xl border border-white/10 bg-black/10 p-3"><p className="font-semibold text-white">{item.title} · {item.licenseName}</p><p>{t("format")}: {item.deliveryFormat} · {t("commercialUse")}: {item.commercialUse ? t("yes") : t("no")} · {t("exclusive")}: {item.exclusive ? t("yes") : t("no")}</p><p>{t("limits")}: {formatLimit(item.maxStreams, t("unlimited"), language)} {t("streams")} · {formatLimit(item.maxDownloads, t("unlimited"), language)} {t("downloads")} · {formatLimit(item.maxVideos, t("unlimited"), language)} {t("videos")}.</p><p>{item.requiresCredit ? t("creditProducerRequired") : t("creditProducerNotRequired")}{item.terms ? ` ${t("termsLabel")}: ${item.terms}` : ""}</p></div>) : <p>{t("bundleLicenseTerms")}</p>}
                <p><strong className="text-white">{t("masterRights")}:</strong> {t("instrumentalLicenseScope")}</p>
                <p><strong className="text-white">{t("compositionRights")}:</strong> {t("compositionOwnership")}</p>
                <p><strong className="text-white">{t("publishingRights")}:</strong> {t("separatePublishingAgreement")}</p>
              </div>
              <label className="mt-4 flex cursor-pointer items-start gap-3 text-sm text-white/80"><input type="checkbox" checked={rightsAccepted} onChange={(event) => setRightsAccepted(event.target.checked)} className="mt-1 h-4 w-4 accent-[var(--store-primary,#d8fa6d)]" /><span>{t("acceptRightsSummary")}</span></label>
              <label className="mt-4 flex cursor-pointer items-start gap-3 text-sm text-white/80">
                <input type="checkbox" checked={platformTermsAccepted} onChange={(event) => setPlatformTermsAccepted(event.target.checked)} className="mt-1 h-4 w-4 accent-[var(--store-primary,#d8fa6d)]" />
                <span>{t("legalCheckoutConsent")} <Link href="/legal/terms" target="_blank" className="font-semibold text-[var(--store-primary,#d8fa6d)] hover:text-white">{t("legalTermsTitle")}</Link> {t("and")} <Link href="/legal/privacy" target="_blank" className="font-semibold text-[var(--store-primary,#d8fa6d)] hover:text-white">{t("legalPrivacyTitle")}</Link>.</span>
              </label>
            </div>
            {!paymentMethods.mercadopago && !paymentMethods.paypal ? (
              <div className="rounded-2xl border border-[rgb(var(--store-primary-rgb)/0.2)] bg-[rgb(var(--store-primary-rgb)/0.06)] p-5">
                <div className="flex items-start gap-3">
                  <Mail className="mt-0.5 shrink-0 text-[var(--store-primary,#d8fa6d)]" size={20} />
                  <div>
                    <h4 className="font-bold text-white">
                      {t("coordinatePurchase")}
                    </h4>
                    <p className="mt-2 text-sm leading-6 text-white/55">
                      {t("noPaymentMethodsHint")}
                    </p>
                    <a
                      href={`mailto:${contactEmail}?subject=${encodeURIComponent(`Consulta por ${bundle?.name ?? beat?.title ?? "beats seleccionados"} · ${license?.name ?? "Paquete"}`)}`}
                      className="mt-4 inline-flex items-center gap-2 rounded-full bg-[var(--store-primary,#d8fa6d)] px-4 py-2.5 text-sm font-bold text-[var(--store-on-primary,#0b0d0b)]"
                    >
                      <Mail size={15} />
                      {contactEmail}
                    </a>
                  </div>
                </div>
              </div>
            ) : (
              <div className="space-y-4">
                {paymentMethods.mercadopago ? (
                  publicKey ? (
                    <fieldset disabled={!rightsAccepted || !platformTermsAccepted} className={!rightsAccepted || !platformTermsAccepted ? "opacity-50" : ""}>
                      <CardPayment
                        initialization={{
                          amount: (quote?.totalCents ?? baseAmountCents) / 100,
                        }}
                        onSubmit={submitPayment}
                      />
                    </fieldset>
                  ) : (
                    <p className="rounded-xl bg-[rgb(var(--store-primary-rgb)/0.1)] p-4 text-sm text-[var(--store-primary,#a5d94a)]">
                      {t("paymentSetup")}
                    </p>
                  )
                ) : null}
                {paymentMethods.paypal && (
                  <div className="rounded-2xl border border-[#003087]/30 bg-[#003087]/[0.06] p-5">
                    <div className="flex items-start gap-3">
                      <span className="mt-0.5 flex h-5 w-5 items-center justify-center rounded bg-[#003087] text-[9px] font-black text-white">
                        PP
                      </span>
                      <div>
                        <h4 className="font-bold text-white">
                          {t("paypalAvailable")}
                        </h4>
                        <p className="mt-2 text-sm leading-6 text-white/55">
                          {t("paypalHint")}
                        </p>
                        {paypalEmail && (
                          <a
                            href={`mailto:${paypalEmail}?subject=${encodeURIComponent(`Pago PayPal · ${bundle?.name ?? beat?.title ?? "beats seleccionados"} · ${license?.name ?? "Paquete"}`)}`}
                            onClick={(event) => { if (!rightsAccepted) { event.preventDefault(); toast.error(t("acceptRightsBeforeContinue")); } }}
                            className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-[#9ebcff] hover:text-white"
                          >
                            {paypalEmail}
                            <ExternalLink size={14} />
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )}
            {submitting && (
              <div className="mt-4 flex items-center gap-2 text-sm text-white/55">
                <Loader2 size={16} className="animate-spin" />{" "}
                {t("processingPayment")}
              </div>
            )}
            {error && (
              <p className="mt-4 rounded-xl bg-[#ff846c]/10 p-4 text-sm text-[#ffb2a3]">
                {error}
              </p>
            )}
          </div>
        )}
      </div>
    </div>,
    document.body,
  );
}
