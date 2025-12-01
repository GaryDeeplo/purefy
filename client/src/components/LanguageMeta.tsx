import { useEffect, useRef } from "react";
import { useLocation } from "wouter";
import { useTranslation, type Language } from "@/lib/i18n";
import { buildLocalizedPath, stripLanguagePrefix } from "@/lib/languageRouting";

const languageToHreflang: Record<Language, string> = {
  fr: "fr-LU",
  pt: "pt-PT",
  lb: "lb-LU"
};

export default function LanguageMeta() {
  const { language } = useTranslation();
  const [location] = useLocation();
  const createdLinksRef = useRef<HTMLLinkElement[]>([]);

  useEffect(() => {
    createdLinksRef.current.forEach(link => {
      if (link.parentNode) {
        link.parentNode.removeChild(link);
      }
    });
    createdLinksRef.current = [];

    const basePath = stripLanguagePrefix(location);
    const languages: Language[] = ["fr", "pt", "lb"];
    const baseUrl = window.location.origin;
    
    languages.forEach(lang => {
      const link = document.createElement("link");
      link.rel = "alternate";
      link.hreflang = languageToHreflang[lang];
      link.href = `${baseUrl}${buildLocalizedPath(basePath, lang)}`;
      document.head.appendChild(link);
      createdLinksRef.current.push(link);
    });

    const xDefaultLink = document.createElement("link");
    xDefaultLink.rel = "alternate";
    xDefaultLink.hreflang = "x-default";
    xDefaultLink.href = `${baseUrl}${basePath}`;
    document.head.appendChild(xDefaultLink);
    createdLinksRef.current.push(xDefaultLink);

    const canonicalLink = document.createElement("link");
    canonicalLink.rel = "canonical";
    canonicalLink.href = `${baseUrl}${buildLocalizedPath(basePath, language)}`;
    document.head.appendChild(canonicalLink);
    createdLinksRef.current.push(canonicalLink);

    return () => {
      createdLinksRef.current.forEach(link => {
        if (link.parentNode) {
          link.parentNode.removeChild(link);
        }
      });
      createdLinksRef.current = [];
    };
  }, [language, location]);

  return null;
}
