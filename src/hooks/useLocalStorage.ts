"use client";

import { useEffect, useState } from "react";

export function useLocalStorage<T>(
  key: string,
  initialValue: T,
  parseValue: (value: string) => T,
): [T, (value: T | ((currentValue: T) => T)) => void] {
  const [storedValue, setStoredValue] = useState<T>(initialValue);

  useEffect(() => {
    try {
      const item = window.localStorage.getItem(key);

      if (item) {
        setStoredValue(parseValue(item));
      }
    } catch {
      setStoredValue(initialValue);
    }
  }, [initialValue, key, parseValue]);

  const setValue = (value: T | ((currentValue: T) => T)) => {
    setStoredValue((currentValue) => {
      const nextValue = value instanceof Function ? value(currentValue) : value;

      window.localStorage.setItem(key, JSON.stringify(nextValue));

      return nextValue;
    });
  };

  return [storedValue, setValue];
}
