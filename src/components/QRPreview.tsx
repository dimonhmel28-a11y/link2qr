"use client";

import { QRCodeCanvas, QRCodeSVG } from "qrcode.react";
import type { QRPreviewProps } from "@/types";

export const QR_CANVAS_ID = "link2qr-canvas";
export const QR_SVG_ID = "link2qr-svg";

export function QRPreview({ value, isValid, settings, logoDataUrl }: QRPreviewProps) {
  const imageSettings = logoDataUrl
    ? {
        src: logoDataUrl,
        height: Math.max(38, Math.round(settings.size * 0.2)),
        width: Math.max(38, Math.round(settings.size * 0.2)),
        excavate: true,
      }
    : undefined;

  return (
    <section
      aria-labelledby="qr-preview-heading"
      className="sticky top-6 flex min-h-[430px] flex-col rounded-3xl border border-slate-200 bg-white/85 p-5 shadow-soft dark:border-white/10 dark:bg-slate-950/70"
    >
      <div className="mb-5 flex items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-slate-950 dark:text-white" id="qr-preview-heading">
            Превью
          </h2>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">Готовый QR-код для скачивания.</p>
        </div>
        <div className="h-3 w-3 rounded-full bg-emerald-500 shadow-lg shadow-emerald-500/40 dark:bg-emerald-400 dark:shadow-emerald-400/40" />
      </div>

      <div
        aria-live="polite"
        className="grid flex-1 place-items-center rounded-3xl border border-slate-200 bg-[radial-gradient(circle_at_top,_rgba(6,182,212,0.12),_transparent_36%),#f8fafc] p-5 dark:border-white/10 dark:bg-[radial-gradient(circle_at_top,_rgba(34,211,238,0.12),_transparent_36%),#020617]"
      >
        {isValid ? (
          <div
            aria-label="Сгенерированный QR-код"
            className="rounded-[28px] bg-white p-5 shadow-2xl shadow-cyan-950/15 dark:shadow-cyan-950/50"
            role="img"
          >
            <QRCodeCanvas
              bgColor={settings.backgroundColor}
              fgColor={settings.foregroundColor}
              id={QR_CANVAS_ID}
              imageSettings={imageSettings}
              includeMargin
              level={settings.level}
              size={settings.size}
              value={value}
            />
            <div className="hidden">
              <QRCodeSVG
                bgColor={settings.backgroundColor}
                fgColor={settings.foregroundColor}
                id={QR_SVG_ID}
                imageSettings={imageSettings}
                includeMargin
                level={settings.level}
                size={settings.size}
                value={value}
              />
            </div>
          </div>
        ) : (
          <div className="max-w-64 text-center">
            <div className="mx-auto mb-4 grid h-16 w-16 place-items-center rounded-2xl border border-slate-200 bg-white text-2xl text-slate-500 dark:border-white/10 dark:bg-white/5 dark:text-slate-300">
              QR
            </div>
            <p className="text-sm font-medium text-slate-500 dark:text-slate-400">
              Заполните поля корректно, и QR-код появится здесь автоматически.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
