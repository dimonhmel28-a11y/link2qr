"use client";

import type { ToastProps } from "@/types";

export function Toast({ toasts }: ToastProps) {
  return (
    <div className="pointer-events-none fixed right-4 top-4 z-50 grid w-[calc(100%-2rem)] max-w-sm gap-3 sm:right-6 sm:top-6">
      {toasts.map((toast) => (
        <div
          className="rounded-2xl border border-cyan-500/20 bg-white/95 px-4 py-3 text-sm font-semibold text-slate-950 shadow-2xl shadow-cyan-950/15 backdrop-blur dark:border-cyan-300/30 dark:bg-slate-950/95 dark:text-white dark:shadow-cyan-950/50"
          key={toast.id}
        >
          {toast.message}
        </div>
      ))}
    </div>
  );
}
