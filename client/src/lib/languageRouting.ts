import type { Language } from "./i18n";

export const LANGUAGE_PREFIXES: Record<Language, string> = {
  fr: "",
  pt: "/pt",
  lb: "/lu",
};

export const PREFIX_TO_LANGUAGE: Record<string, Language> = {
  "": "fr",
  "pt": "pt",
  "lu": "lb",
};

export function detectLanguageFromPath(pathname: string): Language {
  const segments = pathname.split("/").filter(Boolean);
  const firstSegment = segments[0] || "";
  
  if (firstSegment === "pt") return "pt";
  if (firstSegment === "lu") return "lb";
  return "fr";
}

export function stripLanguagePrefix(pathname: string): string {
  const segments = pathname.split("/").filter(Boolean);
  const firstSegment = segments[0] || "";
  
  if (firstSegment === "pt" || firstSegment === "lu") {
    const remaining = segments.slice(1).join("/");
    return remaining ? `/${remaining}` : "/";
  }
  
  return pathname || "/";
}

export function buildLocalizedPath(path: string, language: Language): string {
  const cleanPath = stripLanguagePrefix(path);
  const prefix = LANGUAGE_PREFIXES[language];
  
  if (cleanPath === "/") {
    return prefix || "/";
  }
  
  return `${prefix}${cleanPath}`;
}

export function getCurrentLogicalPath(): string {
  if (typeof window === "undefined") return "/";
  return stripLanguagePrefix(window.location.pathname);
}
