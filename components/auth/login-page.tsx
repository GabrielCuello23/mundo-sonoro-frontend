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
  const [loading, setLoading] = useState(false);
  const submit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setLoading(true);
    try {
      const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001/api/v1";
      const response = await fetch(`${apiUrl}/auth/login/password`, { method: "POST", credentials: "include", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ email, password }) });
      const payload = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(Array.isArray(payload.message) ? payload.message.join(", ") : payload.message || t("invalidCredentials", "Invalid email or password."));
      toast.success(t("sessionStarted", "Signed in"));
      if (isBackofficeRole(payload.user?.role)) {
        window.location.replace(getBackofficeUrl());
      } else {
        router.replace("/");
      }
    } catch (error) {
      toast.error(error instanceof Error ? error.message : t("loginError", "Could not sign in."));
    } finally { setLoading(false); }
  };
  return <main className="flex min-h-screen items-center justify-center bg-[#0b0d0b] px-6 py-12 text-[#f4f3ec]"><div className="w-full max-w-lg rounded-[2rem] border border-white/10 bg-[#151b16] p-8 shadow-2xl sm:p-12"><Link href="/" className="flex items-center gap-3 text-sm font-black uppercase tracking-[0.2em] text-white"><span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#d8fa6d] text-[#0b0d0b]"><Disc3 size={19} /></span>Mundo Sonoro</Link><p className="mt-14 text-xs font-bold uppercase tracking-[0.22em] text-[#d8fa6d]">{t("returnToWorld")}</p><h1 className="mt-3 text-4xl font-black tracking-[-0.06em] text-white">{t("signIn")}</h1><p className="mt-4 text-sm leading-6 text-white/50">{t("accessYourMusic")}</p><form onSubmit={submit} className="mt-8 space-y-5"><label className="block"><span className="mb-2 block text-sm font-semibold text-white/70">{t("email")}</span><span className="relative block"><Mail className="absolute left-3 top-3 text-white/30" size={17} /><input required type="email" value={email} onChange={(event) => setEmail(event.target.value)} placeholder="you@email.com" className="w-full rounded-xl border border-white/15 bg-white/[0.06] px-4 py-3 pl-10 text-white outline-none placeholder:text-white/25 focus:border-[#d8fa6d]" /></span></label><label className="block"><span className="mb-2 block text-sm font-semibold text-white/70">{t("passwordLabel")}</span><span className="relative block"><LockKeyhole className="absolute left-3 top-3 text-white/30" size={17} /><input required type="password" value={password} onChange={(event) => setPassword(event.target.value)} placeholder={t("passwordPlaceholder")} className="w-full rounded-xl border border-white/15 bg-white/[0.06] px-4 py-3 pl-10 text-white outline-none placeholder:text-white/25 focus:border-[#d8fa6d]" /></span></label><button type="submit" disabled={loading} className="flex w-full items-center justify-center rounded-full bg-[#d8fa6d] px-5 py-3.5 text-sm font-bold text-[#0b0d0b] transition hover:bg-white disabled:cursor-not-allowed disabled:opacity-60">{loading ? t("signingIn") : t("signIn")}<ArrowRight className="ml-2" size={16} /></button></form><p className="mt-7 text-center text-sm text-white/45">{t("noAccountYet")} <Link href="/register" className="font-bold text-[#d8fa6d] hover:text-white">{t("register")}</Link></p></div></main>;
}
