"use client";

import { useEffect, useState, type FormEvent } from "react";
import { Heart, Loader2, MessageCircle, Send } from "lucide-react";
import { useLanguage } from "@/components/i18n/language-provider";
import {
  createBeatComment,
  getBeatComments,
  getCurrentCommentUser,
  toggleBeatCommentLike,
  type AuthenticatedCommentUser,
  type BeatComment,
} from "@/lib/public-engagement";

function formatCommentDate(value: string, language: string) {
  const locale = language === "es" ? "es-AR" : language;
  return new Intl.DateTimeFormat(locale, { dateStyle: "medium", timeStyle: "short" }).format(
    new Date(value),
  );
}

type CommentCardProps = {
  beatId: string;
  onReplies: (parentId: string, replies: BeatComment[]) => void;
  comment: BeatComment;
  language: string;
  replyTarget: string | null;
  replyContent: string;
  replying: boolean;
  liking: boolean;
  onReply: (comment: BeatComment) => void;
  onReplyContent: (value: string) => void;
  onReplySubmit: (event: FormEvent<HTMLFormElement>, parentId: string) => void;
  onLike: (comment: BeatComment) => void;
  displayAuthor: (comment: BeatComment) => string;
};

function CommentCard(props: CommentCardProps) {
  const { t } = useLanguage();
  const { comment } = props;
  const [replyPage, setReplyPage] = useState(0);
  const [hasMoreReplies, setHasMoreReplies] = useState((comment.replyCount ?? 0) > comment.replies.length);
  const [loadingReplies, setLoadingReplies] = useState(false);
  const [repliesError, setRepliesError] = useState(false);
  async function loadReplies() {
    setLoadingReplies(true); setRepliesError(false);
    try {
      const result = await getBeatComments(props.beatId, replyPage + 1, comment.id);
      props.onReplies(comment.id, result.items);
      setReplyPage(result.pagination.page); setHasMoreReplies(result.pagination.hasMore);
    } catch { setRepliesError(true); }
    finally { setLoadingReplies(false); }
  }
  return (
    <article className="rounded-xl bg-white/[0.04] p-4">
      <div className="flex items-center justify-between gap-3">
        <p className="text-sm font-semibold text-white/80">{props.displayAuthor(comment)}</p>
        <time className="shrink-0 text-[10px] text-white/35">
          {formatCommentDate(comment.createdAt, props.language)}
        </time>
      </div>
      <p className="mt-2 whitespace-pre-wrap text-sm leading-6 text-white/60">{comment.content}</p>
      <div className="mt-3 flex items-center gap-4">
        <button
          type="button"
          onClick={() => props.onLike(comment)}
          disabled={props.liking}
          aria-label={t(comment.likedByViewer ? "unlikeComment" : "likeComment")}
          aria-pressed={comment.likedByViewer}
          className={`inline-flex items-center gap-1.5 text-xs transition hover:text-[var(--store-primary,#a5d94a)] disabled:opacity-50 ${comment.likedByViewer ? "text-[var(--store-primary,#a5d94a)]" : "text-white/45"}`}
        >
          <Heart size={14} fill={comment.likedByViewer ? "currentColor" : "none"} />
          <span>{comment.likeCount.toLocaleString(props.language)}</span>
        </button>
        <button
          type="button"
          onClick={() => props.onReply(comment)}
          className="text-xs font-semibold text-white/45 transition hover:text-[var(--store-primary,#d8fa6d)]"
        >
          {t("reply")}
        </button>
      </div>

      {props.replyTarget === comment.id && (
        <form
          onSubmit={(event) => props.onReplySubmit(event, comment.id)}
          className="mt-3 flex gap-2"
        >
          <textarea
            required
            maxLength={2000}
            autoFocus
            value={props.replyContent}
            onChange={(event) => props.onReplyContent(event.target.value)}
            placeholder={t("replyPlaceholder")}
            aria-label={t("replyTo")}
            className="min-h-12 flex-1 resize-y rounded-xl border border-white/10 bg-black/15 px-3 py-2 text-sm text-white outline-none placeholder:text-white/25 focus:border-[var(--store-primary,#d8fa6d)]"
          />
          <button
            type="submit"
            disabled={props.replying || !props.replyContent.trim()}
            aria-label={t("publishReply")}
            className="self-end rounded-full bg-[var(--store-primary,#d8fa6d)] p-3 text-[var(--store-on-primary,#0b0d0b)] disabled:opacity-50"
          >
            {props.replying ? <Loader2 size={15} className="animate-spin" /> : <Send size={15} />}
          </button>
        </form>
      )}

      {(hasMoreReplies || repliesError) && <button type="button" disabled={loadingReplies} onClick={() => void loadReplies()} className="mt-3 text-xs text-white/60">{t(loadingReplies ? "catalogLoading" : repliesError ? "catalogRetry" : "catalogViewReplies")}</button>}
      {comment.replies.length > 0 && (
        <div className="mt-4 space-y-3 border-l border-white/10 pl-3 sm:pl-4">
          {comment.replies.map((reply) => (
            <CommentCard key={reply.id} {...props} comment={reply} />
          ))}
        </div>
      )}
    </article>
  );
}

