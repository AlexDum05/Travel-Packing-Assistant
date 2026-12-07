import { useState, useEffect } from 'react';

// Acest hook funcționează exact ca useState, dar citește și scrie automat în localStorage
export function useLocalStorage(key, initialValue) {
  // Inițializăm starea cu datele din localStorage (dacă există) sau cu valoarea implicită
  const [value, setValue] = useState(() => {
    const savedValue = localStorage.getItem(key);
    if (savedValue) return JSON.parse(savedValue);
    return initialValue;
  });

  // useEffect rulează de fiecare dată când 'value' sau 'key' se modifică, salvând noul string JSON
  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(value));
  }, [key, value]);

  return [value, setValue];
}