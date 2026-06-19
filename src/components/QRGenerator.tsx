"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { DownloadButton } from "@/components/DownloadButton";
import { LogoUploader } from "@/components/LogoUploader";
import { QRHistory } from "@/components/QRHistory";
import { QRPreview, QR_CANVAS_ID, QR_SVG_ID } from "@/components/QRPreview";
import { QRSettings } from "@/components/QRSettings";
import { QRTypeTabs } from "@/components/QRTypeTabs";
import { Toast } from "@/components/Toast";
import { URLInput } from "@/components/URLInput";
import { useLocalStorage } from "@/hooks/useLocalStorage";
import { useToast } from "@/hooks/useToast";
import type { QRFormValues, QRHistoryItem, QRSettingsValues, QRType } from "@/types";
import { buildQRValue, getQRDisplayLabel, isQRValueValid } from "@/utils/buildQRValue";
import { downloadPng, downloadSvg } from "@/utils/downloadQR";
import { addHistoryItem, MAX_HISTORY_ITEMS, QR_HISTORY_KEY } from "@/utils/storage";

const initialValues: QRFormValues = {
  url: "",
  email: "",
  emailSubject: "",
  emailBody: "",
  phone: "",
  smsPhone: "",
  smsBody: "",
  wifiSsid: "",
  wifiPassword: "",
  wifiSecurity: "WPA",
};

const initialSettings: QRSettingsValues = {
  foregroundColor: "#0f172a",
  backgroundColor: "#ffffff",
  size: 260,
  level: "H",
};

function parseHistory(value: string): QRHistoryItem[] {
  try {
    const parsedValue: unknown = JSON.parse(value);

    if (!Array.isArray(parsedValue)) {
      return [];
    }

    return parsedValue
      .filter((item): item is QRHistoryItem => {
        if (typeof item !== "object" || item === null) {
          return false;
        }

        const candidate = item as Partial<QRHistoryItem>;

        return (
          typeof candidate.id === "string" &&
          typeof candidate.label === "string" &&
          typeof candidate.value === "string" &&
          typeof candidate.createdAt === "number" &&
          typeof candidate.formValues === "object" &&
          candidate.formValues !== null
        );
      })
      .slice(0, MAX_HISTORY_ITEMS);
  } catch {
    return [];
  }
}

function hasInputForType(type: QRType, values: QRFormValues): boolean {
  if (type === "url") {
    return values.url.trim().length > 0;
  }

  if (type === "email") {
    return values.email.trim().length > 0;
  }

  if (type === "phone") {
    return values.phone.trim().length > 0;
  }

  if (type === "sms") {
    return values.smsPhone.trim().length > 0 || values.smsBody.trim().length > 0;
  }

  return values.wifiSsid.trim().length > 0 || values.wifiPassword.trim().length > 0;
}

async function copyText(value: string): Promise<void> {
  if (navigator.clipboard) {
    await navigator.clipboard.writeText(value);
    return;
  }

  const textarea = document.createElement("textarea");

  textarea.value = value;
  textarea.setAttribute("readonly", "true");
  textarea.style.position = "fixed";
  textarea.style.left = "-9999px";
  document.body.appendChild(textarea);
  textarea.select();
  document.execCommand("copy");
  textarea.remove();
}

