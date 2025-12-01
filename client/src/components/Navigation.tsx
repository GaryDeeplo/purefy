import { useState } from "react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Menu, X, ChevronDown, Globe } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useTranslation, type Language } from "@/lib/i18n";
import purefyLogo from "@assets/6278048c6e0ea63e9b326433_Logo Purefy BG_1762775701202.webp";

const languages: { code: Language; label: string; flag: string }[] = [
  { code: "fr", label: "Français", flag: "FR" },
  { code: "pt", label: "Português", flag: "PT" },
  { code: "lb", label: "Lëtzebuergesch", flag: "LB" },
];

export default function Navigation() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { t, language, setLanguage, localePath } = useTranslation();

  return (
    <nav className="sticky top-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link href={localePath("/")} data-testid="link-home">
            <div className="hover-elevate rounded-md px-2 py-1 cursor-pointer">
              <img 
                src={purefyLogo} 
                alt="Purefy Water Systems" 
                className="h-10 w-auto"
              />
            </div>
          </Link>

          <div className="hidden md:flex items-center gap-6">
            <Link href={localePath("/")} data-testid="link-nav-accueil">
              <span className="text-sm font-medium hover-elevate px-3 py-2 rounded-md cursor-pointer">{t("nav.home")}</span>
            </Link>
            
            <Link href={localePath("/entreprise")} data-testid="link-nav-entreprise">
              <span className="text-sm font-medium hover-elevate px-3 py-2 rounded-md cursor-pointer">{t("nav.company")}</span>
            </Link>

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button className="flex items-center gap-1 text-sm font-medium hover-elevate px-3 py-2 rounded-md" data-testid="button-secteurs-dropdown">
                  {t("nav.sectors")}
                  <ChevronDown className="w-4 h-4" />
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent>
                <DropdownMenuItem asChild>
                  <Link href={localePath("/secteurs/particuliers")} data-testid="link-secteur-particuliers">
                    {t("nav.residential")}
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link href={localePath("/secteurs/entreprises")} data-testid="link-secteur-entreprises">
                    {t("nav.business")}
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link href={localePath("/secteurs/industries")} data-testid="link-secteur-industries">
                    {t("nav.industrial")}
                  </Link>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            <Link href={localePath("/blog")} data-testid="link-nav-blog">
              <span className="text-sm font-medium hover-elevate px-3 py-2 rounded-md cursor-pointer">{t("nav.blog")}</span>
            </Link>

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button className="flex items-center gap-1 text-sm font-medium hover-elevate px-3 py-2 rounded-md" data-testid="button-language-dropdown">
                  <Globe className="w-4 h-4" />
                  {language.toUpperCase()}
                  <ChevronDown className="w-4 h-4" />
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent>
                {languages.map((lang) => (
                  <DropdownMenuItem 
                    key={lang.code}
                    onClick={() => setLanguage(lang.code)}
                    className={language === lang.code ? "bg-accent" : ""}
                    data-testid={`button-lang-${lang.code}`}
                  >
                    <span className="font-medium mr-2">{lang.flag}</span>
                    {lang.label}
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>

            <Button asChild data-testid="button-devis-gratuit">
              <Link href={localePath("/contact")}>{t("shared.freeQuote")}</Link>
            </Button>
          </div>

          <button
            className="md:hidden"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            data-testid="button-mobile-menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="md:hidden border-t border-border bg-background" data-testid="mobile-menu">
          <div className="px-4 py-4 space-y-3">
            <Link href={localePath("/")} data-testid="link-mobile-accueil">
              <div className="block px-3 py-2 rounded-md text-base font-medium hover-elevate" onClick={() => setMobileMenuOpen(false)}>{t("nav.home")}</div>
            </Link>
            <Link href={localePath("/entreprise")} data-testid="link-mobile-entreprise">
              <div className="block px-3 py-2 rounded-md text-base font-medium hover-elevate" onClick={() => setMobileMenuOpen(false)}>{t("nav.company")}</div>
            </Link>
            <Link href={localePath("/secteurs/particuliers")} data-testid="link-mobile-particuliers">
              <div className="block px-3 py-2 rounded-md text-base font-medium hover-elevate" onClick={() => setMobileMenuOpen(false)}>{t("nav.residential")}</div>
            </Link>
            <Link href={localePath("/secteurs/entreprises")} data-testid="link-mobile-entreprises">
              <div className="block px-3 py-2 rounded-md text-base font-medium hover-elevate" onClick={() => setMobileMenuOpen(false)}>{t("nav.business")}</div>
            </Link>
            <Link href={localePath("/secteurs/industries")} data-testid="link-mobile-industries">
              <div className="block px-3 py-2 rounded-md text-base font-medium hover-elevate" onClick={() => setMobileMenuOpen(false)}>{t("nav.industrial")}</div>
            </Link>
            <Link href={localePath("/blog")} data-testid="link-mobile-blog">
              <div className="block px-3 py-2 rounded-md text-base font-medium hover-elevate" onClick={() => setMobileMenuOpen(false)}>{t("nav.blog")}</div>
            </Link>
            
            <div className="flex gap-2 px-3 py-2">
              {languages.map((lang) => (
                <button
                  key={lang.code}
                  onClick={() => {
                    setLanguage(lang.code);
                    setMobileMenuOpen(false);
                  }}
                  className={`flex items-center gap-1 px-3 py-1 rounded-md text-sm font-medium ${
                    language === lang.code ? "bg-primary text-primary-foreground" : "bg-muted hover-elevate"
                  }`}
                  data-testid={`button-mobile-lang-${lang.code}`}
                >
                  {lang.flag}
                </button>
              ))}
            </div>
            
            <Button className="w-full" asChild data-testid="button-mobile-devis" onClick={() => setMobileMenuOpen(false)}>
              <Link href={localePath("/contact")}>{t("shared.freeQuote")}</Link>
            </Button>
          </div>
        </div>
      )}
    </nav>
  );
}