function updateComment(items: BeatComment[], id: string, update: (comment: BeatComment) => BeatComment): BeatComment[] {
  return items.map((comment) =>
    comment.id === id
      ? update(comment)
      : { ...comment, replies: updateComment(comment.replies, id, update) },
  );
}

export function BeatComments({ beatId }: { beatId: string }) {
  const { language, t } = useLanguage();
  const [open, setOpen] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const [loading, setLoading] = useState(false);
  const [comments, setComments] = useState<BeatComment[]>([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(false);
  const [loadingMore, setLoadingMore] = useState(false);
  const [account, setAccount] = useState<AuthenticatedCommentUser | null>(null);
  const [anonymous, setAnonymous] = useState(true);
  const [content, setContent] = useState("");
  const [displayName, setDisplayName] = useState("");
  const [replyTarget, setReplyTarget] = useState<string | null>(null);
  const [replyContent, setReplyContent] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [replying, setReplying] = useState(false);
  const [likingId, setLikingId] = useState<string | null>(null);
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
        setPage(commentData.pagination.page); setHasMore(commentData.pagination.hasMore);
        setAccount(currentUser);
        setAnonymous(!currentUser);
        setLoaded(true);
      })
      .catch((loadError) => {
        if (active) setError(loadError instanceof Error ? loadError.message : "COMMENTS_LOAD_FAILED");
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => { active = false; };
  }, [beatId, loaded, open]);

  async function loadMore() {
    setLoadingMore(true); setError(null);
    try {
      const result = await getBeatComments(beatId, page + 1);
      setComments((current) => [...current, ...result.items.filter((item) => !current.some(({ id }) => id === item.id))]);
      setPage(result.pagination.page); setHasMore(result.pagination.hasMore);
    } catch { setError("COMMENTS_LOAD_FAILED"); }
    finally { setLoadingMore(false); }
  }

  function displayAuthor(comment: BeatComment) {
    if (comment.isAnonymous) return comment.authorName || t("anonymousUser");
    return comment.authorName || t("communityMember");
  }

  function errorMessage(value: string) {
    const keys: Record<string, string> = {
      COMMENTS_LOAD_FAILED: "commentsLoadError",
      COMMENTS_SUBMIT_FAILED: "commentsSubmitError",
      COMMENT_LIKE_FAILED: "commentLikeError",
    };
    return keys[value] ? t(keys[value]) : value;
  }

  async function submitComment(event: FormEvent<HTMLFormElement>, parentId?: string) {
    event.preventDefault();
    if (parentId) setReplying(true);
    else setSubmitting(true);
    setError(null);
    try {
      const comment = await createBeatComment(beatId, {
        content: (parentId ? replyContent : content).trim(),
        anonymous,
        ...(anonymous && displayName.trim() ? { displayName: displayName.trim() } : {}),
        ...(parentId ? { parentId } : {}),
      });
      if (parentId) {
        setComments((current) => updateComment(current, parentId, (parent) => ({
          ...parent,
          replies: [...parent.replies, comment],
        })));
        setReplyTarget(null);
        setReplyContent("");
      } else {
        setComments((current) => [comment, ...current]);
        setContent("");
        setDisplayName("");
      }
      setTotal((current) => current + 1);
    } catch (submitError) {
      setError(submitError instanceof Error ? submitError.message : "COMMENTS_SUBMIT_FAILED");
    } finally {
      setSubmitting(false);
      setReplying(false);
    }
  }

  async function likeComment(comment: BeatComment) {
    setLikingId(comment.id);
    setError(null);
    try {
      const result = await toggleBeatCommentLike(beatId, comment.id);
      setComments((current) => updateComment(current, comment.id, (item) => ({
        ...item,
        likedByViewer: result.liked,
        likeCount: result.likeCount,
      })));
    } catch (likeError) {
      setError(likeError instanceof Error ? likeError.message : "COMMENT_LIKE_FAILED");
    } finally {
      setLikingId(null);
    }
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
          <MessageCircle size={15} />{t("comments")}{loaded && <span className="text-white/30">({total.toLocaleString(language)})</span>}
        </span>
        <span className="text-[var(--store-primary,#d8fa6d)]">{open ? t("hide") : t("viewComments")}</span>
      </button>
      {open && (
        <div className="mt-4 space-y-4">
          {loading ? (
            <div className="flex items-center justify-center gap-2 py-6 text-sm text-white/45">
              <Loader2 size={16} className="animate-spin" />{t("loadingComments")}
            </div>
          ) : error && !comments.length ? (
            <p className="rounded-xl border border-[#ff846c]/30 bg-[#ff846c]/10 p-3 text-sm text-[#ffb2a3]">{errorMessage(error)}</p>
          ) : (
            <>
              {error && <p role="alert" className="text-sm text-[#ffb2a3]">{errorMessage(error)}</p>}
              <div className="space-y-3">
                {comments.length === 0 ? (
                  <p className="rounded-xl bg-white/[0.04] p-4 text-sm text-white/45">{t("noCommentsYet")}</p>
                ) : comments.map((comment) => (
                  <CommentCard
                    key={comment.id}
                    comment={comment}
                    beatId={beatId}
                    onReplies={(parentId, replies) => setComments((current) => updateComment(current, parentId, (parent) => ({ ...parent, replies: [...parent.replies, ...replies.filter((item) => !parent.replies.some(({ id }) => id === item.id))] })))}
                    language={language}
                    replyTarget={replyTarget}
                    replyContent={replyContent}
                    replying={replying}
                    liking={likingId === comment.id}
                    onReply={(target) => { setReplyTarget(target.id); setReplyContent(""); }}
                    onReplyContent={setReplyContent}
                    onReplySubmit={submitComment}
                    onLike={likeComment}
                    displayAuthor={displayAuthor}
                  />
                ))}
              </div>
              {hasMore && <button type="button" disabled={loadingMore} onClick={() => void loadMore()} className="text-sm text-white/60">{t(loadingMore ? "catalogLoading" : "catalogLoadMore")}</button>}
              <form onSubmit={(event) => submitComment(event)} className="space-y-3 rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                <label className="block">
                  <span className="mb-2 block text-xs font-semibold uppercase tracking-[0.12em] text-white/45">{t("writeComment")}</span>
                  <textarea required maxLength={2000} value={content} onChange={(event) => setContent(event.target.value)} placeholder={t("commentPlaceholder")} className="min-h-24 w-full resize-y rounded-xl border border-white/10 bg-black/15 px-3 py-2.5 text-sm text-white outline-none placeholder:text-white/25 focus:border-[var(--store-primary,#d8fa6d)]" />
                </label>
                {account ? (
                  <fieldset>
                    <legend className="mb-2 text-xs font-semibold text-white/45">{t("commentPublishAs")}</legend>
                    <div className="flex flex-wrap gap-2">
                      <label className="flex cursor-pointer items-center gap-2 rounded-full border border-white/10 px-3 py-2 text-xs text-white/65"><input type="radio" name={`comment-identity-${beatId}`} checked={!anonymous} onChange={() => setAnonymous(false)} />{account.displayName}</label>
                      <label className="flex cursor-pointer items-center gap-2 rounded-full border border-white/10 px-3 py-2 text-xs text-white/65"><input type="radio" name={`comment-identity-${beatId}`} checked={anonymous} onChange={() => setAnonymous(true)} />{t("anonymousUser")}</label>
                    </div>
                  </fieldset>
                ) : <p className="text-xs leading-5 text-white/45">{t("commentGuestHint")}</p>}
                {anonymous && <label className="block"><span className="mb-2 block text-xs font-semibold text-white/45">{t("commentAliasLabel")}</span><input maxLength={80} value={displayName} onChange={(event) => setDisplayName(event.target.value)} placeholder={t("commentAliasPlaceholder")} className="w-full rounded-xl border border-white/10 bg-black/15 px-3 py-2.5 text-sm text-white outline-none placeholder:text-white/25 focus:border-[var(--store-primary,#d8fa6d)]" /></label>}
                <button type="submit" disabled={submitting || !content.trim()} className="flex w-full items-center justify-center gap-2 rounded-full bg-[var(--store-primary,#d8fa6d)] px-4 py-2.5 text-sm font-bold text-[var(--store-on-primary,#0b0d0b)] transition hover:bg-white hover:text-[#0b0d0b] disabled:cursor-not-allowed disabled:opacity-50"><Send size={15} />{submitting ? t("sendingComment") : t("publishComment")}</button>
              </form>
            </>
          )}
        </div>
      )}
    </section>
  );
}
