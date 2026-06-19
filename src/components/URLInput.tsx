"use client";

import type { ReactNode } from "react";
import type { URLInputProps } from "@/types";

export function URLInput({ values, type, onChange, isInvalid }: URLInputProps) {
  const invalidClass = isInvalid ? "border-rose-400 focus:border-rose-400 focus:ring-rose-400/20" : "";

  if (type === "email") {
    return (
      <div className="grid gap-4">
        <Field label="Email">
          <input
            aria-invalid={isInvalid}
            className={`app-input ${invalidClass}`}
            inputMode="email"
            onChange={(event) => onChange("email", event.target.value)}
            placeholder="name@example.com"
            type="email"
            value={values.email}
          />
        </Field>
        <Field label="Тема письма">
          <input
            className="app-input"
            onChange={(event) => onChange("emailSubject", event.target.value)}
            placeholder="Например, заявка с сайта"
            type="text"
            value={values.emailSubject}
          />
        </Field>
        <Field label="Текст письма">
          <textarea
            className="app-input min-h-28 resize-y"
            onChange={(event) => onChange("emailBody", event.target.value)}
            placeholder="Текст, который откроется в письме"
            value={values.emailBody}
          />
        </Field>
      </div>
    );
  }

  if (type === "phone") {
    return (
      <Field label="Номер телефона">
        <input
          aria-invalid={isInvalid}
          className={`app-input ${invalidClass}`}
          inputMode="tel"
          onChange={(event) => onChange("phone", event.target.value)}
          placeholder="+7 999 123-45-67"
          type="tel"
          value={values.phone}
        />
      </Field>
    );
  }

  if (type === "sms") {
    return (
      <div className="grid gap-4">
        <Field label="Номер телефона">
          <input
            aria-invalid={isInvalid}
            className={`app-input ${invalidClass}`}
            inputMode="tel"
            onChange={(event) => onChange("smsPhone", event.target.value)}
            placeholder="+7 999 123-45-67"
            type="tel"
            value={values.smsPhone}
          />
        </Field>
        <Field label="Текст SMS">
          <textarea
            className="app-input min-h-24 resize-y"
            onChange={(event) => onChange("smsBody", event.target.value)}
            placeholder="Ваше сообщение"
            value={values.smsBody}
          />
        </Field>
      </div>
    );
  }

  if (type === "wifi") {
    return (
      <div className="grid gap-4">
        <Field label="Название сети">
          <input
            aria-invalid={isInvalid}
            className={`app-input ${invalidClass}`}
            onChange={(event) => onChange("wifiSsid", event.target.value)}
            placeholder="Office Wi-Fi"
            type="text"
            value={values.wifiSsid}
          />
        </Field>
        <Field label="Пароль">
          <input
            className="app-input"
            disabled={values.wifiSecurity === "nopass"}
            onChange={(event) => onChange("wifiPassword", event.target.value)}
            placeholder={values.wifiSecurity === "nopass" ? "Не требуется" : "Пароль сети"}
            type="text"
            value={values.wifiPassword}
          />
        </Field>
        <Field label="Тип защиты">
          <select
            className="app-input"
            onChange={(event) => onChange("wifiSecurity", event.target.value as typeof values.wifiSecurity)}
            value={values.wifiSecurity}
          >
            <option value="WPA">WPA</option>
            <option value="WEP">WEP</option>
            <option value="nopass">Без пароля</option>
          </select>
        </Field>
      </div>
    );
  }

  return (
    <Field label="URL">
      <input
        aria-invalid={isInvalid}
        className={`app-input ${invalidClass}`}
        inputMode="url"
        onChange={(event) => onChange("url", event.target.value)}
        placeholder="https://example.com"
        type="url"
        value={values.url}
      />
    </Field>
  );
}

interface FieldProps {
  children: ReactNode;
  label: string;
}

function Field({ children, label }: FieldProps) {
  return (
    <label className="block">
      <span className="mb-2 block text-sm font-semibold text-slate-700 dark:text-slate-200">{label}</span>
      {children}
    </label>
  );
}
