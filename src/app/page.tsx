import { QRGenerator } from "@/components/QRGenerator";
import { ThemeToggle } from "@/components/ThemeToggle";

export default function HomePage() {
  return (
    <main
      aria-labelledby="main-heading"
      className="min-h-screen overflow-hidden bg-slate-50 text-slate-950 transition-colors dark:bg-slate-950 dark:text-white"
    >
      <div className="pointer-events-none fixed inset-0 bg-[radial-gradient(circle_at_20%_10%,rgba(6,182,212,0.16),transparent_28%),radial-gradient(circle_at_80%_0%,rgba(16,185,129,0.12),transparent_30%),linear-gradient(180deg,#f8fafc_0%,#e2e8f0_52%,#f8fafc_100%)] dark:bg-[radial-gradient(circle_at_20%_10%,rgba(34,211,238,0.16),transparent_28%),radial-gradient(circle_at_80%_0%,rgba(16,185,129,0.12),transparent_30%),linear-gradient(180deg,#020617_0%,#0f172a_52%,#020617_100%)]" />

      <div className="relative mx-auto flex min-h-screen w-full max-w-7xl flex-col px-4 py-5 sm:px-6 lg:px-8">
        <header
          aria-label="Верхняя панель Link2QR"
          className="mb-8 flex items-center justify-between gap-4 rounded-3xl border border-slate-200 bg-white/80 px-4 py-3 shadow-soft backdrop-blur dark:border-white/10 dark:bg-white/[0.05]"
        >
          <div className="flex items-center gap-3">
            <div className="grid h-11 w-11 place-items-center rounded-2xl bg-cyan-500 text-base font-black text-white dark:bg-cyan-400 dark:text-slate-950">
              QR
            </div>
            <div>
              <p className="text-base font-bold leading-tight">Link2QR</p>
              <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                QR-коды для быстрых действий
              </p>
            </div>
          </div>
          <ThemeToggle />
        </header>

        <QRGenerator />

        <footer
          aria-label="Информация о приватности Link2QR"
          className="mt-10 border-t border-slate-200 py-6 text-sm text-slate-500 dark:border-white/10 dark:text-slate-400"
        >
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <p>Link2QR. Быстрая генерация QR-кодов прямо в браузере.</p>
            <p>История и настройки сохраняются локально на вашем устройстве.</p>
          </div>
        </footer>
      </div>
    </main>
  );
}
