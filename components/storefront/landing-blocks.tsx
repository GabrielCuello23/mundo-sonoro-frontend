"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, type CSSProperties, type FormEvent } from "react";
import { ArrowRight, BarChart3, BriefcaseBusiness, Headphones, Image as ImageIcon, Search, Star, Video } from "lucide-react";
import { useLanguage } from "@/components/i18n/language-provider";
import { colorContrast, sectionColors, validColor } from "./color-utils";

export const STOREFRONT_ACCENT = "#a5d94a";

export type LandingBlockType = "hero" | "richText" | "image" | "catalog" | "stats" | "cta" | "spacer" | "video" | "services" | "contact" | "licenseInfo";
export type LandingBlock = { id: string; type: LandingBlockType; settings: Record<string, string | number | boolean | null> };
export type LandingDocument = { version: 1; blocks: LandingBlock[] };

type LandingTheme = { primaryColor: string; secondaryColor: string };
type LandingLicense = {
  id: string;
  name: string;
  priceCents: number;
  deliveryFormat: string;
  terms?: string | null;
  maxStreams?: number | null;
  maxDownloads?: number | null;
  maxVideos?: number | null;
  commercialUse?: boolean;
  exclusive?: boolean;
  requiresCredit?: boolean;
};
type LandingBlocksProps = {
  document: LandingDocument;
  theme: LandingTheme;
  producerName: string;
  logoUrl?: string | null;
  coverUrl?: string | null;
  contactEmail?: string | null;
  licenses?: LandingLicense[];
  searchTerm?: string;
  onSearchChange?: (value: string) => void;
};

function get(block: LandingBlock, key: string): string {
  const value = block.settings[key];
  return value === null || value === undefined ? "" : String(value);
}

function safeUrl(value: string): string {
  if (value.startsWith("#") || value.startsWith("/") || /^(https?:|mailto:)/i.test(value)) return value;
  return "#";
}

function videoEmbedUrl(value: string): string | null {
  try {
    const url = new URL(value);
    const host = url.hostname.replace(/^www\./, "").toLowerCase();
    if (host === "youtu.be") return `https://www.youtube-nocookie.com/embed/${url.pathname.slice(1)}`;
    if (host === "youtube.com" || host === "m.youtube.com") {
      const id = url.searchParams.get("v");
      if (id) return `https://www.youtube-nocookie.com/embed/${id}`;
      const match = url.pathname.match(/^\/(?:embed|shorts)\/([^/]+)/);
      return match ? `https://www.youtube-nocookie.com/embed/${match[1]}` : null;
    }
    if (host === "vimeo.com") {
      const id = url.pathname.split("/").filter(Boolean)[0];
      return id && /^\d+$/.test(id) ? `https://player.vimeo.com/video/${id}` : null;
    }
  } catch {
    return null;
  }
  return null;
}

function alignment(block: LandingBlock): string {
  return get(block, "align") === "center" ? "mx-auto text-center" : "";
}

function backgroundStyle(block: LandingBlock, fallbackImage?: string | null): CSSProperties | undefined {
  const image = safeUrl(get(block, "imageUrl") || fallbackImage || "");
  if (image === "#") return undefined;
  return { backgroundImage: `linear-gradient(110deg, rgba(11,13,11,.94), rgba(11,13,11,.60)), url(${image})`, backgroundSize: "cover", backgroundPosition: "center" };
}

function ActionLink({ label, href, primary, color }: { label: string; href: string; primary?: boolean; color: string }) {
  if (!label) return null;
  return <Link href={safeUrl(href)} className="inline-flex items-center gap-2 rounded-full px-5 py-3 text-xs font-black transition hover:-translate-y-0.5" style={primary ? { backgroundColor: color, color: "var(--section-on-button, var(--store-on-primary, #0b0d0b))" } : undefined}>{label}<ArrowRight size={14} /></Link>;
}

