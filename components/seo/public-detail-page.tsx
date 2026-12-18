"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Clock3, Disc3, Headphones, Music2, ShoppingBag } from "lucide-react";
import { useLanguage } from "@/components/i18n/language-provider";
import { LaunchDisabledAction } from "@/components/launch/launch-disabled-action";
import { isReadyProd } from "@/lib/platform-readiness";
import type {
  PublicBeat,
  PublicDigitalProduct,
  PublicServiceOffering,
} from "@/components/storefront/producer-storefront";
import { OfferTrigger } from "@/components/storefront/producer-storefront";
import { BeatComments } from "@/components/storefront/beat-comments";

type Producer = { username: string; displayName: string };
type BeatDetail = PublicBeat & { producer: Producer };
type ProductDetail = PublicDigitalProduct & { producer: Producer; slug?: string; currency?: string };
type ServiceDetail = PublicServiceOffering & {
  producer: Producer;
  slug?: string;
  currency?: string;
};

function formatPrice(cents: number, language: string, currency = "ARS") {
  return new Intl.NumberFormat(language === "es" ? "es-AR" : language, {
    style: "currency",
    currency,
    minimumFractionDigits: 2, maximumFractionDigits: 2,
  }).format(cents / 100);
}

function Shell({ children, producer }: { children: React.ReactNode; producer: Producer }) {
  const { t } = useLanguage();
  return (
    <main className="min-h-screen bg-[#0b0d0b] px-6 py-8 text-[#f4f3ec] sm:py-12">
      <div className="mx-auto max-w-5xl">
        <header className="flex items-center justify-between gap-4">
          <Link href="/" className="flex items-center gap-3 text-sm font-black uppercase tracking-[0.2em] text-white">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#d8fa6d] text-[#0b0d0b]"><Disc3 size={19} /></span>
            Mundo Sonoro
          </Link>
          <Link href={`/${producer.username}`} className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-white/50 hover:text-[#d8fa6d]">
            <ArrowLeft size={15} /> {t("viewStore")}
          </Link>
        </header>
        {children}
        <Link href="/#explore" className="mt-12 inline-flex items-center gap-2 text-sm font-bold text-[#d8fa6d] hover:text-white">
          <ArrowLeft size={16} /> {t("backHome")}
        </Link>
      </div>
    </main>
  );
}

export function BeatDetailPage({ beat }: { beat: BeatDetail }) {
  const { language, t } = useLanguage();
  const firstLicense = beat.licenses[0];
  return (
    <Shell producer={beat.producer}>
      <article className="mt-14 grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
        <div className="overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.04]">
          <div className="relative aspect-square bg-[#202820]">
            {beat.cover ? <Image src={beat.cover.imageUrl} alt={`${beat.title} — ${beat.producer.displayName}`} fill unoptimized className="object-cover" /> : <div className="flex h-full items-center justify-center bg-[radial-gradient(circle_at_20%_20%,#d8fa6d,transparent_25%),linear-gradient(135deg,#2f4426,#121713_65%,#ff846c)]"><Music2 size={52} className="text-white/60" /></div>}
          </div>
          <div className="p-5">
            <audio className="w-full" controls preload="metadata" src={beat.audio.audioUrl}>{t("audioUnsupported")}</audio>
          </div>
        </div>
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#d8fa6d]">{t("catalog")}</p>
          <h1 className="mt-4 text-5xl font-black leading-none tracking-[-0.07em] text-white sm:text-7xl">{beat.title}</h1>
          <p className="mt-4 text-sm text-white/50">{t("byProducer")} <Link href={`/${beat.producer.username}`} className="font-bold text-white hover:text-[#d8fa6d]">{beat.producer.displayName}</Link></p>
          {beat.description && <p className="mt-6 max-w-2xl text-base leading-8 text-white/65">{beat.description}</p>}
          <div className="mt-6 flex flex-wrap gap-2 text-xs text-white/55">
            {beat.genre && <span className="rounded-full bg-white/[0.08] px-3 py-1.5">{t("genre")}: {beat.genre}</span>}
            {beat.mood && <span className="rounded-full bg-white/[0.08] px-3 py-1.5">{t("mood")}: {beat.mood}</span>}
            {beat.bpm && <span className="rounded-full bg-white/[0.08] px-3 py-1.5">{beat.bpm} BPM</span>}
            {beat.musicalKey && <span className="rounded-full bg-white/[0.08] px-3 py-1.5">{t("musicalKey")}: {beat.musicalKey}</span>}
          </div>
          <section className="mt-8 rounded-2xl border border-white/10 bg-white/[0.04] p-5">
            <h2 className="text-xl font-black text-white">{t("licenses")}</h2>
            <div className="mt-4 space-y-3">
              {beat.licenses.map((license) => <div key={license.id} className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-white/10 p-4"><div><h3 className="font-bold text-white">{license.name}</h3><p className="mt-1 text-xs text-white/45">{license.deliveryFormat}</p></div><div className="flex items-center gap-4"><strong className="text-[#d8fa6d]">{formatPrice(license.priceCents, language)}</strong>{isReadyProd && <OfferTrigger beat={beat} license={license} />}</div></div>)}
            </div>
            {firstLicense && (isReadyProd ? <Link href={`/${beat.producer.username}#beat-${beat.id}`} className="mt-5 flex items-center justify-center gap-2 rounded-full bg-[#d8fa6d] px-5 py-3.5 text-sm font-bold text-[#0b0d0b]"><ShoppingBag size={16} /> {t("buy")}</Link> : <LaunchDisabledAction label={t("buy")} wrapperClassName="mt-5" className="flex w-full items-center justify-center gap-2 rounded-full bg-[#d8fa6d] px-5 py-3.5 text-sm font-bold text-[#0b0d0b]" />)}
          </section>
          <BeatComments beatId={beat.id} />
        </div>
      </article>
    </Shell>
  );
}

export function ProductDetailPage({ product }: { product: ProductDetail }) {
  const { language, t } = useLanguage();
  const price = product.licenses?.[0]?.priceCents ?? product.priceCents;
  return (
    <Shell producer={product.producer}>
      <article className="mt-14 grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
        <div className="relative aspect-square overflow-hidden rounded-[2rem] border border-white/10 bg-gradient-to-br from-[#d8fa6d] via-[#718c35] to-[#1b2924]">
          {product.cover?.imageUrl && <Image src={product.cover.imageUrl} alt={`${product.title} — ${product.producer.displayName}`} fill unoptimized className="object-cover" />}
        </div>
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#d8fa6d]">{t("soundKits")}</p>
          <h1 className="mt-4 text-5xl font-black leading-none tracking-[-0.07em] text-white sm:text-7xl">{product.title}</h1>
          <p className="mt-4 text-sm text-white/50">{t("byProducer")} <Link href={`/${product.producer.username}`} className="font-bold text-white hover:text-[#d8fa6d]">{product.producer.displayName}</Link></p>
          {product.description && <p className="mt-6 text-base leading-8 text-white/65">{product.description}</p>}
          <div className="mt-8 rounded-2xl border border-white/10 bg-white/[0.04] p-5"><div className="flex items-center justify-between gap-4"><span className="text-sm text-white/55">{t("startingAt")}</span><strong className="text-2xl text-[#d8fa6d]">{formatPrice(price, language, product.currency)}</strong></div>{product.soundCount ? <p className="mt-3 text-sm text-white/50">{product.soundCount} {t("sounds")}</p> : null}{isReadyProd ? <Link href={`/${product.producer.username}#store-extras`} className="mt-5 flex items-center justify-center gap-2 rounded-full bg-[#d8fa6d] px-5 py-3.5 text-sm font-bold text-[#0b0d0b]"><Headphones size={16} /> {t("buy")}</Link> : <LaunchDisabledAction label={t("buy")} wrapperClassName="mt-5" className="flex w-full items-center justify-center gap-2 rounded-full bg-[#d8fa6d] px-5 py-3.5 text-sm font-bold text-[#0b0d0b]" />}</div>
        </div>
      </article>
    </Shell>
  );
}

export function ServiceDetailPage({ service }: { service: ServiceDetail }) {
  const { language, t } = useLanguage();
  return (
    <Shell producer={service.producer}>
      <article className="mt-14 max-w-3xl">
        <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#ff846c]">{t("services")}</p>
        <h1 className="mt-4 text-5xl font-black leading-none tracking-[-0.07em] text-white sm:text-7xl">{service.title}</h1>
        <p className="mt-4 text-sm text-white/50">{t("byProducer")} <Link href={`/${service.producer.username}`} className="font-bold text-white hover:text-[#d8fa6d]">{service.producer.displayName}</Link></p>
        <p className="mt-8 text-lg leading-8 text-white/65">{service.description}</p>
        <div className="mt-8 grid gap-4 sm:grid-cols-3"><div className="rounded-2xl border border-white/10 bg-white/[0.04] p-5"><p className="text-xs uppercase tracking-widest text-white/40">{t("startingAt")}</p><strong className="mt-2 block text-2xl text-[#ff846c]">{formatPrice(service.priceCents, language, service.currency)}</strong></div><div className="rounded-2xl border border-white/10 bg-white/[0.04] p-5"><p className="text-xs uppercase tracking-widest text-white/40">{t("delivery")}</p><strong className="mt-2 block text-2xl text-white">{service.deliveryDays} {t("days")}</strong></div><div className="rounded-2xl border border-white/10 bg-white/[0.04] p-5"><p className="text-xs uppercase tracking-widest text-white/40">{t("revisions")}</p><strong className="mt-2 block text-2xl text-white">{service.revisionsIncluded}</strong></div></div>
        {service.includes.length > 0 && <section className="mt-8 rounded-2xl border border-white/10 bg-white/[0.04] p-5"><h2 className="text-xl font-black text-white">{t("includes")}</h2><ul className="mt-4 grid gap-2 sm:grid-cols-2">{service.includes.map((item) => <li key={item} className="rounded-xl bg-white/[0.06] px-4 py-3 text-sm text-white/70">✓ {item}</li>)}</ul></section>}
        {isReadyProd ? <Link href={`/${service.producer.username}#store-extras`} className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#ff846c] px-5 py-3.5 text-sm font-bold text-[#0b0d0b]"><Clock3 size={16} /> {t("requestService")}</Link> : <LaunchDisabledAction label={t("requestService")} wrapperClassName="mt-8" className="inline-flex items-center gap-2 rounded-full bg-[#ff846c] px-5 py-3.5 text-sm font-bold text-[#0b0d0b]" />}
      </article>
    </Shell>
  );
}
