"use client";

import type { QRType, QRTypeTabsProps } from "@/types";

const tabs: Array<{ type: QRType; label: string }> = [
  { type: "url", label: "Ссылка" },
  { type: "email", label: "Email" },
  { type: "phone", label: "Телефон" },
  { type: "sms", label: "SMS" },
  { type: "wifi", label: "Wi-Fi" },
];

export function QRTypeTabs({ activeType, onChange }: QRTypeTabsProps) {
  return (
    <div
      aria-label="Тип QR-кода"
      className="flex flex-wrap gap-2 rounded-2xl border border-slate-200 bg-slate-100 p-2 dark:border-white/10 dark:bg-slate-950/40"
      role="tablist"
    >
      {tabs.map((tab) => {
        const isActive = tab.type === activeType;

        return (
          <button
            aria-selected={isActive}
            className={`rounded-xl px-4 py-2 text-sm font-semibold transition ${
              isActive
                ? "bg-cyan-500 text-white shadow-lg shadow-cyan-500/20 dark:bg-cyan-400 dark:text-slate-950"
                : "text-slate-600 hover:bg-white hover:text-slate-950 dark:text-slate-300 dark:hover:bg-white/10 dark:hover:text-white"
            }`}
            key={tab.type}
            onClick={() => onChange(tab.type)}
            role="tab"
            type="button"
          >
            {tab.label}
          </button>
        );
      })}
    </div>
  );
}
