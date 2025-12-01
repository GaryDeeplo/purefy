import { createContext, useContext, useState, useEffect, type ReactNode } from "react";

export type Language = "fr" | "pt" | "lb";

interface TranslationContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const TranslationContext = createContext<TranslationContextType | undefined>(undefined);

const STORAGE_KEY = "purefy-language";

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

const SUPPORTED_LANGUAGES: Language[] = ["fr", "pt", "lb"];

export function TranslationProvider({ children, translations }: TranslationProviderProps) {
  const [language, setLanguageState] = useState<Language>(() => {
    if (typeof window !== "undefined") {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored && SUPPORTED_LANGUAGES.includes(stored as Language)) {
        return stored as Language;
      }
    }
    return "fr";
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, language);
    document.documentElement.lang = language;
  }, [language]);

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
  };

  const t = (key: string): string => {
    const translation = getNestedValue(translations[language] as Record<string, unknown>, key);
    if (translation === key) {
      const fallback = getNestedValue(translations.fr as Record<string, unknown>, key);
      return fallback;
    }
    return translation;
  };

  return (
    <TranslationContext.Provider value={{ language, setLanguage, t }}>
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
