"use client";

import { useEffect, useState, type FormEvent } from "react";
import { Loader2, MessageCircle, Send } from "lucide-react";
import { useLanguage } from "@/components/i18n/language-provider";
import {
  createBeatComment,
  getBeatComments,
  getCurrentCommentUser,
  type AuthenticatedCommentUser,
  type BeatComment,
} from "@/lib/public-engagement";

function formatCommentDate(value: string, language: string) {
  const locale = language === "es" ? "es-AR" : language;
  return new Intl.DateTimeFormat(locale, {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(new Date(value));
}

export function BeatComments({ beatId }: { beatId: string }) {
  const { language, t } = useLanguage();
  const [open, setOpen] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const [loading, setLoading] = useState(false);
  const [comments, setComments] = useState<BeatComment[]>([]);
  const [total, setTotal] = useState(0);
  const [account, setAccount] = useState<AuthenticatedCommentUser | null>(null);
  const [anonymous, setAnonymous] = useState(true);
  const [content, setContent] = useState("");
  const [displayName, setDisplayName] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!open || loaded) return;
    let active = true;
    setLoading(true);
    setError(null);
    Promise.all([getBeatComments(beatId), getCurrentCommentUser()])
      .then(([commentData, currentUser]) => {
        if (!active) return;
        setComments(commentData.items);
        setTotal(commentData.total);
        setAccount(currentUser);
        setAnonymous(!currentUser);
        setLoaded(true);
      })
      .catch((loadError) => {
        if (active) {
          setError(loadError instanceof Error ? loadError.message : "COMMENTS_LOAD_FAILED");
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [beatId, loaded, open]);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitting(true);
    setError(null);
    try {
      const comment = await createBeatComment(beatId, {
        content: content.trim(),
        anonymous,
        ...(anonymous && displayName.trim() ? { displayName: displayName.trim() } : {}),
      });
      setComments((current) => [comment, ...current]);
      setTotal((current) => current + 1);
      setContent("");
      setDisplayName("");
    } catch (submitError) {
      setError(submitError instanceof Error ? submitError.message : "COMMENTS_SUBMIT_FAILED");
    } finally {
      setSubmitting(false);
    }
  }

  function displayAuthor(comment: BeatComment) {
    if (comment.isAnonymous) return comment.authorName || t("anonymousUser");
    return comment.authorName || t("communityMember");
  }

  function errorMessage(value: string) {
    return value === "COMMENTS_LOAD_FAILED" || value === "COMMENTS_SUBMIT_FAILED"
      ? t(value === "COMMENTS_LOAD_FAILED" ? "commentsLoadError" : "commentsSubmitError")
      : value;
  }

  return (
    <section className="mt-4 border-t border-white/10 pt-4" aria-label={t("comments")}>
      <button
        type="button"
        onClick={() => setOpen((current) => !current)}
        className="flex w-full items-center justify-between gap-3 text-left text-xs font-bold uppercase tracking-[0.14em] text-white/55 transition hover:text-white"
        aria-expanded={open}
      >
        <span className="flex items-center gap-2">
          <MessageCircle size={15} />
          {t("comments")}
          {loaded && <span className="text-white/30">({total})</span>}
        </span>
        <span className="text-[#d8fa6d]">{open ? t("hide") : t("viewComments")}</span>
      </button>

      {open && (
        <div className="mt-4 space-y-4">
          {loading ? (
            <div className="flex items-center justify-center gap-2 py-6 text-sm text-white/45">
              <Loader2 size={16} className="animate-spin" />
              {t("loadingComments")}
            </div>
          ) : error ? (
            <p className="rounded-xl border border-[#ff846c]/30 bg-[#ff846c]/10 p-3 text-sm text-[#ffb2a3]">
              {errorMessage(error)}
            </p>
          ) : (
            <>
              <div className="space-y-3">
                {comments.length === 0 ? (
                  <p className="rounded-xl bg-white/[0.04] p-4 text-sm text-white/45">
                    {t("noCommentsYet")}
                  </p>
                ) : (
                  comments.map((comment) => (
                    <article key={comment.id} className="rounded-xl bg-white/[0.04] p-4">
                      <div className="flex items-center justify-between gap-3">
                        <p className="text-sm font-semibold text-white/80">{displayAuthor(comment)}</p>
                        <time className="shrink-0 text-[10px] text-white/35">
                          {formatCommentDate(comment.createdAt, language)}
                        </time>
                      </div>
                      <p className="mt-2 whitespace-pre-wrap text-sm leading-6 text-white/60">
                        {comment.content}
                      </p>
                    </article>
                  ))
                )}
              </div>

              <form onSubmit={submit} className="space-y-3 rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                <label className="block">
                  <span className="mb-2 block text-xs font-semibold uppercase tracking-[0.12em] text-white/45">
                    {t("writeComment")}
                  </span>
                  <textarea
                    required
                    maxLength={2000}
                    value={content}
                    onChange={(event) => setContent(event.target.value)}
                    placeholder={t("commentPlaceholder")}
                    className="min-h-24 w-full resize-y rounded-xl border border-white/10 bg-black/15 px-3 py-2.5 text-sm text-white outline-none placeholder:text-white/25 focus:border-[#d8fa6d]"
                  />
                </label>

                {account ? (
                  <fieldset>
                    <legend className="mb-2 text-xs font-semibold text-white/45">{t("commentPublishAs")}</legend>
                    <div className="flex flex-wrap gap-2">
                      <label className="flex cursor-pointer items-center gap-2 rounded-full border border-white/10 px-3 py-2 text-xs text-white/65">
                        <input
                          type="radio"
                          name={`comment-identity-${beatId}`}
                          checked={!anonymous}
                          onChange={() => setAnonymous(false)}
                        />
                        {account.displayName}
                      </label>
                      <label className="flex cursor-pointer items-center gap-2 rounded-full border border-white/10 px-3 py-2 text-xs text-white/65">
                        <input
                          type="radio"
                          name={`comment-identity-${beatId}`}
                          checked={anonymous}
                          onChange={() => setAnonymous(true)}
                        />
                        {t("anonymousUser")}
                      </label>
                    </div>
                  </fieldset>
                ) : (
                  <p className="text-xs leading-5 text-white/45">{t("commentGuestHint")}</p>
                )}

                {anonymous && (
                  <label className="block">
                    <span className="mb-2 block text-xs font-semibold text-white/45">{t("commentAliasLabel")}</span>
                    <input
                      maxLength={80}
                      value={displayName}
                      onChange={(event) => setDisplayName(event.target.value)}
                      placeholder={t("commentAliasPlaceholder")}
                      className="w-full rounded-xl border border-white/10 bg-black/15 px-3 py-2.5 text-sm text-white outline-none placeholder:text-white/25 focus:border-[#d8fa6d]"
                    />
                  </label>
                )}

                {error && <p className="text-sm text-[#ffb2a3]">{errorMessage(error)}</p>}
                <button
                  type="submit"
                  disabled={submitting || !content.trim()}
                  className="flex w-full items-center justify-center gap-2 rounded-full bg-[#d8fa6d] px-4 py-2.5 text-sm font-bold text-[#0b0d0b] transition hover:bg-white disabled:cursor-not-allowed disabled:opacity-50"
                >
                  <Send size={15} />
                  {submitting ? t("sendingComment") : t("publishComment")}
                </button>
              </form>
            </>
          )}
        </div>
      )}
    </section>
  );
}
