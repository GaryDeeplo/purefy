import { Link } from "wouter";
import { Mail, MapPin, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Footer() {
  return (
    <footer className="bg-muted/50 border-t border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center">
                <svg viewBox="0 0 24 24" className="w-6 h-6 text-primary-foreground" fill="currentColor">
                  <path d="M12 2L4 7v10c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V7l-8-5zm0 18c-3.31 0-6-2.69-6-6s2.69-6 6-6 6 2.69 6 6-2.69 6-6 6z"/>
                  <circle cx="12" cy="14" r="3"/>
                </svg>
              </div>
              <span className="text-xl font-bold">Purefy</span>
            </div>
            <p className="text-sm text-muted-foreground mb-4">
              Experts en traitement de l'eau au Luxembourg. Solutions adaptées pour particuliers, 
              entreprises et industries.
            </p>
          </div>

          <div>
            <h3 className="font-semibold mb-4" data-testid="text-footer-services-title">Services</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/secteurs/particuliers">
                  <span className="text-muted-foreground hover-elevate px-2 py-1 rounded-md cursor-pointer inline-block" data-testid="link-footer-particuliers">
                    Particuliers
                  </span>
                </Link>
              </li>
              <li>
                <Link href="/secteurs/entreprises">
                  <span className="text-muted-foreground hover-elevate px-2 py-1 rounded-md cursor-pointer inline-block" data-testid="link-footer-entreprises">
                    Entreprises
                  </span>
                </Link>
              </li>
              <li>
                <Link href="/secteurs/industries">
                  <span className="text-muted-foreground hover-elevate px-2 py-1 rounded-md cursor-pointer inline-block" data-testid="link-footer-industries">
                    Industries
                  </span>
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4" data-testid="text-footer-resources-title">Ressources</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/blog">
                  <span className="text-muted-foreground hover-elevate px-2 py-1 rounded-md cursor-pointer inline-block" data-testid="link-footer-blog">
                    Blog
                  </span>
                </Link>
              </li>
              <li>
                <Link href="/entreprise">
                  <span className="text-muted-foreground hover-elevate px-2 py-1 rounded-md cursor-pointer inline-block" data-testid="link-footer-about">
                    L'entreprise
                  </span>
                </Link>
              </li>
              <li>
                <Link href="/contact">
                  <span className="text-muted-foreground hover-elevate px-2 py-1 rounded-md cursor-pointer inline-block" data-testid="link-footer-contact">
                    Contact
                  </span>
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4" data-testid="text-footer-contact-title">Contact</h3>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li className="flex items-start gap-2">
                <Phone className="w-4 h-4 mt-0.5 flex-shrink-0" />
                <span data-testid="text-footer-phone">+352 43 91 50 45</span>
              </li>
              <li className="flex items-start gap-2">
                <Mail className="w-4 h-4 mt-0.5 flex-shrink-0" />
                <span data-testid="text-footer-email">contact@purefy.lu</span>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0" />
                <span data-testid="text-footer-address">Luxembourg</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-border pt-8 mb-8">
          <div className="bg-accent/30 rounded-lg p-6">
            <h3 className="font-semibold mb-3" data-testid="text-footer-career-title">
              Rejoindre l'équipe de Purefy ?
            </h3>
            <p className="text-sm text-muted-foreground mb-4">
              Déposez votre CV par email, et un texte bref expliquant votre candidature spontanée.
              Exemple de profils recherchés: techniques, commerciaux, ...
            </p>
            <Button 
              variant="outline" 
              asChild
              data-testid="button-footer-career"
            >
              <a href="mailto:rh@purefy.lu?subject=Je souhaite déposer ma candidature">
                Envoyer mon CV par email
              </a>
            </Button>
          </div>
        </div>

        <div className="border-t border-border pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-muted-foreground">
          <p data-testid="text-footer-copyright">
            © {new Date().getFullYear()} Purefy Luxembourg. Tous droits réservés.
          </p>
          <div className="flex gap-6">
            <Link href="/mentions-legales">
              <span className="hover-elevate px-2 py-1 rounded-md cursor-pointer" data-testid="link-footer-legal">
                Mentions légales
              </span>
            </Link>
            <Link href="/politique-confidentialite">
              <span className="hover-elevate px-2 py-1 rounded-md cursor-pointer" data-testid="link-footer-privacy">
                Politique de confidentialité
              </span>
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
