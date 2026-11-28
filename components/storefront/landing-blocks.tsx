"use client";

import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import { ArrowRight, BarChart3, Headphones, Image as ImageIcon, Sparkles } from "lucide-react";
import { useLanguage } from "@/components/i18n/language-provider";

export type LandingBlockType = "hero" | "richText" | "image" | "catalog" | "stats" | "cta" | "spacer";
export type LandingBlock = { id: string; type: LandingBlockType; settings: Record<string, string | number | boolean | null> };
export type LandingDocument = { version: 1; blocks: LandingBlock[] };

type LandingTheme = { primaryColor: string; secondaryColor: string };
type LandingBlocksProps = { document: LandingDocument; theme: LandingTheme; producerName: string };

function get(block: LandingBlock, key: string): string {
  const value = block.settings[key];
  return value === null || value === undefined ? "" : String(value);
}

function safeUrl(value: string): string {
  if (value.startsWith("#") || value.startsWith("/") || /^(https?:|mailto:)/i.test(value)) return value;
  return "#";
}

function alignment(block: LandingBlock): string {
  return get(block, "align") === "center" ? "mx-auto text-center" : "";
}

function backgroundStyle(block: LandingBlock): CSSProperties | undefined {
  const image = safeUrl(get(block, "imageUrl"));
  if (image === "#") return undefined;
  return { backgroundImage: `linear-gradient(110deg, rgba(11,13,11,.96), rgba(11,13,11,.62)), url(${image})`, backgroundSize: "cover", backgroundPosition: "center" };
}

function ActionLink({ label, href, primary, color }: { label: string; href: string; primary?: boolean; color: string }) {
  if (!label) return null;
  return <Link href={safeUrl(href)} className="inline-flex items-center gap-2 rounded-full px-5 py-3 text-xs font-black transition hover:-translate-y-0.5" style={primary ? { backgroundColor: color, color: "#0b0d0b" } : undefined}>{label}<ArrowRight size={14} /></Link>;
}

export function LandingBlocks({ document, theme, producerName }: LandingBlocksProps) {
  const { t } = useLanguage();
  return <div className="space-y-5">
    {document.blocks.map((block) => {
      const title = get(block, "title");
      const description = get(block, "description");
      const eyebrow = get(block, "eyebrow");
      if (block.type === "spacer") return <div key={block.id} className={get(block, "height") === "large" ? "h-24" : get(block, "height") === "small" ? "h-6" : "h-14"} aria-hidden="true" />;
      if (block.type === "image") return <section key={block.id} className="mx-auto max-w-7xl px-6 lg:px-10"><figure className="overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.04]"><div className="relative aspect-[2.2/1] min-h-48">{get(block, "imageUrl") ? <Image src={safeUrl(get(block, "imageUrl"))} alt={get(block, "alt")} fill unoptimized className="object-cover" /> : <div className="flex h-full items-center justify-center text-white/25"><ImageIcon size={28} /></div>}</div>{get(block, "caption") && <figcaption className="px-5 py-3 text-xs text-white/45">{get(block, "caption")}</figcaption>}</figure></section>;
      if (block.type === "catalog") return <section key={block.id} id="store-catalog" className="mx-auto max-w-7xl scroll-mt-8 px-6 py-8 lg:px-10"><div className="rounded-[2rem] border border-white/10 bg-white/[0.04] p-7 sm:p-10"><p className="text-xs font-bold uppercase tracking-[0.25em]" style={{ color: theme.primaryColor }}>{eyebrow || t("catalog")}</p><h2 className="mt-3 text-3xl font-black tracking-[-0.05em] text-white sm:text-5xl">{title || t("availableBeats")}</h2>{description && <p className="mt-3 max-w-2xl text-sm leading-6 text-white/55">{description}</p>}<Link href="#store-catalog-grid" className="mt-6 inline-flex items-center gap-2 text-xs font-black uppercase tracking-[0.16em]" style={{ color: theme.primaryColor }}><Headphones size={15} />{t("viewCatalog")}</Link></div></section>;
      if (block.type === "stats") return <section key={block.id} className="mx-auto max-w-7xl px-6 lg:px-10"><div className="rounded-[2rem] border border-white/10 bg-white/[0.04] p-7 sm:p-10"><div className="flex items-center gap-3"><BarChart3 size={18} style={{ color: theme.primaryColor }} /><div><p className="text-xs font-bold uppercase tracking-[0.22em]" style={{ color: theme.primaryColor }}>{eyebrow || t("producerProfile")}</p><h2 className="mt-2 text-2xl font-black text-white">{title}</h2></div></div>{description && <p className="mt-3 max-w-2xl text-sm text-white/55">{description}</p>}<div className="mt-8 grid gap-3 sm:grid-cols-3">{[1, 2, 3].map((index) => <div key={index} className="rounded-2xl border border-white/10 bg-black/15 p-5"><p className="text-3xl font-black text-white">{get(block, `stat${index}Value`)}</p><p className="mt-2 text-xs uppercase tracking-[0.16em] text-white/45">{get(block, `stat${index}Label`)}</p></div>)}</div></div></section>;
      if (block.type === "cta") return <section key={block.id} className="mx-auto max-w-7xl px-6 lg:px-10"><div className={`rounded-[2rem] border border-white/10 p-8 sm:p-12 ${alignment(block)}`} style={{ ...backgroundStyle(block), backgroundColor: theme.secondaryColor }}><p className="text-xs font-bold uppercase tracking-[0.25em]" style={{ color: theme.primaryColor }}>{eyebrow || t("workTogether")}</p><h2 className="mt-3 text-3xl font-black text-white sm:text-5xl">{title || producerName}</h2>{description && <p className="mx-auto mt-4 max-w-2xl text-sm leading-6 text-white/60">{description}</p>}<div className="mt-7 flex flex-wrap justify-center gap-3"><ActionLink label={get(block, "buttonLabel")} href={get(block, "buttonUrl")} primary color={theme.primaryColor} /></div></div></section>;
      if (block.type === "hero") return <section key={block.id} className="relative mx-auto max-w-7xl overflow-hidden rounded-[2rem] border border-white/10 px-7 py-14 sm:px-12 sm:py-20" style={{ ...backgroundStyle(block), backgroundColor: theme.secondaryColor }}><div className={`relative max-w-3xl ${alignment(block)}`}><p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.25em]" style={{ color: theme.primaryColor }}><Sparkles size={14} />{eyebrow || t("producerProfile")}</p><h1 className="mt-5 text-5xl font-black leading-[.95] tracking-[-0.07em] text-white sm:text-7xl">{title || producerName}</h1>{description && <p className="mt-5 max-w-2xl text-base leading-7 text-white/60">{description}</p>}<div className="mt-8 flex flex-wrap gap-3"><ActionLink label={get(block, "buttonLabel")} href={get(block, "buttonUrl")} primary color={theme.primaryColor} /></div></div></section>;
      return <section key={block.id} className="mx-auto max-w-4xl px-6 py-8 lg:px-10"><div className={`${alignment(block)} rounded-[2rem] border border-white/10 bg-white/[0.04] p-7 sm:p-10`}><p className="text-xs font-bold uppercase tracking-[0.25em]" style={{ color: theme.primaryColor }}>{eyebrow}</p><h2 className="mt-3 text-3xl font-black text-white">{title}</h2><p className="mt-4 whitespace-pre-line text-base leading-8 text-white/60">{description}</p></div></section>;
    })}
  </div>;
}