function ContactForm({ email, producerName, accent }: { email?: string | null; producerName: string; accent: string }) {
  const { t } = useLanguage();
  const [name, setName] = useState("");
  const [senderEmail, setSenderEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const body = `${t("contactName")}: ${name}\n${t("email")}: ${senderEmail}\n\n${message}`;
    window.location.href = `mailto:${email ?? ""}?subject=${encodeURIComponent(`${subject} · ${producerName}`)}&body=${encodeURIComponent(body)}`;
  };
  const inputClass = "w-full border-0 border-b border-white/80 bg-transparent px-0 py-2 text-base text-white outline-none placeholder:text-white/35 focus:border-white";
  const labelClass = "space-y-1.5 text-sm font-bold uppercase text-white";
  return <form onSubmit={submit} className="mx-auto mt-10 grid max-w-[740px] gap-x-6 gap-y-10 sm:grid-cols-2"><label className={labelClass}>{t("contactName")}<input required value={name} onChange={(event) => setName(event.target.value)} className={inputClass} /></label><label className={labelClass}>{t("email")}<input required type="email" value={senderEmail} onChange={(event) => setSenderEmail(event.target.value)} className={inputClass} /></label><label className={`${labelClass} sm:col-span-2`}>{t("contactSubject")}<input required value={subject} onChange={(event) => setSubject(event.target.value)} className={inputClass} /></label><label className={`${labelClass} sm:col-span-2`}>{t("contactMessage")}<textarea required value={message} onChange={(event) => setMessage(event.target.value)} rows={2} className={`${inputClass} resize-y`} /></label><button type="submit" className="mx-auto mt-2 flex min-h-14 min-w-52 items-center justify-center px-7 text-sm font-black uppercase text-[var(--store-on-primary,#0b0d0b)] transition hover:brightness-95 sm:col-span-2" style={{ backgroundColor: accent, color: "var(--section-on-button, var(--store-on-primary, #0b0d0b))" }}>{t("sendMessage")}</button></form>;
}

