"use client";

import type { QRHistoryItem, QRHistoryProps, QRType } from "@/types";

const typeLabels: Record<QRType, string> = {
  url: "Ссылка",
  email: "Email",
  phone: "Телефон",
  sms: "SMS",
  wifi: "Wi-Fi",
};

export function QRHistory({ items, onSelect, onClear }: QRHistoryProps) {
  return (
    <section className="rounded-2xl border border-slate-200 bg-white/85 p-5 shadow-soft dark:border-white/10 dark:bg-slate-950/40">
      <div className="mb-4 flex items-center justify-between gap-4">
        <h2 className="text-lg font-bold text-slate-950 dark:text-white">История</h2>
        <button
          className="text-sm font-semibold text-slate-500 transition hover:text-slate-950 disabled:cursor-not-allowed disabled:opacity-40 dark:text-slate-400 dark:hover:text-white"
          disabled={items.length === 0}
          onClick={onClear}
          type="button"
        >
          Очистить историю
        </button>
      </div>

      {items.length > 0 ? (
        <div className="grid gap-2">
          {items.map((item) => (
            <HistoryButton item={item} key={item.id} onSelect={onSelect} />
          ))}
        </div>
      ) : (
        <p className="text-sm text-slate-500 dark:text-slate-400">Последние 10 QR-кодов появятся здесь.</p>
      )}
    </section>
  );
}

interface HistoryButtonProps {
  item: QRHistoryItem;
  onSelect: (item: QRHistoryItem) => void;
}

function HistoryButton({ item, onSelect }: HistoryButtonProps) {
  return (
    <button
      className="group flex min-w-0 items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white px-3 py-3 text-left transition hover:border-cyan-400 hover:bg-cyan-50 dark:border-white/10 dark:bg-white/5 dark:hover:border-cyan-300/40 dark:hover:bg-cyan-300/10"
      onClick={() => onSelect(item)}
      type="button"
    >
      <span className="min-w-0">
        <span className="block truncate text-sm font-semibold text-slate-950 dark:text-white">{item.label}</span>
        <span className="mt-1 block text-xs text-slate-500 dark:text-slate-400">{typeLabels[item.type]}</span>
      </span>
      <span className="shrink-0 rounded-full bg-slate-100 px-2 py-1 text-xs font-bold text-slate-600 group-hover:text-cyan-700 dark:bg-white/10 dark:text-slate-300 dark:group-hover:text-cyan-200">
        Вставить
      </span>
    </button>
  );
}
