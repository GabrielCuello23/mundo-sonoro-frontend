"use client";

import { useId, type CSSProperties, type ReactNode } from "react";
import { useLanguage } from "@/components/i18n/language-provider";

export function LaunchDisabledAction({
  label,
  className,
  wrapperClassName = "",
  noteClassName = "mt-2 text-xs leading-5 text-white/55",
  style,
  children,
}: {
  label: string;
  className: string;
  wrapperClassName?: string;
  noteClassName?: string;
  style?: CSSProperties;
  children?: ReactNode;
}) {
  const { t } = useLanguage();
  const noteId = useId();
  const message = t("paymentsUnavailableUntilLaunch");

  return (
    <div className={wrapperClassName}>
      <span className="inline-flex" title={message}>
        <button
          type="button"
          disabled
          aria-label={label}
          aria-describedby={noteId}
          style={style}
          className={`${className} cursor-not-allowed opacity-50`}
        >
          {children ?? label}
        </button>
      </span>
      <p id={noteId} className={noteClassName}>
        {message}
      </p>
    </div>
  );
}
