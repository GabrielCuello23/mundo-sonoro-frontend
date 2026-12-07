"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { ArrowLeft, ListFilter, Music2, Search } from "lucide-react";
import { useLanguage } from "@/components/i18n/language-provider";
import type { PublicCatalogBeat } from "@/components/landing/landing-page";

type Props = { beats: PublicCatalogBeat[] };

export function BeatsCatalog({ beats }: Props) {
  const { t, language } = useLanguage();
  const [query, setQuery] = useState("");
  const [genre, setGenre] = useState("");
  const [mood, setMood] = useState("");
  const [minBpm, setMinBpm] = useState("");
  const [maxBpm, setMaxBpm] = useState("");
  const [licenseType, setLicenseType] = useState("");
  const [price, setPrice] = useState("");
  const [fileType, setFileType] = useState("");
  const [verifiedOnly, setVerifiedOnly] = useState(false);
  const [sort, setSort] = useState("popular");

  const genres = useMemo(() => [...new Set(beats.map((beat) => beat.genre).filter((value): value is string => Boolean(value)))].sort(), [beats]);
  const moods = useMemo(() => [...new Set(beats.map((beat) => beat.mood).filter((value): value is string => Boolean(value)))].sort(), [beats]);
  const filtered = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    const results = beats.filter((beat) => {
      const searchText = [beat.title, beat.genre, beat.mood, beat.producer.displayName, beat.producer.username, ...beat.tags].join(" ").toLowerCase();
      return (!normalizedQuery || searchText.includes(normalizedQuery))
        && (!genre || beat.genre === genre)
        && (!mood || beat.mood === mood)
        && (!minBpm || (beat.bpm !== null && beat.bpm >= Number(minBpm)))
        && (!maxBpm || (beat.bpm !== null && beat.bpm <= Number(maxBpm)))
        && (!licenseType || beat.licenses.some((license) => license.enabled && license.type === licenseType))
        && (!price || (() => {
          const minPrice = beat.licenses.filter((license) => license.enabled).reduce((lowest, license) => Math.min(lowest, license.priceCents), Number.POSITIVE_INFINITY);
          if (price === "free") return beat.freeDownloadEnabled || minPrice === 0;
          if (price === "under-10k") return minPrice <= 1_000_000;
          if (price === "under-25k") return minPrice <= 2_500_000;
          return Number.isFinite(minPrice) && minPrice > 2_500_000;
        })())
        && (!fileType || beat.tags.some((tag) => tag.toLowerCase().includes(fileType)) || beat.licenses.some((license) => (license.deliveryFormat ?? "").toLowerCase().includes(fileType)))
        && (!verifiedOnly || Boolean(beat.producer.verified));
    });
    return results.sort((a, b) => {
      if (sort === "newest") return new Date(b.createdAt ?? 0).getTime() - new Date(a.createdAt ?? 0).getTime();
      if (sort === "oldest") return new Date(a.createdAt ?? 0).getTime() - new Date(b.createdAt ?? 0).getTime();
      if (sort === "title") return a.title.localeCompare(b.title, language);
      return b.likeCount - a.likeCount;
    });
  }, [beats, fileType, genre, language, licenseType, maxBpm, minBpm, mood, price, query, sort, verifiedOnly]);

  return (
    <main className="min-h-screen bg-[#0b0d0b] px-5 py-10 text-[#f4f3ec] sm:px-8 lg:px-12">
      <div className="mx-auto max-w-7xl">
        <Link href="/#explore" className="inline-flex items-center gap-2 text-sm font-semibold text-white/65 transition hover:text-[#d8fa6d]"><ArrowLeft size={16} />{t("backHome")}</Link>
        <header className="mt-10 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.24em] text-[#d8fa6d]">{t("completeCatalog")}</p>
            <h1 className="mt-3 text-4xl font-black tracking-[-0.05em] text-white sm:text-6xl">{t("allBeatsTitle")}</h1>
          </div>
          <p className="text-sm text-white/60">{filtered.length.toLocaleString(language)} {t("published")}</p>
        </header>

        <section aria-label={t("filters")} className="mt-8 rounded-3xl border border-white/10 bg-white/[0.035] p-4 sm:p-5">
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            <label className="flex items-center gap-3 rounded-xl bg-white/[0.06] px-4 py-3 text-white/60 sm:col-span-2">
              <Search size={17} /><span className="sr-only">{t("searchBeats")}</span>
              <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder={t("searchPlaceholder")} className="w-full bg-transparent text-sm text-white outline-none placeholder:text-white/50" />
            </label>
            <label className="sr-only" htmlFor="beat-genre">{t("beatType")}</label>
            <select id="beat-genre" value={genre} onChange={(event) => setGenre(event.target.value)} className="filter-select"><option value="">{t("allBeatTypes")}</option>{genres.map((value) => <option key={value} value={value}>{value}</option>)}</select>
            <label className="sr-only" htmlFor="beat-mood">{t("mood")}</label>
            <select id="beat-mood" value={mood} onChange={(event) => setMood(event.target.value)} className="filter-select"><option value="">{t("allMoods")}</option>{moods.map((value) => <option key={value} value={value}>{value}</option>)}</select>
            <label className="flex items-center gap-2 rounded-xl border border-white/10 px-3 py-2 text-xs text-white/60"><span>{t("minBpm")}</span><input aria-label={t("minBpm")} type="number" min="1" max="300" value={minBpm} onChange={(event) => setMinBpm(event.target.value)} className="w-full min-w-0 bg-transparent py-1 text-sm text-white outline-none" /></label>
            <label className="flex items-center gap-2 rounded-xl border border-white/10 px-3 py-2 text-xs text-white/60"><span>{t("maxBpm")}</span><input aria-label={t("maxBpm")} type="number" min="1" max="300" value={maxBpm} onChange={(event) => setMaxBpm(event.target.value)} className="w-full min-w-0 bg-transparent py-1 text-sm text-white outline-none" /></label>
            <label className="sr-only" htmlFor="beat-license">{t("licenseType")}</label>
            <label className="sr-only" htmlFor="beat-license">{t("licenseType")}</label>
            <select id="beat-license" value={licenseType} onChange={(event) => setLicenseType(event.target.value)} className="filter-select"><option value="">{t("allLicenses")}</option><option value="BASIC">{t("licenseBasic")}</option><option value="PREMIUM">{t("licensePremium")}</option><option value="UNLIMITED">{t("licenseUnlimited")}</option><option value="EXCLUSIVE">{t("licenseExclusive")}</option><option value="CUSTOM">{t("licenseCustom")}</option></select>
            <label className="sr-only" htmlFor="beat-price">{t("priceRange")}</label>
            <select id="beat-price" value={price} onChange={(event) => setPrice(event.target.value)} className="filter-select"><option value="">{t("priceRange")}</option><option value="free">{t("free")}</option><option value="under-10k">{t("upTo10k")}</option><option value="under-25k">{t("upTo25k")}</option><option value="over-25k">{t("over25k")}</option></select>
            <label className="sr-only" htmlFor="beat-files">{t("includedFiles")}</label>
            <select id="beat-files" value={fileType} onChange={(event) => setFileType(event.target.value)} className="filter-select"><option value="">{t("includedFiles")}</option><option value="wav">WAV</option><option value="stems">{t("stems")}</option><option value="midi">MIDI</option></select>
            <button type="button" aria-pressed={verifiedOnly} onClick={() => setVerifiedOnly((value) => !value)} className={`rounded-xl border px-3 py-2.5 text-xs font-bold transition ${verifiedOnly ? "border-[#9eece0]/50 bg-[#9eece0]/10 text-[#9eece0]" : "border-white/10 text-white/65 hover:text-white"}`}>{t("verified")}</button>
            <label className="sr-only" htmlFor="beat-sort">{t("sortResults")}</label>
            <select id="beat-sort" value={sort} onChange={(event) => setSort(event.target.value)} className="filter-select"><option value="popular">{t("likes")}</option><option value="newest">{t("newest")}</option><option value="oldest">{t("oldest")}</option><option value="title">{t("titleSort")}</option></select>
          </div>
          <p className="mt-4 flex items-center gap-2 text-xs text-white/50"><ListFilter size={14} />{t("catalogFilterHint")}</p>
        </section>

        {filtered.length ? <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((beat) => {
            const license = beat.licenses[0];
            return <article key={beat.id} className="overflow-hidden rounded-[1.6rem] border border-white/10 bg-white/[0.045] p-3">
              <Link href={`/beat/${beat.id}`} className="group block">
                <div className="relative aspect-[1.25] overflow-hidden rounded-[1.2rem] bg-gradient-to-br from-[#172f34] via-[#3d8d8b] to-[#9eece0]">
                  {beat.cover?.imageUrl && <Image src={beat.cover.imageUrl} alt="" fill unoptimized className="object-cover mix-blend-screen opacity-80" />}
                  <span className="absolute left-4 top-4 rounded-full bg-black/35 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-white">{beat.genre ?? t("publishedBeat")}</span>
                  <span className="absolute bottom-4 left-4 rounded-full bg-black/50 px-3 py-2 text-xs font-semibold text-white">{t("viewBeat")}</span>
                </div>
                <div className="flex items-start justify-between gap-3 px-1 pt-4">
                  <div className="min-w-0"><h2 className="truncate text-lg font-bold text-white group-hover:text-[#d8fa6d]">{beat.title}</h2><p className="mt-1 truncate text-sm text-white/60">{beat.producer.displayName}</p></div>
                  {license && <span className="shrink-0 text-sm font-bold text-[#d8fa6d]">{new Intl.NumberFormat(language === "es" ? "es-AR" : language, { style: "currency", currency: "ARS" }).format(license.priceCents / 100)}</span>}
                </div>
              </Link>
              <div className="mt-3 flex flex-wrap gap-x-2 gap-y-1 px-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-white/55">
                {beat.mood && <span>{beat.mood}</span>}{beat.bpm && <span>· {beat.bpm} BPM</span>}{beat.tags.map((tag) => <span key={tag}>· {tag}</span>)}
              </div>
            </article>;
          })}
        </div> : <div className="mt-8 rounded-3xl border border-dashed border-white/15 px-5 py-16 text-center"><Music2 className="mx-auto text-[#d8fa6d]" size={28} /><p className="mt-4 text-lg font-semibold text-white">{t("noFilteredTitle")}</p><p className="mt-2 text-sm text-white/55">{beats.length ? t("noFilteredHint") : t("catalogLoadError")}</p></div>}
      </div>
    </main>
  );
}
