"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, Disc3, LockKeyhole, Mail } from "lucide-react";
import { toast } from "sonner";
import { useLanguage } from "@/components/i18n/language-provider";
import { getBackofficeUrl, isBackofficeRole } from "@/lib/auth-redirect";

export function LoginPage() {
  const { t } = useLanguage();
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [code, setCode] = useState("");
  const [mfaChallenge, setMfaChallenge] = useState("");
  const [acceptedLegalDocuments, setAcceptedLegalDocuments] = useState(false);
  const [mode, setMode] = useState<"password" | "request" | "verify" | "mfa" | "resetRequest" | "reset">("password");
  const [loading, setLoading] = useState(false);

  const submit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setLoading(true);
    try {
      const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001/api/v1";
      const path = mode === "password" ? "password" : (mode === "request" || mode === "resetRequest") ? "code/request" : mode === "reset" ? "password/reset" : mode === "mfa" ? "admin-mfa" : "code/verify";
      const body = mode === "password" ? { email, password } : (mode === "request" || mode === "resetRequest") ? { email } : mode === "reset" ? { email, code, newPassword: password } : mode === "mfa" ? { challengeId: mfaChallenge, code } : { email, code, acceptedLegalDocuments };
      const response = await fetch(`${apiUrl}/auth/login/${path}`, { method: "POST", credentials: "include", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
      const payload = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(mode === "password" ? t("invalidCredentials") : (mode === "verify" || mode === "mfa" || mode === "reset") ? t("loginCodeInvalid") : t("loginCodeRequestError"));
      if (payload.requiresMfa) { setMfaChallenge(payload.challengeId); setMode("mfa"); setCode(""); toast.success(t("loginCodeSent")); if (payload.devCode) toast.info(`${t("loginDevelopmentCode")}: ${payload.devCode}`); return; }
      if (mode === "request" || mode === "resetRequest") {
        setMode(mode === "resetRequest" ? "reset" : "verify");
        setCode("");
        toast.success(t("loginCodeSent"));
        if (payload.devCode) toast.info(`${t("loginDevelopmentCode")}: ${payload.devCode}`);
        return;
      }
      toast.success(t("sessionStarted"));
      const returnTo = new URLSearchParams(window.location.search).get("returnTo");
      if (returnTo && (returnTo === "/purchases" || /^\/purchase\/[0-9a-f-]{36}$/i.test(returnTo))) router.replace(returnTo);
      else if (isBackofficeRole(payload.user?.role)) window.location.replace(getBackofficeUrl());
      else router.replace("/");
    } catch (error) {
      toast.error(error instanceof Error && !(error instanceof TypeError) ? error.message : t("loginError"));
    } finally { setLoading(false); }
  };
  const inputClass = "w-full rounded-xl border border-white/15 bg-white/[0.06] px-4 py-3 pl-10 text-white outline-none placeholder:text-white/25 focus:border-[#d8fa6d]";
  return <main className="flex min-h-screen items-center justify-center bg-[#0b0d0b] px-6 py-12 text-[#f4f3ec]"><div className="w-full max-w-lg rounded-[2rem] border border-white/10 bg-[#151b16] p-8 shadow-2xl sm:p-12"><Link href="/" className="flex items-center gap-3 text-sm font-black uppercase tracking-[0.2em] text-white"><span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#d8fa6d] text-[#0b0d0b]"><Disc3 size={19} /></span>Mundo Sonoro</Link><p className="mt-14 text-xs font-bold uppercase tracking-[0.22em] text-[#d8fa6d]">{t("returnToWorld")}</p><h1 className="mt-3 text-4xl font-black tracking-[-0.06em] text-white">{t("signIn")}</h1><p className="mt-4 text-sm leading-6 text-white/50">{(mode === "verify" || mode === "mfa" || mode === "reset") ? t("loginCodeSent") : (mode === "request" || mode === "resetRequest") ? t("loginCodeExplanation") : t("accessYourMusic")}</p><form onSubmit={submit} className="mt-8 space-y-5"><label className="block"><span className="mb-2 block text-sm font-semibold text-white/70">{t("email")}</span><span className="relative block"><Mail className="absolute left-3 top-3 text-white/30" size={17} /><input required type="email" autoComplete="email" value={email} onChange={(event) => { setEmail(event.target.value); if (mode === "verify") setMode("request"); if (mode === "reset") setMode("resetRequest"); }} placeholder={t("emailPlaceholder")} className={inputClass} /></span></label>{(mode === "password" || mode === "reset") && <label className="block"><span className="mb-2 block text-sm font-semibold text-white/70">{mode === "reset" ? t("resetNewPassword") : t("passwordLabel")}</span><span className="relative block"><LockKeyhole className="absolute left-3 top-3 text-white/30" size={17} /><input required minLength={8} maxLength={72} type="password" autoComplete={mode === "reset" ? "new-password" : "current-password"} value={password} onChange={(event) => setPassword(event.target.value)} placeholder={t("passwordPlaceholder")} className={inputClass} /></span></label>}{(mode === "verify" || mode === "mfa" || mode === "reset") && <label className="block"><span className="mb-2 block text-sm font-semibold text-white/70">{t("loginCodeLabel")}</span><span className="relative block"><LockKeyhole className="absolute left-3 top-3 text-white/30" size={17} /><input required inputMode="numeric" autoComplete="one-time-code" pattern="[0-9]{6}" maxLength={6} value={code} onChange={(event) => setCode(event.target.value)} className={inputClass} /></span></label>}{mode === "verify" && <label className="flex items-start gap-3 text-sm text-white/60"><input type="checkbox" required checked={acceptedLegalDocuments} onChange={(event) => setAcceptedLegalDocuments(event.target.checked)} className="mt-1" /><span>{t("legalSignupConsent")} <Link href="/legal/terms" target="_blank">{t("legalTermsTitle")}</Link> {t("and")} <Link href="/legal/privacy" target="_blank">{t("legalPrivacyTitle")}</Link>.</span></label>}<button type="submit" disabled={loading} className="flex w-full items-center justify-center rounded-full bg-[#d8fa6d] px-5 py-3.5 text-sm font-bold text-[#0b0d0b] transition hover:bg-white disabled:cursor-not-allowed disabled:opacity-60">{loading ? t("signingIn") : (mode === "request" || mode === "resetRequest") ? t("loginSendCode") : mode === "reset" ? t("resetSubmit") : t("signIn")}<ArrowRight className="ml-2" size={16} /></button></form><button type="button" disabled={loading} onClick={() => { setMode(mode === "password" ? "request" : "password"); setCode(""); }} className="mt-5 w-full text-center text-sm font-bold text-[#d8fa6d] hover:text-white disabled:opacity-60">{mode === "password" ? t("loginUseCode") : t("loginUsePassword")}</button>{mode === "verify" && <button type="button" disabled={loading} onClick={() => setMode("request")} className="mt-4 w-full text-center text-sm text-white/60 hover:text-white">{t("loginResendCode")}</button>}{mode === "password" && <button type="button" onClick={() => { setPassword(""); setMode("resetRequest"); }} className="mt-4 w-full text-sm text-white/60">{t("resetForgot")}</button>}<p className="mt-7 text-center text-sm text-white/45">{t("noAccountYet")} <Link href="/register" className="font-bold text-[#d8fa6d] hover:text-white">{t("register")}</Link></p></div></main>;
}
