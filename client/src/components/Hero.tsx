import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import heroImage from "@assets/generated_images/Hero_water_softener_installation_f4277f1d.webp";

export default function Hero() {
  const scrollToQuote = () => {
    const element = document.getElementById("devis");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="relative min-h-[600px] md:min-h-[700px] lg:min-h-[800px] flex items-center overflow-hidden">
      <div 
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${heroImage})` }}
      />
      <div className="absolute inset-0 bg-gradient-to-r from-background/95 via-background/80 to-transparent" />
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32">
        <div className="max-w-2xl">
          <p className="text-primary text-sm font-semibold uppercase tracking-wide mb-4" data-testid="text-hero-eyebrow">
            Entreprise luxembourgeoise - Experts en traitement de l'eau
          </p>
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight mb-6" data-testid="text-hero-title">
            Adoucisseurs d'eau Purefy Luxembourg
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground leading-relaxed mb-8" data-testid="text-hero-description">
            Votre partenaire luxembourgeois pour des solutions d'eau adaptées aux besoins de particuliers, 
            entreprises et industries. Dites non au calcaire et optez pour Purefy. Notre équipe professionnelle 
            étudie et propose des solutions sur mesure pour assurer une qualité de l'eau optimale.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Button 
              size="lg" 
              onClick={scrollToQuote}
              data-testid="button-hero-devis"
            >
              Devis gratuit
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
            <Button 
              size="lg" 
              variant="outline"
              className="backdrop-blur-sm bg-background/20"
              onClick={() => console.log('Quel adoucisseur choisir clicked')}
              data-testid="button-hero-chooser"
            >
              Quel adoucisseur choisir ?
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
