"use client";
import { useLanguage } from '@/components/i18n/language-provider';
export default function ErrorPage({ reset }: { error: Error; reset: () => void }) {
  const { t } = useLanguage();
  return <main className="flex min-h-screen flex-col items-center justify-center gap-6 bg-[#0b0d0b] px-6 text-center text-white"><h1 className="max-w-lg text-xl font-bold">{t('temporarilyUnavailable')}</h1><button type="button" onClick={reset} className="rounded-full bg-[#d8fa6d] px-6 py-3 font-bold text-black">{t('retryPage')}</button></main>;
}
