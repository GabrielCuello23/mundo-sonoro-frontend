"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, type CSSProperties, type FormEvent } from "react";
import { ArrowRight, BarChart3, BriefcaseBusiness, FileText, Headphones, Image as ImageIcon, Mail, Search, Sparkles, Video } from "lucide-react";
import { useLanguage } from "@/components/i18n/language-provider";

export type LandingBlockType = "hero" | "richText" | "image" | "catalog" | "stats" | "cta" | "spacer" | "video" | "services" | "contact" | "licenseInfo";
export type LandingBlock = { id: string; type: LandingBlockType; settings: Record<string, string | number | boolean | null> };
export type LandingDocument = { version: 1; blocks: LandingBlock[] };

type LandingTheme = { primaryColor: string; secondaryColor: string };
type LandingLicense = { id: string; name: string; priceCents: number; deliveryFormat: string; terms?: string | null };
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
  return <Link href={safeUrl(href)} className="inline-flex items-center gap-2 rounded-full px-5 py-3 text-xs font-black transition hover:-translate-y-0.5" style={primary ? { backgroundColor: color, color: "#0b0d0b" } : undefined}>{label}<ArrowRight size={14} /></Link>;
}

function ContactForm({ email, producerName, theme }: { email: string; producerName: string; theme: LandingTheme }) {
  const { t } = useLanguage();
  const [name, setName] = useState("");
  const [senderEmail, setSenderEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const body = `${t("contactName")}: ${name}\n${t("email")}: ${senderEmail}\n\n${message}`;
    window.location.href = `mailto:${email}?subject=${encodeURIComponent(`${subject} · ${producerName}`)}&body=${encodeURIComponent(body)}`;
  };
  const inputClass = "w-full rounded-xl border border-white/10 bg-black/20 px-4 py-3 text-sm text-white outline-none placeholder:text-white/35 focus:border-white/30";
  return <form onSubmit={submit} className="mt-6 grid gap-3 sm:grid-cols-2"><label className="space-y-1.5 text-xs font-semibold text-white/60">{t("contactName")}<input required value={name} onChange={(event) => setName(event.target.value)} className={inputClass} /></label><label className="space-y-1.5 text-xs font-semibold text-white/60">{t("email")}<input required type="email" value={senderEmail} onChange={(event) => setSenderEmail(event.target.value)} className={inputClass} /></label><label className="space-y-1.5 text-xs font-semibold text-white/60 sm:col-span-2">{t("contactSubject")}<input required value={subject} onChange={(event) => setSubject(event.target.value)} className={inputClass} /></label><label className="space-y-1.5 text-xs font-semibold text-white/60 sm:col-span-2">{t("contactMessage")}<textarea required value={message} onChange={(event) => setMessage(event.target.value)} rows={4} className={inputClass} /></label><button type="submit" className="inline-flex w-fit items-center gap-2 rounded-full px-5 py-3 text-xs font-black" style={{ backgroundColor: theme.primaryColor, color: "#0b0d0b" }}>{t("sendMessage")}<ArrowRight size={14} /></button></form>;
}

