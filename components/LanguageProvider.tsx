"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";

export type Language = "nl" | "en";

type LanguageContextValue = {
  lang: Language;
  isEn: boolean;
  toggleLanguage: () => void;
  setLanguage: (lang: Language) => void;
};

const LanguageContext = createContext<LanguageContextValue | undefined>(undefined);

const STORAGE_KEY = "deeptone_lang";

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLang] = useState<Language>("nl");

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored === "en" || stored === "nl") {
      setLang(stored);
    }
  }, []);

  const setLanguage = (l: Language) => {
    setLang(l);
    localStorage.setItem(STORAGE_KEY, l);
  };

  const toggleLanguage = () => setLanguage(lang === "en" ? "nl" : "en");

  const value = useMemo(
    () => ({ lang, isEn: lang === "en", toggleLanguage, setLanguage }),
    [lang]
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLanguage must be used within LanguageProvider");
  return ctx;
}
