import type { QRFormValues, QRType } from "@/types";
import { validateEmail, validatePhone, validateUrl } from "@/utils/validateUrl";

function encodeMailPart(value: string): string {
  return encodeURIComponent(value.trim());
}

function escapeWifiValue(value: string): string {
  return value.replace(/([\\;,:"])/g, "\\$1");
}

export function buildQRValue(type: QRType, values: QRFormValues): string {
  if (type === "url") {
    return values.url.trim();
  }

  if (type === "email") {
    const params = new URLSearchParams();

    if (values.emailSubject.trim()) {
      params.set("subject", values.emailSubject.trim());
    }

    if (values.emailBody.trim()) {
      params.set("body", values.emailBody.trim());
    }

    const query = params.toString();

    return `mailto:${encodeMailPart(values.email)}${query ? `?${query}` : ""}`;
  }

  if (type === "phone") {
    return `tel:${values.phone.trim()}`;
  }

  if (type === "sms") {
    const body = values.smsBody.trim();

    return `SMSTO:${values.smsPhone.trim()}:${body}`;
  }

  const security = values.wifiSecurity;
  const password = security === "nopass" ? "" : escapeWifiValue(values.wifiPassword);

  return `WIFI:T:${security};S:${escapeWifiValue(values.wifiSsid)};P:${password};;`;
}

export function isQRValueValid(type: QRType, values: QRFormValues): boolean {
  if (type === "url") {
    return validateUrl(values.url);
  }

  if (type === "email") {
    return validateEmail(values.email);
  }

  if (type === "phone") {
    return validatePhone(values.phone);
  }

  if (type === "sms") {
    return validatePhone(values.smsPhone);
  }

  const hasSsid = values.wifiSsid.trim().length > 0;
  const hasPassword = values.wifiSecurity === "nopass" || values.wifiPassword.trim().length > 0;

  return hasSsid && hasPassword;
}

export function getQRDisplayLabel(type: QRType, values: QRFormValues): string {
  if (type === "url") {
    return values.url.trim();
  }

  if (type === "email") {
    return values.email.trim();
  }

  if (type === "phone") {
    return values.phone.trim();
  }

  if (type === "sms") {
    return values.smsPhone.trim();
  }

  return values.wifiSsid.trim();
}
