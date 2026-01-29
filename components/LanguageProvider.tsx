"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";

export type Language = "en";

type LanguageContextValue = {
  lang: Language;
  isEn: boolean;
  toggleLanguage: () => void;
  setLanguage: (lang: Language) => void;
};

const LanguageContext = createContext<LanguageContextValue | undefined>(undefined);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLang] = useState<Language>("en");

  // Force English everywhere; ignore stored values
  useEffect(() => {
    setLang("en");
  }, []);

  const setLanguage = (_l: Language) => {
    setLang("en");
  };

  const toggleLanguage = () => setLang("en");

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
