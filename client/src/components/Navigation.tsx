import { useState } from "react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Menu, X, ChevronDown } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export default function Navigation() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link href="/" data-testid="link-home">
            <div className="flex items-center gap-2 hover-elevate rounded-md px-2 py-1 cursor-pointer">
              <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center">
                <svg viewBox="0 0 24 24" className="w-6 h-6 text-primary-foreground" fill="currentColor">
                  <path d="M12 2L4 7v10c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V7l-8-5zm0 18c-3.31 0-6-2.69-6-6s2.69-6 6-6 6 2.69 6 6-2.69 6-6 6z"/>
                  <circle cx="12" cy="14" r="3"/>
                </svg>
              </div>
              <span className="text-xl font-bold">Purefy</span>
            </div>
          </Link>

          <div className="hidden md:flex items-center gap-6">
            <Link href="/" data-testid="link-nav-accueil">
              <span className="text-sm font-medium hover-elevate px-3 py-2 rounded-md cursor-pointer">Accueil</span>
            </Link>
            
            <Link href="/entreprise" data-testid="link-nav-entreprise">
              <span className="text-sm font-medium hover-elevate px-3 py-2 rounded-md cursor-pointer">L'entreprise</span>
            </Link>

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button className="flex items-center gap-1 text-sm font-medium hover-elevate px-3 py-2 rounded-md" data-testid="button-secteurs-dropdown">
                  Secteurs
                  <ChevronDown className="w-4 h-4" />
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent>
                <DropdownMenuItem asChild>
                  <Link href="/secteurs/particuliers" data-testid="link-secteur-particuliers">
                    Particuliers
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link href="/secteurs/entreprises" data-testid="link-secteur-entreprises">
                    Entreprises
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link href="/secteurs/industries" data-testid="link-secteur-industries">
                    Industries
                  </Link>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            <Link href="/blog" data-testid="link-nav-blog">
              <span className="text-sm font-medium hover-elevate px-3 py-2 rounded-md cursor-pointer">Blog</span>
            </Link>

            <Button asChild data-testid="button-devis-gratuit">
              <Link href="#devis">Devis gratuit</Link>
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
            <Link href="/" data-testid="link-mobile-accueil">
              <div className="block px-3 py-2 rounded-md text-base font-medium hover-elevate">Accueil</div>
            </Link>
            <Link href="/entreprise" data-testid="link-mobile-entreprise">
              <div className="block px-3 py-2 rounded-md text-base font-medium hover-elevate">L'entreprise</div>
            </Link>
            <Link href="/secteurs/particuliers" data-testid="link-mobile-particuliers">
              <div className="block px-3 py-2 rounded-md text-base font-medium hover-elevate">Particuliers</div>
            </Link>
            <Link href="/secteurs/entreprises" data-testid="link-mobile-entreprises">
              <div className="block px-3 py-2 rounded-md text-base font-medium hover-elevate">Entreprises</div>
            </Link>
            <Link href="/secteurs/industries" data-testid="link-mobile-industries">
              <div className="block px-3 py-2 rounded-md text-base font-medium hover-elevate">Industries</div>
            </Link>
            <Link href="/blog" data-testid="link-mobile-blog">
              <div className="block px-3 py-2 rounded-md text-base font-medium hover-elevate">Blog</div>
            </Link>
            <Button className="w-full" asChild data-testid="button-mobile-devis">
              <Link href="#devis">Devis gratuit</Link>
            </Button>
          </div>
        </div>
      )}
    </nav>
  );
}