export function QRGenerator() {
  const [activeType, setActiveType] = useState<QRType>("url");
  const [values, setValues] = useState<QRFormValues>(initialValues);
  const [settings, setSettings] = useState<QRSettingsValues>(initialSettings);
  const [logoDataUrl, setLogoDataUrl] = useState<string>("");
  const [history, setHistory] = useLocalStorage<QRHistoryItem[]>(QR_HISTORY_KEY, [], parseHistory);
  const { toasts, showToast } = useToast();
  const lastSavedValue = useRef<string>("");

  const qrValue = useMemo(() => buildQRValue(activeType, values), [activeType, values]);
  const isValid = useMemo(() => isQRValueValid(activeType, values), [activeType, values]);
  const hasInput = hasInputForType(activeType, values);
  const isInvalid = hasInput && !isValid;

  useEffect(() => {
    if (!isValid || !qrValue.trim() || lastSavedValue.current === qrValue) {
      return;
    }

    const label = getQRDisplayLabel(activeType, values);

    if (!label) {
      return;
    }

    const item: QRHistoryItem = {
      id: `${Date.now()}-${activeType}`,
      type: activeType,
      label,
      value: qrValue,
      formValues: values,
      createdAt: Date.now(),
    };

    lastSavedValue.current = qrValue;
    setHistory((currentHistory) => addHistoryItem(currentHistory, item));
  }, [activeType, isValid, qrValue, setHistory, values]);

  useEffect(() => {
    if (isInvalid) {
      showToast("Введите корректную ссылку");
    }
  }, [isInvalid, showToast]);

  const updateValue = <K extends keyof QRFormValues>(key: K, value: QRFormValues[K]) => {
    setValues((currentValues) => ({ ...currentValues, [key]: value }));
  };

  const updateSettings = <K extends keyof QRSettingsValues>(key: K, value: QRSettingsValues[K]) => {
    setSettings((currentSettings) => ({ ...currentSettings, [key]: value }));
  };

  const clearForm = () => {
    setValues(initialValues);
    setLogoDataUrl("");
    lastSavedValue.current = "";
  };

  const handleCopy = async () => {
    if (!isValid) {
      showToast("Введите корректную ссылку");
      return;
    }

    await copyText(qrValue);
    showToast("Ссылка скопирована");
  };

  const handleDownloadPng = () => {
    if (!isValid) {
      showToast("Введите корректную ссылку");
      return;
    }

    if (downloadPng(QR_CANVAS_ID)) {
      showToast("QR-код скачан");
    }
  };

  const handleDownloadSvg = () => {
    if (!isValid) {
      showToast("Введите корректную ссылку");
      return;
    }

    if (downloadSvg(QR_SVG_ID)) {
      showToast("QR-код скачан");
    }
  };

  const handleHistorySelect = useCallback((item: QRHistoryItem) => {
    setActiveType(item.type);
    setValues(item.formValues);
    lastSavedValue.current = item.value;
  }, []);

  const clearHistory = () => {
    setHistory([]);
  };

  return (
    <>
      <Toast toasts={toasts} />

      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_380px]">
        <div className="grid gap-6">
          <section
            aria-labelledby="main-heading"
            className="rounded-3xl border border-slate-200 bg-white/85 p-5 shadow-soft backdrop-blur sm:p-6 dark:border-white/10 dark:bg-white/[0.06]"
          >
            <div className="mb-5 flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.22em] text-cyan-600 dark:text-cyan-300">
                  Generator
                </p>
                <h1 className="mt-2 text-3xl font-bold text-slate-950 sm:text-5xl dark:text-white" id="main-heading">
                  Link2QR
                </h1>
                <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-600 sm:text-base dark:text-slate-300">
                  Создавайте QR-коды для ссылок, контактов, сообщений и Wi-Fi с настройками цвета,
                  размера, коррекции ошибок и логотипом.
                </p>
              </div>
            </div>

            <QRTypeTabs activeType={activeType} onChange={setActiveType} />

            <div className="mt-6">
              <URLInput isInvalid={isInvalid} onChange={updateValue} type={activeType} values={values} />
              {isInvalid ? (
                <p className="mt-3 text-sm font-semibold text-rose-600 dark:text-rose-300">
                  Введите корректную ссылку
                </p>
              ) : (
                <p className="mt-3 text-sm text-slate-500 dark:text-slate-400">
                  QR-код обновляется автоматически после ввода данных.
                </p>
              )}
            </div>

            <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              <button
                aria-label="Очистить все поля формы"
                className="app-button border border-slate-200 bg-white text-slate-800 hover:bg-slate-100 dark:border-white/10 dark:bg-white/5 dark:text-slate-100 dark:hover:bg-white/10"
                onClick={clearForm}
                type="button"
              >
                Очистить
              </button>
              <button
                aria-label="Скопировать текущее значение QR-кода"
                className="app-button border border-slate-200 bg-white text-slate-800 hover:bg-slate-100 dark:border-white/10 dark:bg-white/5 dark:text-slate-100 dark:hover:bg-white/10"
                onClick={handleCopy}
                type="button"
              >
                Скопировать ссылку
              </button>
              <DownloadButton disabled={!isValid} format="png" onDownload={handleDownloadPng} />
              <DownloadButton disabled={!isValid} format="svg" onDownload={handleDownloadSvg} />
            </div>
          </section>

          <div className="grid gap-6 xl:grid-cols-2">
            <QRSettings onChange={updateSettings} settings={settings} />
            <LogoUploader logoDataUrl={logoDataUrl} onChange={setLogoDataUrl} />
          </div>

          <QRHistory items={history} onClear={clearHistory} onSelect={handleHistorySelect} />
        </div>

        <QRPreview isValid={isValid} logoDataUrl={logoDataUrl} settings={settings} value={qrValue} />
      </div>
    </>
  );
}
