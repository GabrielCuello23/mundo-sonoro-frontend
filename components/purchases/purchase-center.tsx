"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowDownToLine, ArrowLeft, Disc3, Loader2 } from "lucide-react";
import { useLanguage } from "@/components/i18n/language-provider";

type Purchase = {
  id: string;
  currency: string;
  totalCents: number;
  status: string;
  createdAt: string;
  items: Array<{
    id: string;
    title: string;
    licenseName: string;
    contract: { content: string; status: string } | null;
  }>;
};

type Download = {
  orderItemId: string;
  title: string;
  licenseName: string;
  role: string;
  label: string;
  fileName: string;
  url: string | null;
  replaced: boolean;
};

type UnavailableFile = { title: string; label: string; fileName: string };
type DownloadHistoryEntry = { title: string; fileName: string | null; createdAt: string };

export function PurchaseCenter({ purchaseId, initialToken }: { purchaseId: string; initialToken: string }) {
  const { language, t } = useLanguage();
  const [purchase, setPurchase] = useState<Purchase | null>(null);
  const [downloads, setDownloads] = useState<Download[]>([]);
  const [unavailableFiles, setUnavailableFiles] = useState<UnavailableFile[]>([]);
  const [downloadHistory, setDownloadHistory] = useState<DownloadHistoryEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [contractPdf, setContractPdf] = useState<string | null>(null);
  const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001/api/v1";

  useEffect(() => {
    if (initialToken) {
      sessionStorage.setItem(`purchase-token:${purchaseId}`, initialToken);
      window.history.replaceState({}, "", window.location.pathname);
    }
    const savedToken = initialToken || sessionStorage.getItem(`purchase-token:${purchaseId}`) || "";
    const headers = savedToken ? { "x-purchase-access-token": savedToken } : undefined;
    Promise.all([
      fetch(`${apiUrl}/purchases/${purchaseId}`, { credentials: "include", headers }),
      fetch(`${apiUrl}/purchases/${purchaseId}/contracts`, { credentials: "include", headers }),
    ])
      .then(async ([purchaseResponse, contractResponse]) => {
        if (!purchaseResponse.ok || !contractResponse.ok) throw new Error("purchase_unavailable");
        const purchaseData: Purchase = await purchaseResponse.json();
        const contractData = await contractResponse.json();
        setPurchase(purchaseData);
        if (purchaseData.status === "PAID") {
          const downloadResponse = await fetch(`${apiUrl}/purchases/${purchaseId}/downloads`, { credentials: "include", headers });
          if (downloadResponse.ok) {
            const downloadData = await downloadResponse.json();
            setDownloads(downloadData.downloads ?? []);
            setUnavailableFiles(downloadData.unavailableFiles ?? []);
          }
          const historyResponse = await fetch(`${apiUrl}/purchases/${purchaseId}/downloads/history`, { credentials: "include", headers });
          if (historyResponse.ok) setDownloadHistory((await historyResponse.json()).downloads ?? []);
        }
        if (contractData.contracts?.some((item: { contract: unknown }) => item.contract)) {
          const pdfResponse = await fetch(`${apiUrl}/purchases/${purchaseId}/contracts.pdf`, { credentials: "include", headers });
          if (pdfResponse.ok) setContractPdf(URL.createObjectURL(await pdfResponse.blob()));
        }
      })
      .catch(() => setError(true))
      .finally(() => setLoading(false));
  }, [apiUrl, initialToken, purchaseId]);

  useEffect(() => () => {
    if (contractPdf) URL.revokeObjectURL(contractPdf);
  }, [contractPdf]);

  const money = (cents: number, currency: string) => new Intl.NumberFormat(language, { style: "currency", currency }).format(cents / 100);
  return (
    <main className="min-h-screen bg-[#0b0d0b] px-5 py-8 text-[#f4f3ec] sm:px-8">
      <div className="mx-auto max-w-3xl">
        <Link href="/" className="flex items-center gap-3 text-sm font-black uppercase tracking-[0.2em] text-white">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#d8fa6d] text-[#0b0d0b]"><Disc3 size={19} /></span>
          Mundo Sonoro
        </Link>
        <section className="mt-12 rounded-3xl border border-white/10 bg-[#151b16] p-6 shadow-2xl sm:p-10">
          {loading ? <div className="flex justify-center py-16"><Loader2 className="animate-spin text-[#d8fa6d]" /></div> : error || !purchase ? <div className="py-12 text-center"><h1 className="text-2xl font-black">{t("purchaseLoadError")}</h1><p className="mt-4 text-sm text-white/60">{t("purchaseRecoveryHint")}</p><Link href={`/login?returnTo=${encodeURIComponent(`/purchase/${purchaseId}`)}`} className="mt-5 block text-sm font-bold text-[#d8fa6d]">{t("signIn")}</Link><Link href="/" className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-[#d8fa6d]"><ArrowLeft size={16} />{t("purchaseBack")}</Link></div> : <>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#d8fa6d]">{t("purchaseCenter")}</p>
            <h1 className="mt-3 text-3xl font-black">{t("purchaseTitle")}</h1>
            <Link href="/purchases" className="mt-3 inline-flex text-sm font-semibold text-[#d8fa6d]">{t("purchasesTitle")}</Link>
            <p className="mt-2 text-sm text-white/55">{new Intl.DateTimeFormat(language, { dateStyle: "long" }).format(new Date(purchase.createdAt))} · {purchase.id.slice(0, 8)}</p>
            <div className="mt-6 rounded-2xl border border-white/10 bg-white/[0.04] p-5">
              <p className="text-sm text-white/55">{t("purchaseAmount")}</p>
              <p className="mt-1 text-2xl font-black text-[#d8fa6d]">{money(purchase.totalCents, purchase.currency)}</p>
            </div>
            {purchase.status !== "PAID" && <div role="status" className="mt-6 rounded-xl border border-amber-300/30 bg-amber-300/5 p-4 text-sm leading-6 text-amber-100"><p>{t(["REJECTED", "CANCELLED"].includes(purchase.status) ? "purchasePaymentFailed" : ["REFUNDED", "CHARGED_BACK"].includes(purchase.status) ? "purchasePaymentRefunded" : "purchasePaymentPending")}</p>{!["REJECTED", "CANCELLED", "REFUNDED", "CHARGED_BACK"].includes(purchase.status) && <button type="button" onClick={() => window.location.reload()} className="mt-3 font-semibold underline">{t("purchaseRecheckPayment")}</button>}</div>}
            <h2 className="mt-8 text-lg font-bold">{t("purchaseFiles")}</h2>
            {downloads.length ? <div className="mt-3 space-y-2">{downloads.map((file, index) => <div key={`${file.orderItemId}:${file.role}:${index}`} className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-white/10 p-4"><div><p className="font-semibold">{file.title} · {file.label || file.fileName} {file.replaced && <span className="ml-2 rounded-full bg-[#d8fa6d]/10 px-2 py-1 text-xs text-[#d8fa6d]">{t("purchaseReplacedVersion")}</span>}</p><p className="mt-1 text-xs text-white/45">{file.licenseName} · {file.fileName}</p></div>{file.url && <a href={file.url} className="inline-flex items-center gap-2 rounded-full bg-[#d8fa6d] px-4 py-2 text-sm font-bold text-[#0b0d0b]"><ArrowDownToLine size={16} />{t("download")}</a>}</div>)}</div> : purchase.status === "PAID" && unavailableFiles.length === 0 && <p className="mt-3 rounded-xl border border-white/10 p-4 text-sm leading-6 text-white/60">{t("purchaseNoFiles")}</p>}
            {unavailableFiles.length > 0 && <p className="mt-3 rounded-xl border border-[#ff846c]/30 bg-[#ff846c]/[0.06] p-4 text-sm leading-6 text-[#ffd1c8]">{t("purchaseUnavailableFiles")} {unavailableFiles.map((file) => `${file.title} · ${file.label || file.fileName}`).join(", ")}</p>}
            <h2 className="mt-8 text-lg font-bold">{t("purchaseHistory")}</h2>
            {downloadHistory.length ? <ul className="mt-3 space-y-2">{downloadHistory.map((entry, index) => <li key={`${entry.createdAt}:${index}`} className="flex flex-wrap justify-between gap-2 rounded-xl border border-white/10 px-4 py-3 text-sm"><span>{entry.title} · {entry.fileName ?? t("purchaseFiles")}</span><time className="text-white/45">{new Intl.DateTimeFormat(language, { dateStyle: "medium", timeStyle: "short" }).format(new Date(entry.createdAt))}</time></li>)}</ul> : <p className="mt-3 text-sm text-white/50">{t("purchaseNoHistory")}</p>}
            <h2 className="mt-8 text-lg font-bold">{t("purchaseContract")}</h2>
            {purchase.items.some((item) => item.contract) ? <><div className="mt-3 space-y-3">{purchase.items.filter((item) => item.contract).map((item) => <article key={item.id} className="rounded-xl border border-white/10 p-4"><h3 className="font-semibold">{item.title} · {item.licenseName}</h3><pre className="mt-3 max-h-64 overflow-auto whitespace-pre-wrap text-xs leading-5 text-white/60">{item.contract?.content}</pre></article>)}</div>{contractPdf && <a href={contractPdf} download={`mundo-sonoro-contratos-${purchase.id.slice(0, 8)}.pdf`} className="mt-4 inline-flex items-center gap-2 rounded-full border border-[#d8fa6d]/40 px-4 py-2 text-sm font-bold text-[#d8fa6d]"><ArrowDownToLine size={16} />{t("purchaseDownloadContract")}</a>}</> : <p className="mt-3 text-sm text-white/55">{t("purchaseNoContract")}</p>}
          </>}
        </section>
      </div>
    </main>
  );
}
