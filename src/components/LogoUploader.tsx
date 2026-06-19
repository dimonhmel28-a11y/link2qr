"use client";

import type { ChangeEvent } from "react";
import type { LogoUploaderProps } from "@/types";

export function LogoUploader({ logoDataUrl, onChange }: LogoUploaderProps) {
  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];

    if (!file) {
      return;
    }

    const reader = new FileReader();

    reader.addEventListener("load", () => {
      if (typeof reader.result === "string") {
        onChange(reader.result);
      }
    });

    reader.readAsDataURL(file);
  };

  return (
    <section
      aria-labelledby="logo-uploader-heading"
      className="rounded-2xl border border-slate-200 bg-white/85 p-5 shadow-soft dark:border-white/10 dark:bg-slate-950/40"
    >
      <div className="mb-4">
        <h2 className="text-lg font-bold text-slate-950 dark:text-white" id="logo-uploader-heading">
          Логотип
        </h2>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
          PNG, JPG или SVG поверх центра QR-кода.
        </p>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <label className="app-button cursor-pointer bg-slate-950 text-white hover:bg-slate-800 dark:bg-white dark:text-slate-950 dark:hover:bg-slate-100">
          Загрузить логотип
          <input
            accept="image/*"
            aria-label="Загрузить изображение логотипа"
            className="sr-only"
            onChange={handleChange}
            type="file"
          />
        </label>

        {logoDataUrl ? (
          <button
            aria-label="Удалить загруженный логотип"
            className="app-button border border-slate-200 bg-white text-slate-800 hover:bg-slate-100 dark:border-white/10 dark:bg-white/5 dark:text-slate-200 dark:hover:bg-white/10"
            onClick={() => onChange("")}
            type="button"
          >
            Удалить
          </button>
        ) : null}
      </div>
    </section>
  );
}
