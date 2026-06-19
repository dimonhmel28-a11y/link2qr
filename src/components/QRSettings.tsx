"use client";

import type { ErrorCorrectionLevel, QRSettingsProps } from "@/types";

const levels: ErrorCorrectionLevel[] = ["L", "M", "Q", "H"];

export function QRSettings({ settings, onChange }: QRSettingsProps) {
  return (
    <section
      aria-labelledby="qr-settings-heading"
      className="rounded-2xl border border-slate-200 bg-white/85 p-5 shadow-soft dark:border-white/10 dark:bg-slate-950/40"
    >
      <div className="mb-4 flex items-center justify-between gap-3">
        <h2 className="text-lg font-bold text-slate-950 dark:text-white" id="qr-settings-heading">
          Внешний вид
        </h2>
        <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600 dark:bg-white/10 dark:text-slate-300">
          {settings.size}px
        </span>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <ColorField
          label="Цвет QR-кода"
          value={settings.foregroundColor}
          onChange={(value) => onChange("foregroundColor", value)}
        />
        <ColorField
          label="Цвет фона"
          value={settings.backgroundColor}
          onChange={(value) => onChange("backgroundColor", value)}
        />
      </div>

      <label className="mt-5 block">
        <span className="mb-2 block text-sm font-semibold text-slate-700 dark:text-slate-200">
          Размер QR-кода
        </span>
        <input
          aria-label="Размер QR-кода в пикселях"
          className="w-full accent-cyan-500 dark:accent-cyan-400"
          max={360}
          min={180}
          onChange={(event) => onChange("size", Number(event.target.value))}
          step={10}
          type="range"
          value={settings.size}
        />
      </label>

      <div className="mt-5">
        <span className="mb-2 block text-sm font-semibold text-slate-700 dark:text-slate-200">
          Коррекция ошибок
        </span>
        <div aria-label="Уровень коррекции ошибок" className="grid grid-cols-4 gap-2" role="group">
          {levels.map((level) => (
            <button
              aria-pressed={settings.level === level}
              aria-label={`Установить коррекцию ошибок ${level}`}
              className={`rounded-xl border px-3 py-2 text-sm font-bold transition ${
                settings.level === level
                  ? "border-cyan-500 bg-cyan-500 text-white dark:border-cyan-300 dark:bg-cyan-400 dark:text-slate-950"
                  : "border-slate-200 bg-white text-slate-600 hover:bg-slate-100 dark:border-white/10 dark:bg-white/5 dark:text-slate-300 dark:hover:bg-white/10"
              }`}
              key={level}
              onClick={() => onChange("level", level)}
              type="button"
            >
              {level}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

interface ColorFieldProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
}

function ColorField({ label, value, onChange }: ColorFieldProps) {
  return (
    <label className="block">
      <span className="mb-2 block text-sm font-semibold text-slate-700 dark:text-slate-200">{label}</span>
      <div className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white p-2 dark:border-white/10 dark:bg-white/5">
        <input
          aria-label={label}
          className="h-10 w-12 cursor-pointer rounded-xl border-0 bg-transparent p-0"
          onChange={(event) => onChange(event.target.value)}
          type="color"
          value={value}
        />
        <input
          aria-label={`${label}: текстовое значение цвета`}
          className="min-w-0 flex-1 bg-transparent text-sm font-semibold uppercase text-slate-800 outline-none dark:text-slate-100"
          onChange={(event) => onChange(event.target.value)}
          value={value}
        />
      </div>
    </label>
  );
}