export function LandingBlocks({ document, theme, producerName, coverUrl, contactEmail, licenses = [], searchTerm = "", onSearchChange }: LandingBlocksProps) {
  const { t, language } = useLanguage();
  const licenseGridColumns = licenses.length >= 4 ? "sm:grid-cols-2 xl:grid-cols-4" : licenses.length === 3 ? "sm:grid-cols-2 xl:grid-cols-3" : licenses.length === 2 ? "sm:grid-cols-2 xl:grid-cols-2" : "sm:grid-cols-1 xl:grid-cols-1";
  const licenseGridWidth = licenses.length === 1 ? "xl:max-w-[540px]" : "xl:max-w-[1120px]";
  return <div className="storefront-blocks">
    {document.blocks.map((block) => {
      const customBackground = validColor(block.settings.sectionColor);
      const buttonColor = validColor(block.settings.buttonColor) ?? theme.primaryColor;
      const renderBlock = () => {
      const title = get(block, "title");
      const description = get(block, "description");
      const eyebrow = get(block, "eyebrow");
      if (block.type === "spacer") return <div key={block.id} className={get(block, "height") === "large" ? "h-24" : get(block, "height") === "small" ? "h-6" : "h-14"} aria-hidden="true" />;
      if (block.type === "image") return <section key={block.id} className="mx-auto max-w-7xl px-6 lg:px-10"><figure data-section-surface className="overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.04]"><div className="relative aspect-[2.2/1] min-h-48">{get(block, "imageUrl") ? <Image src={safeUrl(get(block, "imageUrl"))} alt={get(block, "alt")} fill unoptimized className="object-cover" /> : <div className="flex h-full items-center justify-center text-white/25"><ImageIcon size={28} /></div>}</div>{get(block, "caption") && <figcaption className="px-5 py-3 text-xs text-white/45">{get(block, "caption")}</figcaption>}</figure></section>;
      if (block.type === "catalog") return <section key={block.id} id="store-catalog" className="mx-auto max-w-[1120px] scroll-mt-24 px-5 pb-8 pt-10 text-center sm:px-8 sm:pt-14"><p className="text-[10px] font-bold uppercase tracking-[0.28em] text-white/50">{eyebrow || t("catalog")}</p><h2 className="mt-2 text-2xl font-bold tracking-[-0.035em] text-white sm:text-3xl">{title || t("availableBeats")}</h2>{description && <p className="mx-auto mt-3 max-w-2xl text-sm leading-6 text-white/45">{description}</p>}<Link href="#store-catalog-grid" className="mt-4 inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.16em] text-white/75 transition hover:text-white"><Headphones size={14} />{t("viewCatalog")}</Link></section>;
      if (block.type === "stats") return <section key={block.id} className="mx-auto max-w-7xl px-6 lg:px-10"><div data-section-surface className="rounded-[2rem] border border-white/10 bg-white/[0.04] p-7 sm:p-10"><div className="flex items-center gap-3"><BarChart3 size={18} style={{ color: theme.primaryColor }} /><div><p className="text-xs font-bold uppercase tracking-[0.22em]" style={{ color: theme.primaryColor }}>{eyebrow || t("producerProfile")}</p><h2 className="mt-2 text-2xl font-black text-white">{title}</h2></div></div>{description && <p className="mt-3 max-w-2xl text-sm text-white/55">{description}</p>}<div className="mt-8 grid gap-3 sm:grid-cols-3">{[1, 2, 3].map((index) => <div key={index} data-stat-card data-custom-card={validColor(block.settings[`stat${index}Color`]) ? "true" : undefined} style={validColor(block.settings[`stat${index}Color`]) ? { backgroundColor: validColor(block.settings[`stat${index}Color`]), color: colorContrast(get(block, `stat${index}Color`)) } : undefined} className="rounded-2xl border border-white/10 bg-black/15 p-5"><p className="text-3xl font-black text-white">{get(block, `stat${index}Value`)}</p><p className="mt-2 text-xs uppercase tracking-[0.16em] text-white/45">{get(block, `stat${index}Label`)}</p></div>)}</div></div></section>;
      if (block.type === "cta") return <section key={block.id} className="mx-auto max-w-7xl px-6 lg:px-10"><div data-section-surface className={`rounded-[2rem] border border-white/10 p-8 sm:p-12 ${alignment(block)}`} style={{ ...backgroundStyle(block), backgroundColor: theme.secondaryColor, color: "var(--store-on-secondary, #fff)" }}><p className="text-xs font-bold uppercase tracking-[0.25em]" style={{ color: theme.primaryColor }}>{eyebrow || t("workTogether")}</p><h2 className="mt-3 text-3xl font-black sm:text-5xl">{title || producerName}</h2>{description && <p className="mx-auto mt-4 max-w-2xl text-sm leading-6 opacity-75">{description}</p>}<div className="mt-7 flex flex-wrap justify-center gap-3"><ActionLink label={get(block, "buttonLabel")} href={get(block, "buttonUrl")} primary color={buttonColor} /></div></div></section>;
      if (block.type === "hero") return <section key={block.id} id="store-home" className="storefront-hero relative isolate flex min-h-[76svh] items-center justify-center overflow-hidden px-5 py-16 text-center sm:min-h-[78svh] sm:px-10 lg:min-h-[86svh]" style={{ ...backgroundStyle(block, coverUrl), backgroundColor: "#050505" }}><div className="storefront-hero-stars pointer-events-none absolute inset-0 -z-10" /><div className="storefront-hero-content relative mx-auto w-full max-w-[980px]">{eyebrow && <p className="sr-only">{eyebrow}</p>}<h1 className="mx-auto max-w-[920px] text-4xl font-extrabold leading-[1.03] tracking-[-0.045em] text-white sm:text-6xl lg:text-[64px]">{title || producerName}</h1>{description && <p className="mx-auto mt-5 max-w-2xl text-sm leading-6 text-white/60 sm:text-base">{description}</p>}<form role="search" className="storefront-hero-search mx-auto mt-8 flex w-full max-w-[750px] gap-2 rounded-[3px] bg-white p-1.5 text-left shadow-[0_12px_50px_rgba(0,0,0,.3)]" onSubmit={(event) => { event.preventDefault(); window.document.getElementById("store-catalog-grid")?.scrollIntoView({ behavior: "smooth" }); }}><label className="flex min-w-0 flex-1 items-center px-3 sm:px-4"><span className="sr-only">{t("searchStoreBeats")}</span><input value={searchTerm} onChange={(event) => onSearchChange?.(event.target.value)} className="min-w-0 flex-1 bg-transparent py-3 text-sm text-[#202020] outline-none placeholder:text-[#777] sm:text-base" placeholder={t("searchStoreBeats")} /><Search size={18} className="text-[#777]" /></label><button type="submit" className="shrink-0 rounded-[3px] px-5 py-3 text-xs font-extrabold uppercase tracking-wide text-[var(--store-on-primary,#0b0d0b)] transition hover:brightness-95 sm:px-7" style={{ backgroundColor: buttonColor, color: "var(--section-on-button, var(--store-on-primary, #0b0d0b))" }}>{t("storeSearchSubmit")}</button></form></div></section>;
      if (block.type === "video") {
        const embedUrl = videoEmbedUrl(get(block, "videoUrl"));
        return <section key={block.id} id="store-videos" className="mx-auto max-w-7xl scroll-mt-24 px-6 py-8 lg:px-10"><div className="mb-5 flex items-center gap-3"><Video size={19} style={{ color: theme.primaryColor }} /><div><p className="text-xs font-bold uppercase tracking-[0.2em]" style={{ color: theme.primaryColor }}>{t("storeNavVideos")}</p><h2 className="mt-1 text-2xl font-black text-white sm:text-3xl">{title || t("storeVideoTitle")}</h2></div></div>{description && <p className="mb-5 max-w-2xl text-sm leading-6 text-white/55">{description}</p>}{embedUrl && <div className="aspect-video overflow-hidden rounded-[1.75rem] border border-white/10 bg-black"><iframe src={embedUrl} title={title || t("storeVideoTitle")} className="h-full w-full" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen /></div>}</section>;
      }
      if (block.type === "services") return <section key={block.id} id="store-services" className="mx-auto max-w-7xl scroll-mt-24 px-6 py-8 lg:px-10"><div data-section-surface className="rounded-[2rem] border border-white/10 bg-white/[0.04] p-7 sm:p-10"><div className="flex items-center gap-3"><BriefcaseBusiness size={20} style={{ color: theme.primaryColor }} /><p className="text-xs font-bold uppercase tracking-[0.2em]" style={{ color: theme.primaryColor }}>{t("storeNavServices")}</p></div><h2 className="mt-3 text-3xl font-black text-white">{title || t("services")}</h2>{description && <p className="mt-3 max-w-2xl text-sm leading-6 text-white/55">{description}</p>}<Link href="#store-extras" className="mt-6 inline-flex items-center gap-2 rounded-full px-5 py-3 text-xs font-black" style={{ backgroundColor: buttonColor, color: "var(--section-on-button, var(--store-on-primary, #0b0d0b))" }}>{t("viewServices")}<ArrowRight size={14} /></Link></div></section>;
      if (block.type === "licenseInfo") return (
        <section key={block.id} id="store-licenses" className="scroll-mt-24 bg-[#151515] px-5 py-16 sm:px-8 sm:py-20 lg:py-24">
          <div className="mx-auto max-w-[1180px]">
            <h2 className="text-center text-3xl font-extrabold tracking-[-0.035em] text-white sm:text-4xl">{title || t("licensingInfo")}</h2>
            {description && <p className="mx-auto mt-3 max-w-2xl text-center text-base leading-7 text-white/65">{description}</p>}
            <div className={`mx-auto mt-16 grid w-full ${licenseGridWidth} items-stretch gap-x-6 gap-y-8 px-2 sm:px-4 xl:gap-x-8 ${licenseGridColumns}`}>
              {licenses.map((license, index) => {
                const popular = index === 1;
                const cardColor = validColor(block.settings[`licenseCardColor:${license.id}`]);
                const licenseButtonColor = validColor(block.settings[`licenseButtonColor:${license.id}`]) ?? validColor(block.settings.buttonColor);
                const benefits = [
                  license.deliveryFormat,
                  license.maxDownloads ? `${license.maxDownloads.toLocaleString(language)} ${t("downloads")}` : null,
                  license.maxStreams ? `${license.maxStreams.toLocaleString(language)} ${t("streams")}` : null,
                  license.maxVideos ? `${license.maxVideos.toLocaleString(language)} ${t("videos")}` : null,
                  license.commercialUse ? t("commercialUse") : null,
                  license.exclusive ? t("exclusive") : null,
                  license.requiresCredit ? t("creditProducerRequired") : null,
                ].filter(Boolean) as string[];
                return (
                  <article
                    key={license.id}
                    data-popular-card={popular ? "true" : undefined}
                    data-custom-card={cardColor ? "true" : undefined}
                    className={`relative flex min-h-[440px] flex-col overflow-hidden rounded-3xl border px-6 py-7 text-center shadow-[0_18px_50px_rgba(0,0,0,0.22)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_24px_60px_rgba(0,0,0,0.32)] ${popular ? "border-transparent text-[var(--store-on-primary,#0b0d0b)]" : "border-white/10 bg-[#202020] text-white"} ${licenses.length === 3 && index === 2 ? "sm:col-span-2 sm:mx-auto sm:w-1/2 xl:col-span-1 xl:w-full" : ""}`}
                    style={cardColor ? { backgroundColor: cardColor, color: colorContrast(cardColor) } : popular ? { backgroundColor: theme.primaryColor } : undefined}
                  >
                    {popular && (
                      <span
                        className="-mx-6 -mt-7 mb-7 flex h-12 items-center justify-center text-sm font-black uppercase"
                        style={cardColor ? { backgroundColor: cardColor, color: colorContrast(cardColor) } : { backgroundColor: theme.primaryColor }}
                      >
                        <Star size={15} fill="currentColor" className="mr-2" />{t("popular")}
                      </span>
                    )}
                    <h3 className="min-h-12 text-lg font-extrabold uppercase leading-6">{license.name}</h3>
                    <p className="mt-3 text-3xl font-black tracking-tight sm:text-4xl">
                      {new Intl.NumberFormat(language, { style: "currency", currency: "ARS" }).format(license.priceCents / 100)}
                    </p>
                    <p className={`mx-auto mt-4 flex min-h-12 w-full max-w-[260px] items-center justify-center rounded-xl px-4 py-3 text-sm font-semibold leading-5 ${popular ? "bg-black/10" : "bg-white/[0.05]"}`}>
                      {license.terms || license.deliveryFormat}
                    </p>
                    <a
                      href={`mailto:${contactEmail ?? ""}?subject=${encodeURIComponent(`${t("negotiate")} · ${license.name}`)}`}
                      className={`mx-auto mt-5 flex min-h-12 w-full max-w-56 items-center justify-center rounded-full px-5 text-sm font-black uppercase shadow-sm transition hover:brightness-110 ${popular ? "bg-[#111] text-white" : "text-[var(--store-on-primary,#0b0d0b)]"}`}
                      style={licenseButtonColor ? { backgroundColor: licenseButtonColor, color: colorContrast(licenseButtonColor) } : !popular ? { backgroundColor: theme.primaryColor } : undefined}
                    >
                      {t("negotiate")}
                    </a>
                    <ul className="mx-auto mt-7 w-full max-w-[270px] flex-1 space-y-3 text-left text-sm leading-5">
                      {benefits.map((benefit, benefitIndex) => (
                        <li key={`${license.id}-${benefitIndex}`} className="flex items-start gap-2.5">
                          <span className={`mt-2 h-1.5 w-1.5 shrink-0 rounded-full ${popular ? "bg-black/60" : "bg-[var(--store-primary,#d8fa6d)]"}`} />
                          <span>{benefit}</span>
                        </li>
                      ))}
                    </ul>
                    {license.terms && (
                      <details className="mt-5 text-left">
                        <summary
                          className="cursor-pointer list-none rounded-xl px-4 py-3 text-center text-sm font-black uppercase transition hover:brightness-110"
                          style={{ backgroundColor: licenseButtonColor ?? buttonColor, color: licenseButtonColor ? colorContrast(licenseButtonColor) : "var(--store-on-primary, #0b0d0b)" }}
                        >
                          {t("readLicense")}
                        </summary>
                        <p className="mt-3 rounded-xl bg-black/10 p-4 whitespace-pre-line text-sm leading-6">{license.terms}</p>
                      </details>
                    )}
                  </article>
                );
              })}
            </div>
          </div>
        </section>
      );
      if (block.type === "contact") return <section key={block.id} id="store-contact" className="scroll-mt-24 bg-black px-5 py-16 sm:px-8 sm:py-20 lg:py-24"><div className="mx-auto max-w-[980px]"><h2 className="text-center text-3xl font-extrabold text-white sm:text-4xl">{title || t("storeNavContact")}</h2>{description && <p className="mx-auto mt-3 max-w-2xl text-center text-base leading-7 text-white/65">{description}</p>}<ContactForm email={contactEmail} producerName={producerName} accent={buttonColor} /></div></section>;
      return <section key={block.id} id="store-about" className="mx-auto max-w-4xl scroll-mt-24 px-6 py-8 lg:px-10"><div data-section-surface className={`${alignment(block)} rounded-[2rem] border border-white/10 bg-white/[0.04] p-7 sm:p-10`}><p className="text-xs font-bold uppercase tracking-[0.25em]" style={{ color: theme.primaryColor }}>{eyebrow || t("storeNavAbout")}</p><h2 className="mt-3 text-3xl font-black text-white">{title}</h2><p className="mt-4 whitespace-pre-line text-base leading-8 text-white/60">{description}</p></div></section>;
      };
      return <div key={block.id} data-landing-block-id={block.id} className={`storefront-section ${customBackground ? "storefront-section-custom" : ""}`} data-section-type={block.type} style={sectionColors(block)}>{renderBlock()}</div>;
    })}
  </div>;
}
