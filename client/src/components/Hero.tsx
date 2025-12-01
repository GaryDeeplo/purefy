import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { Link } from "wouter";
import { useTranslation } from "@/lib/i18n";
import { buildLocalizedPath } from "@/lib/languageRouting";
import heroImage from "@assets/generated_images/Hero_water_softener_installation_f4277f1d.webp";

export default function Hero() {
  const { t, language } = useTranslation();
  
  const heroContent = {
    fr: {
      eyebrow: "Entreprise luxembourgeoise - Experts en traitement de l'eau",
      title: "Adoucisseurs d'eau Purefy Luxembourg",
      description: "Votre partenaire luxembourgeois pour des solutions d'eau adaptées aux besoins de particuliers, entreprises et industries. Dites non au calcaire et optez pour Purefy. Notre équipe professionnelle étudie et propose des solutions sur mesure pour assurer une qualité de l'eau optimale.",
      chooser: "Quel adoucisseur choisir ?",
    },
    pt: {
      eyebrow: "Empresa luxemburguesa - Especialistas em tratamento de água",
      title: "Amaciadores de água Purefy Luxemburgo",
      description: "O seu parceiro luxemburguês para soluções de água adaptadas às necessidades de residências, empresas e indústrias. Diga não ao calcário e escolha a Purefy. A nossa equipa profissional estuda e propõe soluções à medida para garantir uma qualidade de água ótima.",
      chooser: "Qual amaciador escolher?",
    },
    lb: {
      eyebrow: "Lëtzebuerger Firma - Experten am Waassertraitement",
      title: "Waasserenthäerter Purefy Lëtzebuerg",
      description: "Äre Lëtzebuerger Partner fir Waasserléisungen ugepasst un d'Besoinen vu Privatleit, Betriber an Industrien. Sot Nee zum Kalk a wielt Purefy. Eis professionell Equipe etudéiert a proposéiert maßgeschneidert Léisunge fir eng optimal Waasserqualitéit ze garantéieren.",
      chooser: "Wéi een Enthäerter wielen?",
    },
  };

  const content = heroContent[language];

  return (
    <div className="relative min-h-[500px] sm:min-h-[550px] md:min-h-[650px] lg:min-h-[750px] flex items-center overflow-hidden">
      <div 
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${heroImage})` }}
      />
      <div className="absolute inset-0 bg-gradient-to-r from-background/95 via-background/80 to-transparent" />
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32">
        <div className="max-w-2xl">
          <p className="text-primary text-sm font-semibold uppercase tracking-wide mb-4" data-testid="text-hero-eyebrow">
            {content.eyebrow}
          </p>
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold leading-tight mb-6" data-testid="text-hero-title">
            {content.title}
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground leading-relaxed mb-8" data-testid="text-hero-description">
            {content.description}
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Button 
              size="lg" 
              asChild
              data-testid="button-hero-devis"
            >
              <Link href={buildLocalizedPath("/contact", language)}>
                {t("shared.freeQuote")}
                <ArrowRight className="ml-2 w-5 h-5" />
              </Link>
            </Button>
            <Button 
              size="lg" 
              variant="outline"
              className="backdrop-blur-sm bg-background/20"
              onClick={() => console.log('Quel adoucisseur choisir clicked')}
              data-testid="button-hero-chooser"
            >
              {content.chooser}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
