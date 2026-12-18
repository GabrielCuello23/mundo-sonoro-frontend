"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  Disc3,
  Headphones,
  LockKeyhole,
  Loader2,
  Mail,
  Store,
  UserRound,
  WandSparkles,
} from "lucide-react";
import { toast } from "sonner";
import { useLanguage } from "@/components/i18n/language-provider";
import { getBackofficeUrl, isBackofficeRole } from "@/lib/auth-redirect";

type AccountType = "BUYER" | "PRODUCER";
type RegisteredRole = AccountType | "STAFF" | "ADMIN" | "SUPERADMIN";

const musicOptions = ["Rap", "Trap", "Hip Hop", "Boom Bap", "Lo-fi", "R&B", "Reggaetón", "Pop", "Rock", "Electrónica", "House", "Techno", "Afrobeat", "Dancehall", "Jazz", "Soul", "Drill", "Instrumental", "Experimental"];

export function RegisterPage() {
  const { t } = useLanguage();
  const router = useRouter();
  const [accountType, setAccountType] = useState<AccountType>("BUYER");
  const [displayName, setDisplayName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [subscriptionTicketCode, setSubscriptionTicketCode] = useState("");
  const [musicPreferences, setMusicPreferences] = useState<string[]>([]);
  const [surpriseMe, setSurpriseMe] = useState(false);
  const [acceptedLegalDocuments, setAcceptedLegalDocuments] = useState(false);
  const [loading, setLoading] = useState(false);
  const [createdUser, setCreatedUser] = useState<{
    displayName: string;
    username: string | null;
    role: RegisteredRole;
  } | null>(null);

  useEffect(() => {
    if (!createdUser) return;
    if (isBackofficeRole(createdUser.role)) {
      const requestedPlan = new URLSearchParams(window.location.search).get("plan");
      if (createdUser.role === "PRODUCER" && requestedPlan === "PRO") {
        window.location.replace("/subscribe?plan=PRO");
        return;
      }
      window.location.replace(getBackofficeUrl());
      return;
    }
    router.replace("/");
  }, [createdUser, router]);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const requestedType = params.get("type");
    const inviteCode = params.get("code")?.replace(/\D/g, "").slice(0, 9);
    if (requestedType === "producer" || inviteCode) setAccountType("PRODUCER");
    if (inviteCode) setSubscriptionTicketCode(inviteCode);
  }, []);

  const submit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setLoading(true);
    try {
      const normalizedTicketCode = subscriptionTicketCode.replace(/\D/g, "").slice(0, 9);
      const apiUrl =
        process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001/api/v1";
      const response = await fetch(`${apiUrl}/auth/register`, {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email,
          displayName,
          password,
          role: accountType,
          musicPreferences,
          surpriseMe,
          acceptedLegalDocuments,
          ...(accountType === "PRODUCER" && normalizedTicketCode
            ? { subscriptionTicketCode: normalizedTicketCode }
            : {}),
        }),
      });
      const payload = await response.json().catch(() => ({}));
      if (!response.ok) {
        if (payload.code === "SIX_MONTH_PROMO_LIMIT_REACHED") {
          throw new Error(t("sixMonthPromoLimitReached"));
        }
        const message = Array.isArray(payload.message)
          ? payload.message.join(", ")
          : payload.message;
        throw new Error(message || t("accountCreateError"));
      }
      toast.success(t("accountCreatedToast"));
      setCreatedUser(payload.user);
    } catch (submissionError) {
      toast.error(
        submissionError instanceof Error
          ? submissionError.message
          : t("accountCreateError"),
      );
    } finally {
      setLoading(false);
    }
  };

  if (createdUser) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#0b0d0b] px-6 py-12 text-[#f4f3ec]">
        <div className="w-full max-w-lg rounded-[2rem] border border-white/10 bg-[#151b16] p-8 text-center shadow-2xl sm:p-12">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[#d8fa6d] text-[#0b0d0b]">
            <Loader2 size={30} className="animate-spin" />
          </div>
          <p className="mt-8 text-xs font-bold uppercase tracking-[0.22em] text-[#d8fa6d]">
            {t("accountCreated")}
          </p>
          <h1 className="mt-3 text-4xl font-black tracking-[-0.06em] text-white">
            {isBackofficeRole(createdUser.role)
              ? t("openingBackoffice")
              : t("welcome").replace("{name}", createdUser.displayName)}
          </h1>
          <p className="mt-5 leading-7 text-white/55">
            {isBackofficeRole(createdUser.role)
              ? t("accountActiveRedirect")
              : t("registeredAs").replace("{role}", t("buyer"))}
          </p>
          {!isBackofficeRole(createdUser.role) && (
            <p className="mt-6 text-xs text-white/35">{t("returningLanding")}</p>
          )}
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#0b0d0b] px-6 py-10 text-[#f4f3ec] sm:py-16">
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
        <div className="hidden lg:block">
          <Link
            href="/"
            className="flex items-center gap-3 text-sm font-black uppercase tracking-[0.2em] text-white"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#d8fa6d] text-[#0b0d0b]">
              <Disc3 size={19} />
            </span>
            Mundo Sonoro
          </Link>
          <p className="mt-20 text-xs font-bold uppercase tracking-[0.25em] text-[#d8fa6d]">
            {t("joinListening")}
          </p>
          <h1 className="mt-5 max-w-md text-6xl font-black leading-[0.92] tracking-[-0.07em] text-white">
            {t("soundStartsHere")}
          </h1>
          <p className="mt-7 max-w-md text-lg leading-8 text-white/50">
            {t("chooseExperience")}
          </p>
        </div>
        <div className="mx-auto w-full max-w-xl rounded-[2rem] border border-white/10 bg-[#151b16] p-6 shadow-2xl sm:p-10">
          <div className="mb-8 lg:hidden">
            <Link
              href="/"
              className="flex items-center gap-3 text-sm font-black uppercase tracking-[0.2em] text-white"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#d8fa6d] text-[#0b0d0b]">
                <Headphones size={19} />
              </span>
              Mundo Sonoro
            </Link>
          </div>
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#d8fa6d]">
            {t("createAccount")}
          </p>
          <h2 className="mt-3 text-3xl font-black tracking-[-0.06em] text-white">
            {t("howUsePlatform")}
          </h2>
          <p className="mt-3 text-sm leading-6 text-white/50">
            {t("accountTypeHint")}
          </p>
          <div className="mt-7 grid gap-3 sm:grid-cols-2">
            <button
              type="button"
              onClick={() => setAccountType("BUYER")}
              className={`rounded-2xl border p-5 text-left transition ${accountType === "BUYER" ? "border-[#d8fa6d] bg-[#d8fa6d]/10" : "border-white/10 bg-white/[0.03] hover:border-white/25"}`}
            >
              <UserRound
                className={
                  accountType === "BUYER" ? "text-[#d8fa6d]" : "text-white/50"
                }
                size={22}
              />
              <p className="mt-4 font-bold text-white">{t("buyerAccount")}</p>
              <p className="mt-1 text-xs leading-5 text-white/45">
                {t("buyerAccountHint")}
              </p>
            </button>
            <button
              type="button"
              onClick={() => setAccountType("PRODUCER")}
              className={`rounded-2xl border p-5 text-left transition ${accountType === "PRODUCER" ? "border-[#d8fa6d] bg-[#d8fa6d]/10" : "border-white/10 bg-white/[0.03] hover:border-white/25"}`}
            >
              <Store
                className={
                  accountType === "PRODUCER"
                    ? "text-[#d8fa6d]"
                    : "text-white/50"
                }
                size={22}
              />
              <p className="mt-4 font-bold text-white">
                {t("producerAccount")}
              </p>
              <p className="mt-1 text-xs leading-5 text-white/45">
                {t("producerAccountHint")}
              </p>
            </button>
          </div>
          <div className="mt-8 rounded-2xl border border-white/10 bg-white/[0.03] p-5">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-sm font-bold text-white">{t("chooseGenres")}</p>
                <p className="mt-1 text-xs leading-5 text-white/45">{t("chooseGenresHint")}</p>
              </div>
              <WandSparkles className="text-[#d8fa6d]" size={19} />
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              {musicOptions.map((option) => {
                const selected = musicPreferences.includes(option);
                return <button key={option} type="button" onClick={() => { setSurpriseMe(false); setMusicPreferences((current) => selected ? current.filter((item) => item !== option) : [...current, option]); }} className={`rounded-full border px-3 py-2 text-xs font-semibold transition ${selected ? "border-[#d8fa6d] bg-[#d8fa6d] text-[#0b0d0b]" : "border-white/15 text-white/55 hover:border-white/35 hover:text-white"}`}>{option}</button>;
              })}
              <button type="button" onClick={() => { setSurpriseMe(true); setMusicPreferences([]); }} className={`rounded-full border px-3 py-2 text-xs font-bold transition ${surpriseMe ? "border-[#ff846c] bg-[#ff846c] text-[#0b0d0b]" : "border-[#ff846c]/40 text-[#ff9a82] hover:bg-[#ff846c]/10"}`}><WandSparkles className="mr-1 inline" size={13} /> {t("surpriseMe")}</button>
            </div>
          </div>
          <form onSubmit={submit} className="mt-8 space-y-5">
            <label className="block">
              <span className="mb-2 block text-sm font-semibold text-white/70">
                {t("name")}
              </span>
              <span className="relative block">
                <UserRound
                  className="absolute left-3 top-3 text-white/30"
                  size={17}
                />
                <input
                  required
                  minLength={2}
                  value={displayName}
                  onChange={(event) => setDisplayName(event.target.value)}
                  placeholder={t("displayNamePlaceholder")}
                  className="w-full rounded-xl border border-white/15 bg-white/[0.06] px-4 py-3 pl-10 text-white outline-none placeholder:text-white/25 focus:border-[#d8fa6d]"
                />
              </span>
            </label>
            <label className="block">
              <span className="mb-2 block text-sm font-semibold text-white/70">
                {t("email")}
              </span>
              <span className="relative block">
                <Mail
                  className="absolute left-3 top-3 text-white/30"
                  size={17}
                />
                <input
                  required
                  type="email"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  placeholder={t("emailPlaceholder")}
                  className="w-full rounded-xl border border-white/15 bg-white/[0.06] px-4 py-3 pl-10 text-white outline-none placeholder:text-white/25 focus:border-[#d8fa6d]"
                />
              </span>
            </label>
            <label className="block">
              <span className="mb-2 block text-sm font-semibold text-white/70">
                {t("password")}
              </span>
              <span className="relative block">
                <LockKeyhole
                  className="absolute left-3 top-3 text-white/30"
                  size={17}
                />
                <input
                  required
                  minLength={8}
                  type="password"
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  placeholder={t("passwordHint")}
                  className="w-full rounded-xl border border-white/15 bg-white/[0.06] px-4 py-3 pl-10 text-white outline-none placeholder:text-white/25 focus:border-[#d8fa6d]"
                />
              </span>
            </label>
            {accountType === "PRODUCER" && (
              <div className="rounded-2xl border border-[#d8fa6d]/25 bg-[#d8fa6d]/[0.06] p-4">
                <label className="block">
                  <span className="mb-2 block text-sm font-semibold text-white/80">
                    {t("registrationTicketTitle")}
                  </span>
                  <input
                    value={subscriptionTicketCode}
                    onChange={(event) =>
                      setSubscriptionTicketCode(
                        event.target.value.replace(/\D/g, "").slice(0, 9),
                      )
                    }
                    inputMode="numeric"
                    pattern="[0-9]{9}"
                    maxLength={9}
                    placeholder={t("registrationTicketPlaceholder")}
                    aria-label={t("registrationTicketPlaceholder")}
                    className="w-full rounded-xl border border-white/15 bg-black/20 px-4 py-3 text-sm tracking-[0.18em] text-white outline-none placeholder:text-white/35 focus:border-[#d8fa6d]"
                  />
                  <span className="mt-2 block text-xs leading-5 text-white/50">
                    {t("registrationTicketHint")}
                  </span>
                </label>
              </div>
            )}
            <label className="flex items-start gap-3 text-sm leading-6 text-white/60">
              <input
                required
                type="checkbox"
                checked={acceptedLegalDocuments}
                onChange={(event) => setAcceptedLegalDocuments(event.target.checked)}
                className="mt-1 h-4 w-4 shrink-0 accent-[#d8fa6d]"
              />
              <span>
                {t("legalSignupConsent")} {" "}
                <Link href="/legal/terms" target="_blank" className="font-semibold text-[#d8fa6d] hover:text-white">
                  {t("legalTermsTitle")}
                </Link>{" "}{t("and")} {" "}
                <Link href="/legal/privacy" target="_blank" className="font-semibold text-[#d8fa6d] hover:text-white">
                  {t("legalPrivacyTitle")}
                </Link>.
                {accountType === "PRODUCER" && <span className="mt-2 block">{t("producerRefundTerms")}</span>}
              </span>
            </label>
            <button
              type="submit"
              disabled={loading}
              className="flex w-full items-center justify-center rounded-full bg-[#d8fa6d] px-5 py-3.5 text-sm font-bold text-[#0b0d0b] transition hover:bg-white disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading
                ? t("creatingAccount")
                : `${t("createAccountAs")} ${accountType === "PRODUCER" ? t("producer") : t("buyer")}`}
              <ArrowRight className="ml-2" size={16} />
            </button>
          </form>
          <p className="mt-6 text-center text-sm text-white/45">
            {t("alreadyHaveAccount")} {" "}
            <Link
              href="/login"
              className="font-bold text-[#d8fa6d] hover:text-white"
            >
              {t("signIn")}
            </Link>
          </p>
          <p className="mt-6 text-center text-xs leading-5 text-white/35">
            {t("guestCheckoutHint")}
          </p>
        </div>
      </div>
    </main>
  );
}
