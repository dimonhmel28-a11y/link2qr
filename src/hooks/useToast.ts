"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { ToastMessage } from "@/types";

export function useToast() {
  const [toasts, setToasts] = useState<ToastMessage[]>([]);
  const timeoutIds = useRef<number[]>([]);

  useEffect(() => {
    return () => {
      timeoutIds.current.forEach((timeoutId) => window.clearTimeout(timeoutId));
    };
  }, []);

  const showToast = useCallback((message: string) => {
    const id = Date.now();

    setToasts((currentToasts) => [...currentToasts, { id, message }]);

    const timeoutId = window.setTimeout(() => {
      setToasts((currentToasts) => currentToasts.filter((toast) => toast.id !== id));
    }, 2400);

    timeoutIds.current.push(timeoutId);
  }, []);

  return { toasts, showToast };
}
