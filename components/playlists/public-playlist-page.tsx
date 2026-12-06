"use client";

import Link from "next/link";
import { ArrowLeft, Copy, Disc3, Pause, Play, Share2 } from "lucide-react";
import { useRef, useState } from "react";
import type { Playlist } from "@/lib/playlists";
import { copyPublicPlaylist } from "@/lib/playlists";
import { getCurrentCommentUser } from "@/lib/public-engagement";
import { useLanguage } from "@/components/i18n/language-provider";

type PublicPlaylist = Omit<Playlist, "isPublic"> & { owner: { username: string | null; displayName: string } };

export function PublicPlaylistPage({ playlist }: { playlist: PublicPlaylist }) {
  const { t, language } = useLanguage();
  const [activeBeat, setActiveBeat] = useState<string | null>(null);
  const [copying, setCopying] = useState(false);
  const [copyNotice, setCopyNotice] = useState<string | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const play = (beat: PublicPlaylist["items"][number]["beat"]) => {
    if (!beat.audio?.audioUrl) return;
    if (activeBeat === beat.id) {
      audioRef.current?.pause();
      setActiveBeat(null);
      return;
    }
    audioRef.current?.pause();
    const audio = new Audio(beat.audio.audioUrl);
    audio.onended = () => setActiveBeat(null);
    audioRef.current = audio;
    void audio.play().catch(() => setActiveBeat(null));
    setActiveBeat(beat.id);
  };
  const share = async () => {
    const url = window.location.href;
    if (navigator.share) await navigator.share({ title: playlist.name, text: t("sharePlaylistMessage"), url });
    else await navigator.clipboard.writeText(url);
  };
  const copyPlaylist = async () => {
    if (copying) return;
    setCopying(true);
    setCopyNotice(null);
    try {
      const user = await getCurrentCommentUser();
      if (!user) {
        setCopyNotice("playlistCopySignIn");
        return;
      }
      await copyPublicPlaylist(playlist.slug, `${playlist.name} (${t("playlistCopySuffix")})`);
      setCopyNotice("playlistCopySuccess");
    } catch {
      setCopyNotice("playlistCopyError");
    } finally {
      setCopying(false);
    }
  };

  return (
    <main className="min-h-screen bg-[#0b0d0b] px-6 py-8 text-[#f4f3ec] sm:py-12">
      <div className="mx-auto max-w-4xl">
        <div className="flex items-center justify-between gap-4">
          <Link href="/" className="flex items-center gap-3 text-sm font-black uppercase tracking-[0.2em] text-white">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#d8fa6d] text-[#0b0d0b]"><Disc3 size={19} /></span>
            Mundo Sonoro
          </Link>
          <div className="flex items-center gap-2">
            <button type="button" disabled={copying} onClick={() => void copyPlaylist()} className="flex items-center gap-2 rounded-full border border-white/15 px-4 py-2.5 text-xs font-bold text-white transition hover:border-[#d8fa6d] hover:text-[#d8fa6d] disabled:opacity-50"><Copy size={15} /> {copying ? t("playlistCopying") : t("copyPlaylist")}</button>
            <button type="button" onClick={() => void share()} className="flex items-center gap-2 rounded-full border border-white/15 px-4 py-2.5 text-xs font-bold text-white transition hover:border-[#d8fa6d] hover:text-[#d8fa6d]"><Share2 size={15} /> {t("share")}</button>
          </div>
        </div>
        <section className="mt-16 rounded-[2rem] border border-white/10 bg-[linear-gradient(135deg,#283c25,#151c14_55%,#3d2730)] p-8 shadow-2xl sm:p-12">
          <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#d8fa6d]">{t("publicPlaylistLabel")}</p>
          <h1 className="mt-5 max-w-2xl text-5xl font-black leading-[0.95] tracking-[-0.07em] text-white sm:text-7xl">{playlist.name}</h1>
          <p className="mt-6 max-w-xl text-base leading-7 text-white/60">{playlist.description || t("publicPlaylistDefaultDescription")}</p>
          <p className="mt-8 text-sm text-white/45">{t("curatedBy")} <span className="font-semibold text-white/80">{playlist.owner.displayName}</span> · {playlist.items.length.toLocaleString(language)} {t("beats")}</p>
        </section>
        {copyNotice && <p role="status" className="mt-4 rounded-xl border border-[#d8fa6d]/25 bg-[#d8fa6d]/10 px-4 py-3 text-sm text-[#d8fa6d]">{t(copyNotice)}</p>}
        <section className="mt-8 space-y-3">
          {playlist.items.length === 0 ? <div className="rounded-2xl border border-dashed border-white/15 p-10 text-center text-white/45">{t("publicPlaylistEmpty")}</div> : playlist.items.map((item, index) => (
            <article key={item.id} className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.045] p-4 transition hover:border-white/25">
              <span className="w-5 text-center text-xs font-bold text-white/30">{String(index + 1).padStart(2, "0")}</span>
              <button type="button" aria-label={`${activeBeat === item.beat.id ? t("pause") : t("play")} ${item.beat.title}`} onClick={() => play(item.beat)} className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#d8fa6d] text-[#0b0d0b]">
                {activeBeat === item.beat.id ? <Pause size={17} fill="currentColor" /> : <Play size={17} fill="currentColor" className="ml-0.5" />}
              </button>
              <div className="min-w-0 flex-1"><h2 className="truncate font-semibold text-white">{item.beat.title}</h2><p className="mt-1 truncate text-sm text-white/40">{item.beat.producer?.displayName ?? "Mundo Sonoro"} · {item.beat.genre ?? t("publishedBeat")}{item.beat.bpm ? ` · ${item.beat.bpm} BPM` : ""}</p></div>
              <Link href={`/${item.beat.producer?.username ?? playlist.owner.username ?? ""}#beat-${item.beat.id}`} className="hidden rounded-full bg-white/[0.08] px-4 py-2 text-xs font-bold text-white hover:bg-[#d8fa6d] hover:text-[#0b0d0b] sm:block">{t("viewStore")}</Link>
            </article>
          ))}
        </section>
        <Link href="/#explore" className="mt-10 inline-flex items-center gap-2 text-sm font-bold text-[#d8fa6d] hover:text-white"><ArrowLeft size={16} /> {t("exploreMoreBeats")}</Link>
      </div>
    </main>
  );
}
