"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { CardPayment, initMercadoPago } from "@mercadopago/sdk-react";
import { CheckCircle2, CircleX, Clock3, Disc3, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { mercadoPagoLocale, useLanguage } from "@/components/i18n/language-provider";

type NegotiationOffer = {
  id: string;
  status: string;
  amountCents: number;
  buyer: { email: string | null };
  producer: { displayName: string };
  beat: { title: string };
  license: {
    name: string;
    deliveryFormat: string;
    maxStreams: number | null;
    maxDownloads: number | null;
    maxVideos: number | null;
    commercialUse: boolean;
    exclusive: boolean;
    requiresCredit: boolean;
    terms: string | null;
  };
};

const money = (cents: number, language: string) => new Intl.NumberFormat(language === "es" ? "es-AR" : language, { style: "currency", currency: "ARS", maximumFractionDigits: 0 }).format(cents / 100);

export function OfferCheckoutPage({ offerId }: { offerId: string }) {
  const { language, t } = useLanguage();
  const [offer, setOffer] = useState<NegotiationOffer | null>(null);
  const [loading, setLoading] = useState(true);
  const [email, setEmail] = useState("");
  const [rightsAccepted, setRightsAccepted] = useState(false);
  const [platformTermsAccepted, setPlatformTermsAccepted] = useState(false);
  const [result, setResult] = useState<{ orderId: string; status: string } | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const idempotencyKeyRef = useRef<{ offerId: string; key: string } | null>(null);
  const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001/api/v1";
  const publicKey = process.env.NEXT_PUBLIC_MERCADOPAGO_PUBLIC_KEY;

  useEffect(() => {
    fetch(`${apiUrl}/offers/${offerId}`, { credentials: "include" })
      .then(async (response) => {
        const data = await response.json();
        if (!response.ok) throw new Error(data?.message || t("offerLoadError"));
        setOffer(data);
        setEmail(data.buyer?.email ?? "");
      })
      .catch((error) => toast.error(error instanceof Error ? error.message : t("offerLoadError")))
      .finally(() => setLoading(false));
  }, [apiUrl, offerId, t]);

  useEffect(() => {
    if (publicKey) initMercadoPago(publicKey, { locale: mercadoPagoLocale(language) });
  }, [language, publicKey]);

  const normalizedResultStatus = result?.status.toLowerCase();
  const resultApproved = normalizedResultStatus === "approved";
  const resultPending = ["pending", "in_process"].includes(normalizedResultStatus ?? "");
  const resultStatusLabel = resultApproved
    ? t("paymentApprovedTitle")
    : resultPending
      ? t("paymentPendingTitle")
      : t("paymentFailedTitle");

  async function submitPayment(formData: { token: string; issuer_id?: string; payment_method_id: string; installments: number }) {
    if (!email.trim()) { toast.error(t("confirmationEmailRequired")); return; }
    if (!rightsAccepted) { toast.error(t("acceptLicenseBeforePaying")); return; }
    if (!platformTermsAccepted) { toast.error(t("acceptLegalBeforePaying")); return; }
    if (submitting) return;
    setSubmitting(true);
    try {
      const idempotencyKey =
        idempotencyKeyRef.current?.offerId === offerId
          ? idempotencyKeyRef.current.key
          : crypto.randomUUID();
      idempotencyKeyRef.current = { offerId, key: idempotencyKey };
      const response = await fetch(`${apiUrl}/payments/mercadopago`, { method: "POST", credentials: "include", headers: { "Content-Type": "application/json", "Idempotency-Key": idempotencyKey }, body: JSON.stringify({ offerId, buyerEmail: email, language, acceptLicenseTerms: rightsAccepted, acceptPlatformTerms: platformTermsAccepted, token: formData.token, paymentMethodId: formData.payment_method_id, installments: formData.installments, issuerId: formData.issuer_id ? Number(formData.issuer_id) : undefined }) });
      if (response.status < 500 && idempotencyKeyRef.current?.key === idempotencyKey)
        idempotencyKeyRef.current = null;
      const data = await response.json();
      if (!response.ok) throw new Error(data?.message || t("mercadoPagoPaymentError"));
      setResult({ orderId: data.orderId, status: data.status });
    } catch (error) { toast.error(error instanceof Error ? error.message : t("paymentProcessError")); }
    finally { setSubmitting(false); }
  }

  return <main className="min-h-screen bg-[#0b0d0b] px-5 py-8 text-[#f4f3ec] sm:px-8"><div className="mx-auto max-w-2xl"><Link href="/" className="flex items-center gap-3 text-sm font-black uppercase tracking-[0.2em] text-white"><span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#d8fa6d] text-[#0b0d0b]"><Disc3 size={19} /></span>Mundo Sonoro</Link><div className="mt-12 rounded-3xl border border-white/10 bg-[#151b16] p-6 shadow-2xl sm:p-10"><p className="text-xs font-bold uppercase tracking-[0.2em] text-[#d8fa6d]">{t("offerAccepted")}</p>{loading ? <div className="flex justify-center py-16"><Loader2 className="animate-spin text-[#d8fa6d]" /></div> : !offer ? <p className="py-12 text-center text-white/55">{t("offerNotFound")}</p> : result ? <div className={`py-8 text-center rounded-2xl border ${resultApproved ? "border-[#d8fa6d]/30 bg-[#d8fa6d]/10" : resultPending ? "border-amber-300/30 bg-amber-300/10" : "border-[#ff846c]/30 bg-[#ff846c]/10"}`}>{resultApproved ? <CheckCircle2 className="mx-auto text-[#d8fa6d]" size={42} /> : resultPending ? <Clock3 className="mx-auto text-amber-300" size={42} /> : <CircleX className="mx-auto text-[#ff846c]" size={42} />}<h1 className="mt-4 text-2xl font-black">{resultStatusLabel}</h1><p className="mt-3 text-sm text-white/55">{t("orderStatus").replace("{orderId}", result.orderId).replace("{status}", resultStatusLabel)}</p><Link href="/" className="mt-6 inline-flex rounded-full bg-[#d8fa6d] px-5 py-3 text-sm font-bold text-[#0b0d0b]">{t("backToStore")}</Link></div> : offer.status !== "ACCEPTED" ? <p className="py-12 text-center text-white/55">{t("offerUnavailable")}</p> : <><h1 className="mt-3 text-3xl font-black">{offer.beat.title}</h1><p className="mt-2 text-white/55">{offer.license.name} · {t("negotiationWith")} {offer.producer.displayName}</p><div className="mt-6 rounded-2xl border border-[#d8fa6d]/25 bg-[#d8fa6d]/[0.06] p-5"><div className="flex items-center justify-between gap-4"><span className="text-sm text-white/60">{t("agreedPrice")}</span><strong className="text-2xl text-[#d8fa6d]">{money(offer.amountCents, language)}</strong></div><p className="mt-3 text-xs leading-5 text-white/50">{t("offerPaymentDetails").replace("{format}", offer.license.deliveryFormat)}</p></div><div className="mt-5 rounded-2xl border border-white/10 bg-white/[0.04] p-4 text-xs leading-5 text-white/65"><p className="font-bold text-white">{t("rightsSummary")}</p><p className="mt-2">{t("streamsLabel")}: {offer.license.maxStreams ?? t("unlimited")} · {t("downloadsLabel")}: {offer.license.maxDownloads ?? t("unlimited")} · {t("videosLabel")}: {offer.license.maxVideos ?? t("unlimited")}.</p><p>{t("commercialUse")}: {offer.license.commercialUse ? t("yes") : t("no")} · {t("exclusive")}: {offer.license.exclusive ? t("yes") : t("no")} · {offer.license.requiresCredit ? t("creditRequired") : t("creditNotRequired")}</p>{offer.license.terms && <p className="mt-2 whitespace-pre-wrap">{t("conditions")}: {offer.license.terms}</p>}<p className="mt-2"><strong className="text-white">{t("masterRights")}:</strong> {t("masterTerms")} <strong className="text-white">{t("compositionRights")} / {t("publishingRights")}:</strong> {t("compositionPublishingTerms")}</p><label className="mt-4 flex cursor-pointer items-start gap-2 text-sm text-white/80"><input type="checkbox" checked={rightsAccepted} onChange={(event) => setRightsAccepted(event.target.checked)} className="mt-1 accent-[#d8fa6d]" /><span>{t("acceptRightsAndTerms")}</span></label><label className="mt-4 flex cursor-pointer items-start gap-2 text-sm text-white/80"><input type="checkbox" checked={platformTermsAccepted} onChange={(event) => setPlatformTermsAccepted(event.target.checked)} className="mt-1 accent-[#d8fa6d]" /><span>{t("legalCheckoutConsent")} <Link href="/legal/terms" target="_blank" className="font-semibold text-[#d8fa6d]">{t("legalTermsTitle")}</Link> {t("and")} <Link href="/legal/privacy" target="_blank" className="font-semibold text-[#d8fa6d]">{t("legalPrivacyTitle")}</Link>.</span></label></div><label className="mt-6 block"><span className="mb-2 block text-sm font-semibold text-white/70">{t("confirmationEmail")}</span><input required type="email" value={email} onChange={(event) => setEmail(event.target.value)} className="w-full rounded-xl border border-white/15 bg-white/[0.06] px-4 py-3 text-white outline-none focus:border-[#d8fa6d]" /></label>{publicKey ? <fieldset disabled={!rightsAccepted || !platformTermsAccepted || submitting} className={`mt-6 ${!rightsAccepted || !platformTermsAccepted || submitting ? "opacity-50" : ""}`}><CardPayment initialization={{ amount: offer.amountCents / 100 }} onSubmit={submitPayment} /></fieldset> : <p className="mt-6 rounded-xl bg-[#ff846c]/10 p-4 text-sm text-[#ffb2a3]">{t("mercadoPagoNotConfigured")}</p>}</>}</div></div></main>;
}
