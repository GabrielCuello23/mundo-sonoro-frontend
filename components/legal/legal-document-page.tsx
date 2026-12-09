"use client";

import Link from "next/link";
import { ArrowLeft, ExternalLink, FileText, ShieldCheck } from "lucide-react";
import { useLanguage } from "@/components/i18n/language-provider";

type DocumentType = "terms" | "privacy" | "cookies" | "refunds" | "content";

const documentConfig: Record<
  DocumentType,
  { title: string; intro: string; sections: Array<[string, string]> }
> = {
  terms: {
    title: "legalTermsTitle",
    intro: "legalTermsIntro",
    sections: [
      ["legalTermsScopeTitle", "legalTermsScopeBody"],
      ["legalTermsAccountTitle", "legalTermsAccountBody"],
      ["legalTermsMarketplaceTitle", "legalTermsMarketplaceBody"],
      ["producerRefundTitle", "producerRefundTerms"],
      ["legalTermsConductTitle", "legalTermsConductBody"],
    ],
  },
  privacy: {
    title: "legalPrivacyTitle",
    intro: "legalPrivacyIntro",
    sections: [
      ["legalPrivacyDataTitle", "legalPrivacyDataBody"],
      ["legalPrivacyUseTitle", "legalPrivacyUseBody"],
      ["legalPrivacyRightsTitle", "legalPrivacyRightsBody"],
      ["legalPrivacyContactTitle", "legalPrivacyContactBody"],
    ],
  },
  cookies: {
    title: "legalCookiesTitle",
    intro: "legalCookiesIntro",
    sections: [
      ["legalCookiesTypesTitle", "legalCookiesTypesBody"],
      ["legalCookiesProvidersTitle", "legalCookiesProvidersBody"],
      ["legalCookiesControlTitle", "legalCookiesControlBody"],
      ["legalCookiesChangesTitle", "legalCookiesChangesBody"],
    ],
  },
  refunds: {
    title: "legalRefundsTitle",
    intro: "legalRefundsIntro",
    sections: [
      ["legalRefundsInfoTitle", "legalRefundsInfoBody"],
      ["legalRefundsWithdrawalTitle", "legalRefundsWithdrawalBody"],
      ["legalRefundsDigitalTitle", "legalRefundsDigitalBody"],
      ["legalRefundsRequestTitle", "legalRefundsRequestBody"],
    ],
  },
  content: {
    title: "legalContentTitle",
    intro: "legalContentIntro",
    sections: [
      ["legalContentRightsTitle", "legalContentRightsBody"],
      ["legalContentLicenseTitle", "legalContentLicenseBody"],
      ["legalContentProhibitedTitle", "legalContentProhibitedBody"],
      ["legalContentResponsibilityTitle", "legalContentResponsibilityBody"],
    ],
  },
};

const legalEmail = process.env.NEXT_PUBLIC_LEGAL_EMAIL?.trim() || "estudioaws9@gmail.com";
const legalEntity = process.env.NEXT_PUBLIC_LEGAL_ENTITY?.trim() || "Gabriel Maximiliano Cuello";

export function LegalDocumentPage({ type }: { type: DocumentType }) {
  const { t } = useLanguage();
  const config = documentConfig[type];

  return (
    <main className="min-h-screen bg-[#0b0d0b] px-6 py-10 text-[#f4f3ec] sm:py-16">
      <div className="mx-auto max-w-4xl">
        <Link href="/" className="inline-flex items-center gap-2 text-sm font-bold text-[#d8fa6d] hover:text-white">
          <ArrowLeft size={16} /> {t("legalBack")}
        </Link>
        <header className="mt-12 rounded-[2rem] border border-white/10 bg-[#151b16] p-7 shadow-2xl sm:p-12">
          <div className="flex items-start gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#d8fa6d] text-[#0b0d0b]"><FileText size={22} /></div>
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#d8fa6d]">{t("legalNotice")}</p>
              <h1 className="mt-3 text-4xl font-black tracking-[-0.06em] text-white sm:text-5xl">{t(config.title)}</h1>
              <p className="mt-4 text-sm text-white/45">{t("legalUpdated").replace("{date}", t("legalEffectiveDate"))}</p>
            </div>
          </div>
          <p className="mt-8 max-w-3xl text-base leading-8 text-white/65">{t(config.intro)}</p>
        </header>

        <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {(["terms", "privacy", "cookies", "refunds", "content"] as DocumentType[]).map((item) => (
            <Link key={item} href={`/legal/${item}`} className={`rounded-xl border px-4 py-3 text-xs font-bold transition ${item === type ? "border-[#d8fa6d] bg-[#d8fa6d]/10 text-[#d8fa6d]" : "border-white/10 text-white/55 hover:border-white/25 hover:text-white"}`}>
              {t(documentConfig[item].title)}
            </Link>
          ))}
        </div>

        <article className="mt-6 space-y-4">
          {config.sections.map(([title, body], index) => (
            <section id={type === "refunds" && index === 1 ? "withdrawal" : undefined} key={title} className="rounded-[1.5rem] border border-white/10 bg-[#151b16] p-6 sm:p-8">
              <h2 className="text-xl font-black text-white">{index + 1}. {t(title)}</h2>
              <p className="mt-4 whitespace-pre-line text-sm leading-7 text-white/60">{t(body)}</p>
            </section>
          ))}
        </article>

        {type === "refunds" && (
          <a href={`mailto:${legalEmail}?subject=${encodeURIComponent(t("legalWithdrawalAction"))}`} className="mt-6 inline-flex rounded-full bg-[#d8fa6d] px-5 py-3 text-sm font-bold text-[#0b0d0b] transition hover:bg-white">
            {t("legalWithdrawalAction")}
          </a>
        )}

        <aside className="mt-6 rounded-[1.5rem] border border-[#d8fa6d]/25 bg-[#d8fa6d]/[0.06] p-6 sm:p-8">
          <div className="flex gap-3">
            <ShieldCheck className="mt-0.5 shrink-0 text-[#d8fa6d]" size={20} />
            <div>
              <h2 className="font-bold text-white">{t("legalContactTitle")}</h2>
              <p className="mt-2 text-sm leading-6 text-white/60">{t("legalContactBody").replace("{entity}", legalEntity)}</p>
              <a className="mt-3 inline-flex items-center gap-2 text-sm font-bold text-[#d8fa6d] hover:text-white" href={`mailto:${legalEmail}`}>
                {legalEmail} <ExternalLink size={14} />
              </a>
            </div>
          </div>
        </aside>

        <nav className="mt-8 flex flex-wrap gap-x-5 gap-y-3 text-xs text-white/40">
          <Link href="/legal/terms" className="hover:text-white">{t("legalTermsTitle")}</Link>
          <Link href="/legal/privacy" className="hover:text-white">{t("legalPrivacyTitle")}</Link>
          <Link href="/legal/cookies" className="hover:text-white">{t("legalCookiesTitle")}</Link>
          <Link href="/legal/refunds" className="hover:text-white">{t("legalRefundsTitle")}</Link>
          <Link href="/legal/content" className="hover:text-white">{t("legalContentTitle")}</Link>
        </nav>
      </div>
    </main>
  );
}
