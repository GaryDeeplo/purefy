import { Link } from "wouter";
import { Mail, MapPin, Phone } from "lucide-react";
import { useTranslation } from "@/lib/i18n";
import purefyLogo from "@assets/6278048c6e0ea63e9b326433_Logo Purefy BG_1762775701202.webp";

export default function Footer() {
  const { t, localePath } = useTranslation();
  
  return (
    <footer className="bg-muted/50 border-t border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          <div>
            <div className="mb-4">
              <img 
                src={purefyLogo} 
                alt="Purefy Water Systems" 
                className="h-10 w-auto"
              />
            </div>
            <p className="text-sm text-muted-foreground mb-4">
              {t("footer.description")}
            </p>
          </div>

          <div>
            <h3 className="font-semibold mb-4" data-testid="text-footer-services-title">{t("footer.services")}</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href={localePath("/secteurs/particuliers")}>
                  <span className="text-muted-foreground hover-elevate px-2 py-1 rounded-md cursor-pointer inline-block" data-testid="link-footer-particuliers">
                    {t("nav.residential")}
                  </span>
                </Link>
              </li>
              <li>
                <Link href={localePath("/secteurs/entreprises")}>
                  <span className="text-muted-foreground hover-elevate px-2 py-1 rounded-md cursor-pointer inline-block" data-testid="link-footer-entreprises">
                    {t("nav.business")}
                  </span>
                </Link>
              </li>
              <li>
                <Link href={localePath("/secteurs/industries")}>
                  <span className="text-muted-foreground hover-elevate px-2 py-1 rounded-md cursor-pointer inline-block" data-testid="link-footer-industries">
                    {t("nav.industrial")}
                  </span>
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4" data-testid="text-footer-resources-title">{t("footer.resources")}</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href={localePath("/blog")}>
                  <span className="text-muted-foreground hover-elevate px-2 py-1 rounded-md cursor-pointer inline-block" data-testid="link-footer-blog">
                    {t("nav.blog")}
                  </span>
                </Link>
              </li>
              <li>
                <Link href={localePath("/entreprise")}>
                  <span className="text-muted-foreground hover-elevate px-2 py-1 rounded-md cursor-pointer inline-block" data-testid="link-footer-about">
                    {t("nav.company")}
                  </span>
                </Link>
              </li>
              <li>
                <Link href={localePath("/contact")}>
                  <span className="text-muted-foreground hover-elevate px-2 py-1 rounded-md cursor-pointer inline-block" data-testid="link-footer-contact">
                    {t("nav.contact")}
                  </span>
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4" data-testid="text-footer-contact-title">{t("footer.contact")}</h3>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li className="flex items-start gap-2">
                <Phone className="w-4 h-4 mt-0.5 flex-shrink-0" />
                <a 
                  href="tel:+352439150 45" 
                  className="hover:text-primary transition-colors"
                  data-testid="link-footer-phone"
                >
                  +352 43 91 50 45
                </a>
              </li>
              <li className="flex items-start gap-2">
                <Mail className="w-4 h-4 mt-0.5 flex-shrink-0" />
                <a 
                  href="mailto:contact@purefy.lu" 
                  className="hover:text-primary transition-colors"
                  data-testid="link-footer-email"
                >
                  contact@purefy.lu
                </a>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0" />
                <div data-testid="text-footer-address">
                  <div className="font-medium">Purefy Luxembourg</div>
                  <div>16 Duarrefstrooss</div>
                  <div>9990 Wäisswampech</div>
                </div>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-border pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-muted-foreground">
          <p data-testid="text-footer-copyright">
            © {new Date().getFullYear()} Purefy Luxembourg. {t("footer.copyright")}
          </p>
          <div className="flex gap-6">
            <Link href={localePath("/mentions-legales")}>
              <span className="hover-elevate px-2 py-1 rounded-md cursor-pointer" data-testid="link-footer-legal">
                {t("footer.legal")}
              </span>
            </Link>
            <Link href={localePath("/politique-confidentialite")}>
              <span className="hover-elevate px-2 py-1 rounded-md cursor-pointer" data-testid="link-footer-privacy">
                {t("footer.privacy")}
              </span>
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
