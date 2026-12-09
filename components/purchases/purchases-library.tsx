"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeft, Disc3, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { useLanguage } from "@/components/i18n/language-provider";

type PurchaseSummary = {
  id: string;
  status: string;
  currency: string;
  totalCents: number;
  createdAt: string;
  items: Array<{ id: string; title: string; licenseName: string }>;
};
type DigitalPurchase = { id: string; status: string; currency: string; priceCents: number; createdAt: string; licenseName: string; product: { title: string } };

export function PurchasesLibrary() {
  const { language, t } = useLanguage();
  const [purchases, setPurchases] = useState<PurchaseSummary[]>([]);
  const [kits, setKits] = useState<DigitalPurchase[]>([]);
  const [kitsLoading, setKitsLoading] = useState(true);
  const [kitContracts, setKitContracts] = useState<Record<string, string>>({});
  const [kitFiles, setKitFiles] = useState<Record<string, Array<{ id: string; label: string; downloadUrl: string | null }>>>({});
  const [loading, setLoading] = useState(true);
  const [unauthorized, setUnauthorized] = useState(false);
  const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001/api/v1";

  useEffect(() => {
    fetch(`${apiUrl}/purchases?page=1&pageSize=50`, { credentials: "include" })
      .then(async (response) => {
        if (response.status === 401 || response.status === 403) {
          setUnauthorized(true);
          return;
        }
        if (!response.ok) throw new Error("purchases_unavailable");
        const firstPage = await response.json();
        const pages = Array.from({ length: Math.max(0, firstPage.pagination.totalPages - 1) }, (_, index) => index + 2);
        const otherPages = await Promise.all(pages.map(async (page) => {
          const pageResponse = await fetch(`${apiUrl}/purchases?page=${page}&pageSize=50`, { credentials: "include" });
          if (!pageResponse.ok) throw new Error("purchases_unavailable");
          return pageResponse.json();
        }));
        setPurchases([...(firstPage.items ?? []), ...otherPages.flatMap((page) => page.items ?? [])]);
      })
      .catch(() => setUnauthorized(true))
      .finally(() => setLoading(false));
  }, [apiUrl]);

  useEffect(() => {
    fetch(`${apiUrl}/digital-purchases/mine`, { credentials: "include" })
      .then(async (response) => { if (response.status === 401 || response.status === 403) return; if (!response.ok) throw new Error(); setKits(await response.json()); })
      .catch(() => toast.error(t("purchaseLoadError")))
      .finally(() => setKitsLoading(false));
  }, [apiUrl, t]);

  const downloadKit = async (id: string) => {
    try {
      const response = await fetch(`${apiUrl}/digital-purchases/${id}/downloads`, { credentials: "include" });
      if (!response.ok) throw new Error();
      const data = await response.json();
      setKitFiles((current) => ({ ...current, [id]: data.files ?? [] }));
    } catch { toast.error(t("purchaseLoadError")); }
  };

  const showKitContract = async (id: string) => {
    try {
      const response = await fetch(`${apiUrl}/digital-purchases/${id}/contract`, { credentials: "include" });
      if (!response.ok) throw new Error();
      const data = await response.json();
      setKitContracts((current) => ({ ...current, [id]: data.content }));
    } catch { toast.error(t("purchaseLoadError")); }
  };

  return (
    <main className="min-h-screen bg-[#0b0d0b] px-5 py-8 text-[#f4f3ec] sm:px-8">
      <div className="mx-auto max-w-3xl">
        <Link href="/" className="flex items-center gap-3 text-sm font-black uppercase tracking-[0.2em] text-white">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#d8fa6d] text-[#0b0d0b]"><Disc3 size={19} /></span>
          Mundo Sonoro
        </Link>
        <section className="mt-12 rounded-3xl border border-white/10 bg-[#151b16] p-6 shadow-2xl sm:p-10">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#d8fa6d]">{t("purchaseCenter")}</p>
          <h1 className="mt-3 text-3xl font-black">{t("purchasesTitle")}</h1>
          {loading || kitsLoading ? <div className="flex justify-center py-16"><Loader2 className="animate-spin text-[#d8fa6d]" /></div> : unauthorized ? <p className="mt-6 rounded-xl border border-white/10 p-4 text-sm text-white/60">{t("purchasesSignIn")} <Link href="/login?returnTo=%2Fpurchases" className="text-[#d8fa6d]">{t("signIn")}</Link></p> : purchases.length === 0 && kits.length === 0 ? <p className="mt-6 rounded-xl border border-white/10 p-4 text-sm text-white/60">{t("purchasesEmpty")}</p> : <div className="mt-6 space-y-3">{purchases.map((purchase) => <article key={purchase.id} className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-white/10 p-5"><div><p className="font-bold">{purchase.items.map((item) => item.title).join(", ")}</p><p className="mt-1 text-sm text-white/55">{purchase.items.map((item) => item.licenseName).join(" · ")}</p><p className="mt-2 text-xs text-white/40">{new Intl.DateTimeFormat(language, { dateStyle: "medium" }).format(new Date(purchase.createdAt))} · {purchase.id.slice(0, 8)} · {purchase.status}</p></div><div className="flex items-center gap-4"><strong className="text-[#d8fa6d]">{new Intl.NumberFormat(language, { style: "currency", currency: purchase.currency }).format(purchase.totalCents / 100)}</strong><Link href={`/purchase/${purchase.id}`} className="rounded-full border border-[#d8fa6d]/40 px-4 py-2 text-sm font-bold text-[#d8fa6d]">{t("purchasesOpen")}</Link></div></article>)}{kits.map((kit) => <article key={kit.id} className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-white/10 p-5"><div><p className="font-bold">{kit.product.title}</p><p className="mt-1 text-sm text-white/55">{t("soundKits")} · {kit.licenseName}</p><p className="mt-2 text-xs text-white/40">{new Intl.DateTimeFormat(language, { dateStyle: "medium" }).format(new Date(kit.createdAt))} · {kit.id.slice(0, 8)} · {kit.status}</p></div><div className="flex items-center gap-4"><strong className="text-[#d8fa6d]">{new Intl.NumberFormat(language, { style: "currency", currency: kit.currency }).format(kit.priceCents / 100)}</strong>{kit.status === "PAID" && <button type="button" onClick={() => void downloadKit(kit.id)} className="rounded-full border border-[#d8fa6d]/40 px-4 py-2 text-sm font-bold text-[#d8fa6d]">{t("downloadKit")}</button>}{kit.status === "PAID" && <button type="button" onClick={() => void showKitContract(kit.id)} className="rounded-full border border-white/30 px-4 py-2 text-sm font-bold">{t("kitContract")}</button>}</div>{kitContracts[kit.id] && <pre className="w-full whitespace-pre-wrap text-sm text-white/70">{kitContracts[kit.id]}</pre>}{kitFiles[kit.id]?.map((file) => file.downloadUrl && <a key={file.id} href={file.downloadUrl} target="_blank" rel="noreferrer" className="block w-full text-sm text-[#d8fa6d] underline">{file.label}</a>)}</article>)}</div>}
          <Link href="/" className="mt-8 inline-flex items-center gap-2 text-sm font-bold text-white/60"><ArrowLeft size={16} />{t("purchaseBack")}</Link>
        </section>
      </div>
    </main>
  );
}