export function LandingBlocks({ document, theme, producerName, logoUrl, coverUrl, contactEmail, licenses = [], searchTerm = "", onSearchChange }: LandingBlocksProps) {
  const { t, language } = useLanguage();
  return <div className="storefront-blocks">
    {document.blocks.map((block) => {
      const title = get(block, "title");
      const description = get(block, "description");
      const eyebrow = get(block, "eyebrow");
      if (block.type === "spacer") return <div key={block.id} className={get(block, "height") === "large" ? "h-24" : get(block, "height") === "small" ? "h-6" : "h-14"} aria-hidden="true" />;
      if (block.type === "image") return <section key={block.id} className="mx-auto max-w-7xl px-6 lg:px-10"><figure className="overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.04]"><div className="relative aspect-[2.2/1] min-h-48">{get(block, "imageUrl") ? <Image src={safeUrl(get(block, "imageUrl"))} alt={get(block, "alt")} fill unoptimized className="object-cover" /> : <div className="flex h-full items-center justify-center text-white/25"><ImageIcon size={28} /></div>}</div>{get(block, "caption") && <figcaption className="px-5 py-3 text-xs text-white/45">{get(block, "caption")}</figcaption>}</figure></section>;
      if (block.type === "catalog") return <section key={block.id} id="store-catalog" className="mx-auto max-w-[1120px] scroll-mt-24 px-5 pb-8 pt-10 text-center sm:px-8 sm:pt-14"><p className="text-[10px] font-bold uppercase tracking-[0.28em] text-white/50">{eyebrow || t("catalog")}</p><h2 className="mt-2 text-2xl font-bold tracking-[-0.035em] text-white sm:text-3xl">{title || t("availableBeats")}</h2>{description && <p className="mx-auto mt-3 max-w-2xl text-sm leading-6 text-white/45">{description}</p>}<Link href="#store-catalog-grid" className="mt-4 inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.16em] text-white/75 transition hover:text-white"><Headphones size={14} />{t("viewCatalog")}</Link></section>;
      if (block.type === "stats") return <section key={block.id} className="mx-auto max-w-7xl px-6 lg:px-10"><div className="rounded-[2rem] border border-white/10 bg-white/[0.04] p-7 sm:p-10"><div className="flex items-center gap-3"><BarChart3 size={18} style={{ color: theme.primaryColor }} /><div><p className="text-xs font-bold uppercase tracking-[0.22em]" style={{ color: theme.primaryColor }}>{eyebrow || t("producerProfile")}</p><h2 className="mt-2 text-2xl font-black text-white">{title}</h2></div></div>{description && <p className="mt-3 max-w-2xl text-sm text-white/55">{description}</p>}<div className="mt-8 grid gap-3 sm:grid-cols-3">{[1, 2, 3].map((index) => <div key={index} className="rounded-2xl border border-white/10 bg-black/15 p-5"><p className="text-3xl font-black text-white">{get(block, `stat${index}Value`)}</p><p className="mt-2 text-xs uppercase tracking-[0.16em] text-white/45">{get(block, `stat${index}Label`)}</p></div>)}</div></div></section>;
      if (block.type === "cta") return <section key={block.id} className="mx-auto max-w-7xl px-6 lg:px-10"><div className={`rounded-[2rem] border border-white/10 p-8 sm:p-12 ${alignment(block)}`} style={{ ...backgroundStyle(block), backgroundColor: theme.secondaryColor }}><p className="text-xs font-bold uppercase tracking-[0.25em]" style={{ color: theme.primaryColor }}>{eyebrow || t("workTogether")}</p><h2 className="mt-3 text-3xl font-black text-white sm:text-5xl">{title || producerName}</h2>{description && <p className="mx-auto mt-4 max-w-2xl text-sm leading-6 text-white/60">{description}</p>}<div className="mt-7 flex flex-wrap justify-center gap-3"><ActionLink label={get(block, "buttonLabel")} href={get(block, "buttonUrl")} primary color={theme.primaryColor} /></div></div></section>;
      if (block.type === "hero") return <section key={block.id} id="store-home" className="storefront-hero relative isolate flex min-h-[430px] items-center justify-center overflow-hidden px-5 py-16 text-center sm:min-h-[500px] sm:px-10" style={{ ...backgroundStyle(block, coverUrl), backgroundColor: "#050505" }}><div className="storefront-hero-stars pointer-events-none absolute inset-0 -z-10" /><div className="relative mx-auto w-full max-w-[980px]">{logoUrl && <Image src={safeUrl(logoUrl)} alt={producerName} width={112} height={112} unoptimized className="mx-auto mb-6 h-16 w-16 rounded-full object-cover shadow-2xl sm:h-20 sm:w-20" />}<p className="mx-auto flex items-center justify-center gap-2 text-[11px] font-bold uppercase tracking-[0.24em] text-white/65 sm:text-xs" style={{ color: theme.primaryColor }}><Sparkles size={13} />{eyebrow || t("producerProfile")}</p><h1 className="mx-auto mt-5 max-w-[920px] text-4xl font-extrabold leading-[1.03] tracking-[-0.045em] text-white sm:text-6xl lg:text-[72px]">{title || producerName}</h1>{description && <p className="mx-auto mt-5 max-w-2xl text-sm leading-6 text-white/60 sm:text-base">{description}</p>}<form className="mx-auto mt-8 flex w-full max-w-[750px] gap-2 rounded-[3px] bg-white p-1.5 text-left shadow-[0_12px_50px_rgba(0,0,0,.3)]" onSubmit={(event) => { event.preventDefault(); window.document.getElementById("store-catalog-grid")?.scrollIntoView({ behavior: "smooth" }); }}><label className="flex min-w-0 flex-1 items-center px-3 sm:px-4"><span className="sr-only">{t("searchStoreBeats")}</span><input value={searchTerm} onChange={(event) => onSearchChange?.(event.target.value)} className="min-w-0 flex-1 bg-transparent py-3 text-sm text-[#202020] outline-none placeholder:text-[#777] sm:text-base" placeholder={t("searchStoreBeats")} /><Search size={18} className="text-[#777]" /></label><button type="submit" className="shrink-0 rounded-[3px] px-5 py-3 text-xs font-extrabold uppercase tracking-wide text-white sm:px-7" style={{ backgroundColor: "#df3651" }}>{t("storeSearchSubmit")}</button></form></div></section>;
      if (block.type === "video") {
        const embedUrl = videoEmbedUrl(get(block, "videoUrl"));
        return <section key={block.id} id="store-videos" className="mx-auto max-w-7xl scroll-mt-24 px-6 py-8 lg:px-10"><div className="mb-5 flex items-center gap-3"><Video size={19} style={{ color: theme.primaryColor }} /><div><p className="text-xs font-bold uppercase tracking-[0.2em]" style={{ color: theme.primaryColor }}>{t("storeNavVideos")}</p><h2 className="mt-1 text-2xl font-black text-white sm:text-3xl">{title || t("storeVideoTitle")}</h2></div></div>{description && <p className="mb-5 max-w-2xl text-sm leading-6 text-white/55">{description}</p>}{embedUrl && <div className="aspect-video overflow-hidden rounded-[1.75rem] border border-white/10 bg-black"><iframe src={embedUrl} title={title || t("storeVideoTitle")} className="h-full w-full" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen /></div>}</section>;
      }
      if (block.type === "services") return <section key={block.id} id="store-services" className="mx-auto max-w-7xl scroll-mt-24 px-6 py-8 lg:px-10"><div className="rounded-[2rem] border border-white/10 bg-white/[0.04] p-7 sm:p-10"><div className="flex items-center gap-3"><BriefcaseBusiness size={20} style={{ color: theme.primaryColor }} /><p className="text-xs font-bold uppercase tracking-[0.2em]" style={{ color: theme.primaryColor }}>{t("storeNavServices")}</p></div><h2 className="mt-3 text-3xl font-black text-white">{title || t("services")}</h2>{description && <p className="mt-3 max-w-2xl text-sm leading-6 text-white/55">{description}</p>}<Link href="#store-extras" className="mt-6 inline-flex items-center gap-2 rounded-full px-5 py-3 text-xs font-black" style={{ backgroundColor: theme.primaryColor, color: "#0b0d0b" }}>{t("viewServices")}<ArrowRight size={14} /></Link></div></section>;
      if (block.type === "licenseInfo") return <section key={block.id} id="store-licenses" className="mx-auto max-w-7xl scroll-mt-24 px-6 py-8 lg:px-10"><div className="mb-6 flex items-center gap-3"><FileText size={19} style={{ color: theme.primaryColor }} /><div><p className="text-xs font-bold uppercase tracking-[0.2em]" style={{ color: theme.primaryColor }}>{t("licensingInfo")}</p><h2 className="mt-1 text-2xl font-black text-white sm:text-3xl">{title || t("licenseOptions")}</h2></div></div>{description && <p className="mb-5 max-w-2xl text-sm leading-6 text-white/55">{description}</p>}<div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">{licenses.map((license) => <article key={license.id} className="rounded-2xl border border-white/10 bg-white/[0.045] p-5"><h3 className="font-bold text-white">{license.name}</h3><p className="mt-2 text-2xl font-black" style={{ color: theme.primaryColor }}>{new Intl.NumberFormat(language, { style: "currency", currency: "USD" }).format(license.priceCents / 100)}</p><p className="mt-2 text-xs uppercase tracking-wider text-white/45">{license.deliveryFormat}</p>{license.terms && <p className="mt-3 line-clamp-4 text-xs leading-5 text-white/50">{license.terms}</p>}</article>)}</div><Link href="#store-catalog-grid" className="mt-6 inline-flex items-center gap-2 text-xs font-black uppercase tracking-[0.16em]" style={{ color: theme.primaryColor }}>{t("viewCatalog")}<ArrowRight size={14} /></Link></section>;
      if (block.type === "contact") return <section key={block.id} id="store-contact" className="mx-auto max-w-7xl scroll-mt-24 px-6 py-8 lg:px-10"><div className="rounded-[2rem] border border-white/10 p-7 sm:p-10" style={{ backgroundColor: theme.secondaryColor }}><div className="flex items-center gap-3"><Mail size={19} style={{ color: theme.primaryColor }} /><p className="text-xs font-bold uppercase tracking-[0.2em]" style={{ color: theme.primaryColor }}>{t("storeNavContact")}</p></div><h2 className="mt-3 text-3xl font-black text-white">{title || t("contactProducer")}</h2>{description && <p className="mt-3 max-w-2xl text-sm leading-6 text-white/55">{description}</p>}{contactEmail && <ContactForm email={contactEmail} producerName={producerName} theme={theme} />}</div></section>;
      return <section key={block.id} id="store-about" className="mx-auto max-w-4xl scroll-mt-24 px-6 py-8 lg:px-10"><div className={`${alignment(block)} rounded-[2rem] border border-white/10 bg-white/[0.04] p-7 sm:p-10`}><p className="text-xs font-bold uppercase tracking-[0.25em]" style={{ color: theme.primaryColor }}>{eyebrow || t("storeNavAbout")}</p><h2 className="mt-3 text-3xl font-black text-white">{title}</h2><p className="mt-4 whitespace-pre-line text-base leading-8 text-white/60">{description}</p></div></section>;
    })}
  </div>;
}
