"use client";

import {
  createContext,
  useContext,
  useEffect,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import { isLanguage, type Language } from "./language";

const languageChangeEvent = "armada-language-change";

type LanguageContextValue = {
  language: Language;
  setLanguage: (language: Language) => void;
};

const LanguageContext = createContext<LanguageContextValue | null>(null);

function getSavedLanguage(): Language | null {
  const savedLanguage = document.cookie
    .split(";")
    .map((cookie) => cookie.trim())
    .find((cookie) => cookie.startsWith("armada-language="))
    ?.slice("armada-language=".length);

  return isLanguage(savedLanguage) ? savedLanguage : null;
}

function subscribeToLanguageChanges(onChange: () => void) {
  window.addEventListener(languageChangeEvent, onChange);
  return () => window.removeEventListener(languageChangeEvent, onChange);
}

export function LanguageProvider({
  children,
  initialLanguage,
}: {
  children: ReactNode;
  initialLanguage: Language;
}) {
  const language = useSyncExternalStore(
    subscribeToLanguageChanges,
    () => getSavedLanguage() ?? initialLanguage,
    () => initialLanguage,
  );

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  function setLanguage(nextLanguage: Language) {
    document.cookie = `armada-language=${nextLanguage}; Path=/; Max-Age=31536000; SameSite=Lax`;
    window.dispatchEvent(new Event(languageChangeEvent));
  }

  return (
    <LanguageContext.Provider value={{ language, setLanguage }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);

  if (!context) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }

  return context;
}