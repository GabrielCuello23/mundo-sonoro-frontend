"use client";
import { apiErrorMessage } from "@/lib/api-error";

import { useCallback, useEffect, useMemo, useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import { CardPayment, initMercadoPago } from "@mercadopago/sdk-react";
import { CheckCircle2, Disc3, ExternalLink, Loader2, X } from "lucide-react";
import { toast } from "sonner";
import {
  LanguageSwitcher,
  mercadoPagoLocale,
  useLanguage,
} from "@/components/i18n/language-provider";
import { isReadyProd } from "@/lib/platform-readiness";

type SubscriptionStatus = {
  status: "TRIAL" | "ACTIVE" | "EXPIRED" | "PAST_DUE" | "CANCELLED";
  plan: "FREE" | "MONTHLY" | "PRO";
  subscriptionPlan: "MONTHLY" | "PRO";
  planActive: boolean;
  isTrial: boolean;
  isActive: boolean;
  isFree: boolean;
  isPaid: boolean;
  sixMonthPromoAvailable: boolean;
  accessSource: "TRIAL" | "FREE_ACCESS" | "PAID" | "NONE";
  canUpload: boolean;
  beatCount: number;
  beatLimit: number | null;
  trialEndsAt: string;
  freeAccessEndsAt: string | null;
  currentPeriodEndsAt: string | null;
  monthlyPrice: number;
  currency: string;
  plans: {
    MONTHLY: { price: number; currency: string };
    PRO: { price: number; currency: string };
  };
};

type ProducerPlan = "MONTHLY" | "PRO";

const apiUrl =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001/api/v1";
const backofficeUrl =
  process.env.NEXT_PUBLIC_BACKOFFICE_URL || "http://localhost:5173";

function formatSubscriptionPrice(
  amount: number,
  currency: string,
  language: string,
) {
  return new Intl.NumberFormat(language === "es" ? "es-AR" : language, {
    style: "currency",
    currency,
    maximumFractionDigits: 0,
  }).format(amount);
}

export function SubscriptionCheckout() {
  const { language, t } = useLanguage();
  const [status, setStatus] = useState<SubscriptionStatus | null>(null);
  const [loading, setLoading] = useState(true);
  const [redirectingToMercadoPago, setRedirectingToMercadoPago] =
    useState(false);
  const [ticketCode, setTicketCode] = useState("");
  const ticketInputRef = useRef<HTMLInputElement>(null);
  const [redeemingTicket, setRedeemingTicket] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState<ProducerPlan>("MONTHLY");
  const publicKey = process.env.NEXT_PUBLIC_MERCADOPAGO_PUBLIC_KEY;

  const loadStatus = useCallback(async () => {
    setLoading(true);
    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), 8000);
    try {
      const response = await fetch(`${apiUrl}/producer/subscription`, {
        credentials: "include",
        signal: controller.signal,
      });
      const data = await response.json();
      if (!response.ok) throw new Error(apiErrorMessage(data, t));
      const nextStatus = data as SubscriptionStatus;
      setStatus(nextStatus);
      if (new URLSearchParams(window.location.search).get("plan") !== "PRO")
        setSelectedPlan(nextStatus.subscriptionPlan);
    } catch (caught) {
      toast.error(
        caught instanceof DOMException && caught.name === "AbortError"
          ? t("serverTimeout")
          : caught instanceof Error
            ? caught.message
            : t("loadPlanError"),
      );
    } finally {
      window.clearTimeout(timeout);
      setLoading(false);
    }
  }, [t]);

  useEffect(() => {
    void loadStatus();
    const query = new URLSearchParams(window.location.search);
    if (query.get("plan") === "PRO") setSelectedPlan("PRO");
    const paymentId =
      query.get("payment_id") ?? query.get("collection_id");
    const orderId = query.get("order_id");
    if (orderId) {
      void (async () => {
        try {
          const response = await fetch(
            `${apiUrl}/payments/mercadopago/subscription/order-sync?orderId=${encodeURIComponent(orderId)}`,
            { credentials: "include" },
          );
          const data = await response.json().catch(() => ({}));
          if (!response.ok)
            throw new Error(apiErrorMessage(data, t));
          if (data.status === "processed" || data.status === "approved") {
            toast.success(t("paymentApprovedToast"));
            await loadStatus();
          } else {
            toast.info(t("paymentPending").replace("{status}", data.status));
          }
        } catch (caught) {
          toast.error(
            caught instanceof Error ? caught.message : t("paymentError"),
          );
        }
      })();
    } else if (paymentId) {
      void (async () => {
        try {
          const response = await fetch(
            `${apiUrl}/payments/mercadopago/subscription/sync?paymentId=${encodeURIComponent(paymentId)}`,
            { credentials: "include" },
          );
          const data = await response.json().catch(() => ({}));
          if (!response.ok)
            throw new Error(apiErrorMessage(data, t));
          if (data.status === "approved") {
            toast.success(t("paymentApprovedToast"));
            await loadStatus();
          } else {
            toast.info(t("paymentPending").replace("{status}", data.status));
          }
        } catch (caught) {
          toast.error(
            caught instanceof Error ? caught.message : t("paymentError"),
          );
        }
      })();
    }
    if (!isReadyProd) {
      return;
    }
    if (publicKey) {
      try {
        initMercadoPago(publicKey, { locale: mercadoPagoLocale(language) });
      } catch {
        toast.error(t("checkoutInitError"));
      }
    } else {
      toast.error(t("missingPublicKey"));
    }
  }, [publicKey, language, loadStatus, t]);

  useEffect(() => {
    if (
      !loading &&
      new URLSearchParams(window.location.search).get("mode") === "code"
    ) {
      ticketInputRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
      ticketInputRef.current?.focus();
    }
  }, [loading]);

  const submitPayment = useCallback(async (formData: {
    token: string;
    payment_method_id: string;
    installments: number;
    issuer_id?: string;
  }) => {
    try {
      const response = await fetch(
        `${apiUrl}/payments/mercadopago/subscription`,
        {
          method: "POST",
          credentials: "include",
          headers: {
            "Content-Type": "application/json",
            "Idempotency-Key": crypto.randomUUID(),
          },
          body: JSON.stringify({
            plan: selectedPlan,
            token: formData.token,
            paymentMethodId: formData.payment_method_id,
            installments: formData.installments,
            issuerId: formData.issuer_id
              ? Number(formData.issuer_id)
              : undefined,
          }),
        },
      );
      const data = await response.json();
      if (!response.ok) throw new Error(apiErrorMessage(data, t));
      if (data.status === "approved") {
        toast.success(t("paymentApprovedToast"));
        await loadStatus();
      } else toast.info(t("paymentPending").replace("{status}", data.status));
    } catch (caught) {
      toast.error(caught instanceof Error ? caught.message : t("paymentError"));
    }
  }, [loadStatus, selectedPlan, t]);

  async function payWithMercadoPago() {
    setRedirectingToMercadoPago(true);
    try {
      const response = await fetch(
        `${apiUrl}/payments/mercadopago/subscription-order`,
        {
          method: "POST",
          credentials: "include",
          headers: {
            "Content-Type": "application/json",
            "Idempotency-Key": crypto.randomUUID(),
          },
          body: JSON.stringify({ plan: selectedPlan }),
        },
      );
      const data = await response.json().catch(() => ({}));
      const serverMessage =
        data?.message ??
        (typeof data?.error === "string" ? data.error : data?.error?.message);
      if (!response.ok || !data.checkoutUrl)
        throw new Error(serverMessage || t("paymentError"));
      window.location.assign(data.checkoutUrl);
    } catch (caught) {
      setRedirectingToMercadoPago(false);
      toast.error(
        caught instanceof Error ? caught.message : t("paymentError"),
      );
    }
  }

  async function redeemFreeTicket(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const normalizedCode = ticketCode.replace(/\D/g, "").slice(0, 9);
    setTicketCode(normalizedCode);
    if (normalizedCode.length !== 9) {
      toast.error(t("freeTicketFormatError"));
      return;
    }

    setRedeemingTicket(true);
    try {
      const response = await fetch(`${apiUrl}/producer/subscription/redeem-ticket`, {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ code: normalizedCode, plan: selectedPlan }),
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok) {
        const message = Array.isArray(data?.message)
          ? data.message.join(", ")
          : data?.message ??
            (typeof data?.error === "string"
              ? data.error
              : data?.error?.message);
        throw new Error(
          message === "SUBSCRIPTION_TICKET_PLAN_MISMATCH"
            ? t("ticketPlanMismatch")
            : message === "SIX_MONTH_PROMO_LIMIT_REACHED"
              ? t("sixMonthPromoLimitReached")
              : message || t("freeTicketRedeemError"),
        );
      }
      setTicketCode("");
      const months = Number(data.accessDurationMonths) || 1;
      toast.success(
        months === 1
          ? t("freeTicketActivatedOneMonth")
          : t("freeTicketActivatedMultipleMonths").replace("{months}", String(months)),
      );
      await loadStatus();
    } catch (caught) {
      toast.error(
        caught instanceof Error ? caught.message : t("freeTicketRedeemError"),
      );
    } finally {
      setRedeemingTicket(false);
    }
  }

  const selectedPlanPrice = status?.plans?.[selectedPlan]?.price ?? 1;
  const cardPaymentInitialization = useMemo(
    () => ({ amount: selectedPlanPrice }),
    [selectedPlanPrice],
  );
  const selectedPlanCurrency = status?.plans?.[selectedPlan]?.currency ?? status?.currency ?? "ARS";
  const selectedPlanIsActive = status?.isPaid && status.subscriptionPlan === selectedPlan;

  return (
    <main className="min-h-screen bg-[#0b0d0b] px-6 py-10 text-[#f4f3ec] sm:py-16">
      <div className="mx-auto max-w-3xl">
        <div className="mb-8 flex items-center justify-between">
          <Link
            href="/"
            className="flex items-center gap-3 text-sm font-black uppercase tracking-[0.2em] text-white"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#d8fa6d] text-[#0b0d0b]">
              <Disc3 size={19} />
            </span>
            Mundo Sonoro
          </Link>
          <LanguageSwitcher dark />
          <Link
            href="/"
            className="rounded-full p-2 text-white/50 hover:bg-white/10 hover:text-white"
            aria-label={t("checkoutClose")}
          >
            <X size={20} />
          </Link>
        </div>
        <div className="rounded-3xl border border-white/10 bg-[#151b16] p-6 shadow-2xl sm:p-10">
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#d8fa6d]">
            {t("planProducer")}
          </p>
          <h1 className="mt-3 text-4xl font-black tracking-[-0.06em] text-white">
            {t("uploadUnlimited")}
          </h1>
          <p className="mt-4 max-w-xl leading-7 text-white/55">
            {t("planDescription")}
          </p>
          {loading ? (
            <div className="mt-8 flex items-center gap-2 text-sm text-white/50">
              <Loader2 size={17} className="animate-spin" />
              {t("loadingPlan")}
            </div>
          ) : status?.isActive && status.isFree && status.canUpload && status.subscriptionPlan === selectedPlan ? (
            <div className="mt-8 rounded-2xl border border-[#d8fa6d]/30 bg-[#d8fa6d]/10 p-5">
              <div className="flex items-center gap-3">
                <CheckCircle2 className="text-[#d8fa6d]" size={23} />
                <div>
                  <p className="font-bold text-white">{t("freePlanActive")}</p>
                  <p className="mt-1 text-sm text-white/55">
                    {t("freeAccessBeatUsage")
                      .replace("{used}", new Intl.NumberFormat(language).format(status.beatCount))
                      .replace("{limit}", new Intl.NumberFormat(language).format(status.beatLimit ?? 20))}
                  </p>
                  <p className="mt-1 text-sm text-white/55">
                    {status.isTrial
                      ? t("trialUntil").replace("{date}", new Intl.DateTimeFormat(language === "es" ? "es-AR" : language).format(new Date(status.trialEndsAt)))
                      : t("freeAccessUntil").replace("{date}", new Intl.DateTimeFormat(language === "es" ? "es-AR" : language).format(new Date(status.freeAccessEndsAt ?? "")))}
                  </p>
                </div>
              </div>
              <a
                href={backofficeUrl}
                className="mt-5 inline-flex w-full items-center justify-center rounded-xl bg-[#d8fa6d] px-5 py-3 text-sm font-black text-[#0b0d0b] transition hover:bg-[#c7eb5b]"
              >
                {t("goToBackoffice")}
              </a>
            </div>
          ) : selectedPlanIsActive ? (
            <div className="mt-8 rounded-2xl border border-[#d8fa6d]/30 bg-[#d8fa6d]/10 p-5">
              <div className="flex items-center gap-3">
                <CheckCircle2 className="text-[#d8fa6d]" size={23} />
                <div>
                  <p className="font-bold text-white">{t("planActive")}</p>
                  <p className="mt-1 text-sm text-white/55">
                    {t("activeUntil").replace(
                      "{date}",
                      new Intl.DateTimeFormat(
                        language === "es" ? "es-AR" : language,
                      ).format(new Date(status.currentPeriodEndsAt ?? "")),
                    )}
                  </p>
                </div>
              </div>
              <a
                href={backofficeUrl}
                className="mt-5 inline-flex w-full items-center justify-center rounded-xl bg-[#d8fa6d] px-5 py-3 text-sm font-black text-[#0b0d0b] transition hover:bg-[#c7eb5b]"
              >
                {t("goToBackoffice")}
              </a>
            </div>
          ) : (
            <div className="mt-8">
              <div className="mb-6 grid gap-3 sm:grid-cols-2">
                {(["MONTHLY", "PRO"] as ProducerPlan[]).map((plan) => {
                  const isSelected = selectedPlan === plan;
                  const price = status?.plans?.[plan]?.price ?? 1;
                  return (
                    <button
                      key={plan}
                      type="button"
                      onClick={() => setSelectedPlan(plan)}
                      className={`rounded-2xl border p-4 text-left transition ${isSelected ? "border-[#d8fa6d] bg-[#d8fa6d]/10" : "border-white/10 bg-white/[0.03] hover:border-white/25"}`}
                    >
                      <div className="flex items-center justify-between gap-3">
                        <span className="font-bold text-white">{plan === "PRO" ? t("planProName") : t("planMonthlyName")}</span>
                        {plan === "PRO" && <span className="rounded-full bg-[#d8fa6d] px-2 py-1 text-[10px] font-black text-[#0b0d0b]">{t("planProBadge")}</span>}
                      </div>
                      <p className="mt-2 text-sm text-white/55">{formatSubscriptionPrice(price, status?.currency ?? "ARS", language)} {t("perMonth")}</p>
                    </button>
                  );
                })}
              </div>
              <div className="mb-5 flex flex-wrap gap-2 text-xs text-white/55">
                <span className="rounded-full bg-white/[0.07] px-3 py-1.5">
                  {status?.beatCount ?? 0} / {status?.beatLimit ?? 10}{" "}
                  {t("beatsUsed")}
                </span>
                <span className="rounded-full bg-white/[0.07] px-3 py-1.5">
                  {t("monthlyCharge")}
                </span>
                <span className="rounded-full bg-white/[0.07] px-3 py-1.5">
                  {formatSubscriptionPrice(
                    selectedPlanPrice,
                    selectedPlanCurrency,
                    language,
                  )}
                </span>
              </div>
              <form
                onSubmit={redeemFreeTicket}
                className="mb-6 rounded-2xl border border-[#d8fa6d]/25 bg-[#d8fa6d]/[0.06] p-4"
              >
                <p className="text-sm font-bold text-white">{t("freeTicketTitle")}</p>
                <p className="mt-1 text-xs leading-5 text-white/55">
                  {t("freeTicketHint")}
                </p>
                <div className="mt-3 flex flex-col gap-2 sm:flex-row">
                  <input
                    ref={ticketInputRef}
                    value={ticketCode}
                    onChange={(event) =>
                      setTicketCode(event.target.value.replace(/\D/g, "").slice(0, 9))
                    }
                    inputMode="numeric"
                    pattern="[0-9]{9}"
                    maxLength={9}
                    placeholder={t("freeTicketPlaceholder")}
                    aria-label={t("freeTicketPlaceholder")}
                    className="min-w-0 flex-1 rounded-xl border border-white/15 bg-black/20 px-4 py-3 text-sm tracking-[0.18em] text-white outline-none placeholder:text-white/35 focus:border-[#d8fa6d]"
                  />
                  <button
                    type="submit"
                    disabled={redeemingTicket}
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#d8fa6d] px-4 py-3 text-sm font-black text-[#0b0d0b] transition hover:bg-[#c7eb5b] disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {redeemingTicket && <Loader2 size={16} className="animate-spin" />}
                    {redeemingTicket ? t("redeemingFreeTicket") : t("redeemFreeTicket")}
                  </button>
                </div>
              </form>
              {isReadyProd ? <>
                {publicKey ? (
                  <CardPayment
                    initialization={cardPaymentInitialization}
                    onSubmit={submitPayment}
                  />
                ) : null}
                <div className="my-6 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.18em] text-white/35">
                  <span className="h-px flex-1 bg-white/10" />
                  {t("orPayWith")}
                  <span className="h-px flex-1 bg-white/10" />
                </div>
                <button
                  type="button"
                  onClick={payWithMercadoPago}
                  disabled={redirectingToMercadoPago}
                  className="flex w-full items-center justify-center gap-2 rounded-xl border border-[#009ee3]/50 bg-[#009ee3] px-5 py-3.5 text-sm font-bold text-white transition hover:bg-[#008dcc] disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {redirectingToMercadoPago ? (
                    <Loader2 size={17} className="animate-spin" />
                  ) : (
                    <ExternalLink size={17} />
                  )}
                  {redirectingToMercadoPago
                    ? t("redirectingToMercadoPago")
                    : t("payWithMercadoPago")}
                </button>
                <p className="mt-3 text-center text-xs leading-5 text-white/40">
                  {t("mercadoPagoCheckoutHint")}
                </p>
              </> : <p role="note" className="rounded-2xl border border-white/10 bg-white/[0.04] p-4 text-sm leading-6 text-white/60">{t("paymentsUnavailableUntilLaunch")}</p>}
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
