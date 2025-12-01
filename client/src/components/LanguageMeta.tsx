import { useEffect } from "react";
import { useLocation } from "wouter";
import { useTranslation, type Language } from "@/lib/i18n";
import { buildLocalizedPath, stripLanguagePrefix } from "@/lib/languageRouting";

const languageToHtmlLang: Record<Language, string> = {
  fr: "fr",
  pt: "pt",
  lb: "lb"
};

const languageToHreflang: Record<Language, string> = {
  fr: "fr-LU",
  pt: "pt-PT",
  lb: "lb-LU"
};

export default function LanguageMeta() {
  const { language } = useTranslation();
  const [location] = useLocation();

  useEffect(() => {
    document.documentElement.lang = languageToHtmlLang[language];
    
    const existingHreflangs = document.querySelectorAll('link[rel="alternate"][hreflang]');
    existingHreflangs.forEach(link => link.remove());
    
    const existingCanonical = document.querySelector('link[rel="canonical"]');
    if (existingCanonical) {
      existingCanonical.remove();
    }

    const basePath = stripLanguagePrefix(location);
    const languages: Language[] = ["fr", "pt", "lb"];
    
    const baseUrl = window.location.origin;
    
    languages.forEach(lang => {
      const link = document.createElement("link");
      link.rel = "alternate";
      link.hreflang = languageToHreflang[lang];
      link.href = `${baseUrl}${buildLocalizedPath(basePath, lang)}`;
      document.head.appendChild(link);
    });

    const xDefaultLink = document.createElement("link");
    xDefaultLink.rel = "alternate";
    xDefaultLink.hreflang = "x-default";
    xDefaultLink.href = `${baseUrl}${basePath}`;
    document.head.appendChild(xDefaultLink);

    const canonicalLink = document.createElement("link");
    canonicalLink.rel = "canonical";
    canonicalLink.href = `${baseUrl}${buildLocalizedPath(basePath, language)}`;
    document.head.appendChild(canonicalLink);

    return () => {
      const hreflangsToRemove = document.querySelectorAll('link[rel="alternate"][hreflang]');
      hreflangsToRemove.forEach(link => link.remove());
      const canonicalToRemove = document.querySelector('link[rel="canonical"]');
      if (canonicalToRemove) {
        canonicalToRemove.remove();
      }
    };
  }, [language, location]);

  return null;
}
