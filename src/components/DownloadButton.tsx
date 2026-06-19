"use client";

import type { DownloadButtonProps } from "@/types";

export function DownloadButton({ format, disabled, onDownload }: DownloadButtonProps) {
  const label = `Скачать QR-код в формате ${format.toUpperCase()}`;

  return (
    <button
      aria-label={label}
      className={`app-button w-full ${
        format === "png"
          ? "bg-cyan-500 text-white shadow-lg shadow-cyan-500/20 hover:bg-cyan-600 dark:bg-cyan-400 dark:text-slate-950 dark:hover:bg-cyan-300"
          : "border border-slate-200 bg-white text-slate-800 hover:bg-slate-100 dark:border-white/10 dark:bg-white/5 dark:text-slate-100 dark:hover:bg-white/10"
      }`}
      disabled={disabled}
      onClick={onDownload}
      title={label}
      type="button"
    >
      Скачать {format.toUpperCase()}
    </button>
  );
}
