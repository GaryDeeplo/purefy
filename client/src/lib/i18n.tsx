import { createContext, useContext, useState, useEffect, useCallback, type ReactNode } from "react";
import { useLocation } from "wouter";
import { detectLanguageFromPath, buildLocalizedPath, getCurrentLogicalPath } from "./languageRouting";

export type Language = "fr" | "pt" | "lb";

interface TranslationContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
  localePath: (path: string) => string;
}

const TranslationContext = createContext<TranslationContextType | undefined>(undefined);

function getNestedValue(obj: Record<string, unknown>, path: string): string {
  const keys = path.split(".");
  let current: unknown = obj;
  
  for (const key of keys) {
    if (current && typeof current === "object" && key in current) {
      current = (current as Record<string, unknown>)[key];
    } else {
      return path;
    }
  }
  
  return typeof current === "string" ? current : path;
}

interface TranslationProviderProps {
  children: ReactNode;
  translations: Record<Language, Record<string, unknown>>;
}

export function TranslationProvider({ children, translations }: TranslationProviderProps) {
  const [location, setLocation] = useLocation();
  
  const [language, setLanguageState] = useState<Language>(() => {
    if (typeof window !== "undefined") {
      return detectLanguageFromPath(window.location.pathname);
    }
    return "fr";
  });

  useEffect(() => {
    const detectedLang = detectLanguageFromPath(location);
    if (detectedLang !== language) {
      setLanguageState(detectedLang);
    }
    document.documentElement.lang = detectedLang === "lb" ? "lb" : detectedLang;
  }, [location]);

  const setLanguage = useCallback((lang: Language) => {
    if (lang !== language) {
      const currentLogicalPath = getCurrentLogicalPath();
      const newPath = buildLocalizedPath(currentLogicalPath, lang);
      setLanguageState(lang);
      setLocation(newPath);
    }
  }, [language, setLocation]);

  const t = useCallback((key: string): string => {
    const translation = getNestedValue(translations[language] as Record<string, unknown>, key);
    if (translation === key) {
      const fallback = getNestedValue(translations.fr as Record<string, unknown>, key);
      return fallback;
    }
    return translation;
  }, [language, translations]);

  const localePath = useCallback((path: string): string => {
    return buildLocalizedPath(path, language);
  }, [language]);

  return (
    <TranslationContext.Provider value={{ language, setLanguage, t, localePath }}>
      {children}
    </TranslationContext.Provider>
  );
}

export function useTranslation() {
  const context = useContext(TranslationContext);
  if (!context) {
    throw new Error("useTranslation must be used within a TranslationProvider");
  }
  return context;
}
