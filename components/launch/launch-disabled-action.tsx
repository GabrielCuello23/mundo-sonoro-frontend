"use client";

import { useId } from "react";
import { useLanguage } from "@/components/i18n/language-provider";

export function LaunchDisabledAction({
  label,
  className,
  wrapperClassName = "",
  noteClassName = "mt-2 text-xs leading-5 text-white/55",
}: {
  label: string;
  className: string;
  wrapperClassName?: string;
  noteClassName?: string;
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
          aria-describedby={noteId}
          className={`${className} cursor-not-allowed opacity-50`}
        >
          {label}
        </button>
      </span>
      <p id={noteId} className={noteClassName}>
        {message}
      </p>
    </div>
  );
}
