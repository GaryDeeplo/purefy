import { Card } from "@/components/ui/card";
import { ArrowRight, Home, Building2, Factory } from "lucide-react";
import { Link } from "wouter";
import Reveal from "@/components/Reveal";
import { staggerContainer, fadeInUp } from "@/lib/animations";

const expertiseItems = [
  {
    id: "particuliers",
    icon: Home,
    title: "Vous êtes un particulier",
    subtitle: "Une eau propre à l'infini.",
    description: "Qui n'a jamais remarqué des traces de calcaire sur ses robinets, appareils ménagers ou tuyaux ? L'eau dure peut causer divers problèmes dans votre maison et peut également rendre vos cheveux et votre peau rêches et ternes.",
    cta: "Protégez vos appareils ménagers, systèmes de chauffage, vos tuyauteries, votre peau, ... votre domicile au grand complet !",
    href: "/secteurs/particuliers",
    waveColor: "from-primary/10 to-primary/5",
  },
  {
    id: "entreprises",
    icon: Building2,
    title: "Vous êtes une entreprise",
    subtitle: "Augmentez votre rentabilité.",
    description: "Gérant d'entreprise ? Restaurateur ? Responsable de car-wash ? Améliorez la rentabilité de votre entreprise en réduisant les coûts de réparation et de maintenance tout en améliorant la qualité de vos produits ou services.",
    cta: "Que l'eau serve à la consommation ou au nettoyage, elle sera pure et sans calcaire.",
    href: "/secteurs/entreprises",
    waveColor: "from-accent/20 to-accent/10",
  },
  {
    id: "industries",
    icon: Factory,
    title: "Vous êtes une industrie",
    subtitle: "Combattez la baisse de production.",
    description: "Réduisez les minéraux indésirables qui peuvent entraîner une usure prématurée des équipements. Contribuez à l'amélioration des performances de votre secteur (hôtellerie, agroalimentaire, intercommunales, ...).",
    cta: "Simplifiez votre gestion en choisissant un seul intermédiaire et sous-traitant pour vos systèmes d'eau.",
    href: "/secteurs/industries",
    waveColor: "from-primary/15 to-primary/8",
  },
];

export default function ExpertiseCards() {
  return (
    <Reveal>
      <section className="py-20 md:py-32 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <Reveal>
            <div className="text-center mb-16">
              <p className="text-sm font-semibold uppercase tracking-wide text-primary mb-4" data-testid="text-expertise-eyebrow">
                Nos domaines d'expertise
              </p>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4" data-testid="text-expertise-title">
                Une approche humaine et en fonction de vos besoins
              </h2>
              <p className="text-lg text-muted-foreground max-w-3xl mx-auto" data-testid="text-expertise-subtitle">
                Chez Purefy, vous bénéficiez non seulement d'un adoucisseur d'eau fiable et de qualité, 
                mais également d'une <strong>garantie à vie !</strong>
              </p>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {expertiseItems.map((item, index) => {
            const Icon = item.icon;
            return (
              <Reveal key={item.id} delay={index * 0.1} variants={fadeInUp}>
                <Card
                  className="relative overflow-hidden min-h-[400px] p-8 hover-elevate transition-all duration-300 group"
                  data-testid={`card-expertise-${item.id}`}
                >
                <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${item.waveColor} rounded-bl-full opacity-50`} />
                
                <div className="relative z-10 h-full flex flex-col">
                  <div className="mb-6">
                    <Icon className="w-12 h-12 text-primary mb-4" />
                  </div>
                  
                  <h3 className="text-xl md:text-2xl font-semibold mb-2" data-testid={`text-${item.id}-title`}>
                    {item.title}
                  </h3>
                  <p className="text-lg font-medium text-primary mb-4" data-testid={`text-${item.id}-subtitle`}>
                    {item.subtitle}
                  </p>
                  <p className="text-muted-foreground mb-4 leading-relaxed flex-grow" data-testid={`text-${item.id}-description`}>
                    {item.description}
                  </p>
                  <p className="text-sm font-medium mb-6" data-testid={`text-${item.id}-cta`}>
                    {item.cta}
                  </p>
                  
                  <Link href={item.href}>
                    <button 
                      className="flex items-center gap-2 text-primary font-semibold hover-elevate rounded-md px-2 py-1 w-fit"
                      data-testid={`button-${item.id}-learn-more`}
                    >
                      En savoir plus
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </button>
                  </Link>
                </div>
                </Card>
              </Reveal>
            );
          })}
          </div>
        </div>
      </section>
    </Reveal>
  );
}
