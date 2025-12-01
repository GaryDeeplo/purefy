import { useEffect, useRef } from "react";
import { useLocation } from "wouter";
import { useTranslation, type Language } from "@/lib/i18n";
import { buildLocalizedPath, stripLanguagePrefix } from "@/lib/languageRouting";
import { getPageSEO, getSiteInfo } from "@/lib/seo";

const languageToHreflang: Record<Language, string> = {
  fr: "fr-LU",
  pt: "pt-PT",
  lb: "lb-LU"
};

const languageToHtmlLang: Record<Language, string> = {
  fr: "fr",
  pt: "pt",
  lb: "lb"
};

type CreatedElement = HTMLLinkElement | HTMLMetaElement;

export default function LanguageMeta() {
  const { language } = useTranslation();
  const [location] = useLocation();
  const createdElementsRef = useRef<CreatedElement[]>([]);
  const originalTitleRef = useRef<string>("");

  useEffect(() => {
    if (!originalTitleRef.current) {
      originalTitleRef.current = document.title;
    }

    createdElementsRef.current.forEach(el => {
      if (el.parentNode) {
        el.parentNode.removeChild(el);
      }
    });
    createdElementsRef.current = [];

    const existingMetas = document.querySelectorAll(
      'meta[name="description"], meta[name="keywords"], meta[property^="og:"], meta[name^="twitter:"]'
    );
    existingMetas.forEach(meta => meta.remove());

    document.documentElement.lang = languageToHtmlLang[language];

    const basePath = stripLanguagePrefix(location);
    const baseUrl = window.location.origin;
    const siteInfo = getSiteInfo(language);
    const pageSEO = getPageSEO(basePath, language);

    if (pageSEO) {
      document.title = pageSEO.title;

      const descMeta = document.createElement("meta");
      descMeta.name = "description";
      descMeta.content = pageSEO.description;
      document.head.appendChild(descMeta);
      createdElementsRef.current.push(descMeta);

      const keywordsMeta = document.createElement("meta");
      keywordsMeta.name = "keywords";
      keywordsMeta.content = pageSEO.keywords;
      document.head.appendChild(keywordsMeta);
      createdElementsRef.current.push(keywordsMeta);

      const ogTags = [
        { property: "og:title", content: pageSEO.title },
        { property: "og:description", content: pageSEO.description },
        { property: "og:url", content: `${baseUrl}${buildLocalizedPath(basePath, language)}` },
        { property: "og:type", content: basePath.startsWith("/blog/") ? "article" : "website" },
        { property: "og:locale", content: siteInfo.locale },
        { property: "og:site_name", content: siteInfo.siteName },
        { property: "og:image", content: `${baseUrl}/og-image.png` },
        { property: "og:image:width", content: "1200" },
        { property: "og:image:height", content: "630" },
      ];

      ogTags.forEach(({ property, content }) => {
        const meta = document.createElement("meta");
        meta.setAttribute("property", property);
        meta.content = content;
        document.head.appendChild(meta);
        createdElementsRef.current.push(meta);
      });

      const twitterTags = [
        { name: "twitter:card", content: "summary_large_image" },
        { name: "twitter:title", content: pageSEO.title },
        { name: "twitter:description", content: pageSEO.description },
        { name: "twitter:image", content: `${baseUrl}/og-image.png` },
      ];

      twitterTags.forEach(({ name, content }) => {
        const meta = document.createElement("meta");
        meta.name = name;
        meta.content = content;
        document.head.appendChild(meta);
        createdElementsRef.current.push(meta);
      });
    }

    const languages: Language[] = ["fr", "pt", "lb"];
    languages.forEach(lang => {
      const link = document.createElement("link");
      link.rel = "alternate";
      link.hreflang = languageToHreflang[lang];
      link.href = `${baseUrl}${buildLocalizedPath(basePath, lang)}`;
      document.head.appendChild(link);
      createdElementsRef.current.push(link);
    });

    const xDefaultLink = document.createElement("link");
    xDefaultLink.rel = "alternate";
    xDefaultLink.hreflang = "x-default";
    xDefaultLink.href = `${baseUrl}${basePath}`;
    document.head.appendChild(xDefaultLink);
    createdElementsRef.current.push(xDefaultLink);

    const canonicalLink = document.createElement("link");
    canonicalLink.rel = "canonical";
    canonicalLink.href = `${baseUrl}${buildLocalizedPath(basePath, language)}`;
    document.head.appendChild(canonicalLink);
    createdElementsRef.current.push(canonicalLink);

    return () => {
      createdElementsRef.current.forEach(el => {
        if (el.parentNode) {
          el.parentNode.removeChild(el);
        }
      });
      createdElementsRef.current = [];
    };
  }, [language, location]);

  return null;
}
