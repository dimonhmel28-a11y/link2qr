export type QRType = "url" | "email" | "phone" | "sms" | "wifi";

export type ErrorCorrectionLevel = "L" | "M" | "Q" | "H";

export type WifiSecurity = "WPA" | "WEP" | "nopass";

export interface QRFormValues {
  url: string;
  email: string;
  emailSubject: string;
  emailBody: string;
  phone: string;
  smsPhone: string;
  smsBody: string;
  wifiSsid: string;
  wifiPassword: string;
  wifiSecurity: WifiSecurity;
}

export interface QRSettingsValues {
  foregroundColor: string;
  backgroundColor: string;
  size: number;
  level: ErrorCorrectionLevel;
}

export interface QRHistoryItem {
  id: string;
  type: QRType;
  label: string;
  value: string;
  formValues: QRFormValues;
  createdAt: number;
}

export interface ToastMessage {
  id: number;
  message: string;
}

export interface URLInputProps {
  values: QRFormValues;
  type: QRType;
  onChange: <K extends keyof QRFormValues>(key: K, value: QRFormValues[K]) => void;
  isInvalid: boolean;
}

export interface QRPreviewProps {
  value: string;
  isValid: boolean;
  settings: QRSettingsValues;
  logoDataUrl: string;
}

export interface DownloadButtonProps {
  format: "png" | "svg";
  disabled: boolean;
  onDownload: () => void;
}

export interface QRTypeTabsProps {
  activeType: QRType;
  onChange: (type: QRType) => void;
}

export interface QRSettingsProps {
  settings: QRSettingsValues;
  onChange: <K extends keyof QRSettingsValues>(key: K, value: QRSettingsValues[K]) => void;
}

export interface QRHistoryProps {
  items: QRHistoryItem[];
  onSelect: (item: QRHistoryItem) => void;
  onClear: () => void;
}

export interface LogoUploaderProps {
  logoDataUrl: string;
  onChange: (value: string) => void;
}

export interface ToastProps {
  toasts: ToastMessage[];
}
