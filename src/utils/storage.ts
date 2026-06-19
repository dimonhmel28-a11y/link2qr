import type { QRFormValues, QRHistoryItem, QRType, WifiSecurity } from "@/types";

export const QR_HISTORY_KEY = "link2qr-history";
export const MAX_HISTORY_ITEMS = 10;

const qrTypes: QRType[] = ["url", "email", "phone", "sms", "wifi"];
const wifiSecurityTypes: WifiSecurity[] = ["WPA", "WEP", "nopass"];

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function isQRType(value: unknown): value is QRType {
  return typeof value === "string" && qrTypes.includes(value as QRType);
}

function isWifiSecurity(value: unknown): value is WifiSecurity {
  return typeof value === "string" && wifiSecurityTypes.includes(value as WifiSecurity);
}

function isFormValues(value: unknown): value is QRFormValues {
  if (!isRecord(value)) {
    return false;
  }

  return (
    typeof value.url === "string" &&
    typeof value.email === "string" &&
    typeof value.emailSubject === "string" &&
    typeof value.emailBody === "string" &&
    typeof value.phone === "string" &&
    typeof value.smsPhone === "string" &&
    typeof value.smsBody === "string" &&
    typeof value.wifiSsid === "string" &&
    typeof value.wifiPassword === "string" &&
    isWifiSecurity(value.wifiSecurity)
  );
}

function isHistoryItem(value: unknown): value is QRHistoryItem {
  if (!isRecord(value)) {
    return false;
  }

  return (
    typeof value.id === "string" &&
    isQRType(value.type) &&
    typeof value.label === "string" &&
    typeof value.value === "string" &&
    typeof value.createdAt === "number" &&
    isFormValues(value.formValues)
  );
}

export function readHistory(): QRHistoryItem[] {
  if (typeof window === "undefined") {
    return [];
  }

  try {
    const storedValue = window.localStorage.getItem(QR_HISTORY_KEY);

    if (!storedValue) {
      return [];
    }

    const parsedValue: unknown = JSON.parse(storedValue);

    if (!Array.isArray(parsedValue)) {
      return [];
    }

    return parsedValue.filter(isHistoryItem).slice(0, MAX_HISTORY_ITEMS);
  } catch {
    return [];
  }
}

export function writeHistory(items: QRHistoryItem[]): void {
  if (typeof window === "undefined") {
    return;
  }

  window.localStorage.setItem(QR_HISTORY_KEY, JSON.stringify(items.slice(0, MAX_HISTORY_ITEMS)));
}

export function addHistoryItem(items: QRHistoryItem[], item: QRHistoryItem): QRHistoryItem[] {
  const withoutDuplicate = items.filter((historyItem) => historyItem.value !== item.value);

  return [item, ...withoutDuplicate].slice(0, MAX_HISTORY_ITEMS);
}
