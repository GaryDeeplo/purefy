import { Card } from "@/components/ui/card";
import { ArrowRight, Home, Building2, Factory } from "lucide-react";
import { Link } from "wouter";
import Reveal from "@/components/Reveal";
import { fadeInUp } from "@/lib/animations";
import { useTranslation, type Language } from "@/lib/i18n";
import { buildLocalizedPath } from "@/lib/languageRouting";

const expertiseItemsData: Record<Language, Array<{
  id: string;
  icon: typeof Home | typeof Building2 | typeof Factory;
  title: string;
  subtitle: string;
  description: string;
  cta: string;
  href: string;
  waveColor: string;
}>> = {
  fr: [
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
  ],
  pt: [
    {
      id: "particuliers",
      icon: Home,
      title: "É um particular",
      subtitle: "Água limpa infinitamente.",
      description: "Quem nunca reparou em manchas de calcário nas torneiras, eletrodomésticos ou tubagens? A água dura pode causar vários problemas na sua casa e também pode deixar o seu cabelo e pele ásperos e baços.",
      cta: "Proteja os seus eletrodomésticos, sistemas de aquecimento, as suas tubagens, a sua pele, ... toda a sua casa!",
      href: "/secteurs/particuliers",
      waveColor: "from-primary/10 to-primary/5",
    },
    {
      id: "entreprises",
      icon: Building2,
      title: "É uma empresa",
      subtitle: "Aumente a sua rentabilidade.",
      description: "Gestor de empresa? Restaurador? Responsável de lavagem de carros? Melhore a rentabilidade da sua empresa reduzindo os custos de reparação e manutenção, melhorando a qualidade dos seus produtos ou serviços.",
      cta: "Quer a água seja para consumo ou limpeza, será pura e sem calcário.",
      href: "/secteurs/entreprises",
      waveColor: "from-accent/20 to-accent/10",
    },
    {
      id: "industries",
      icon: Factory,
      title: "É uma indústria",
      subtitle: "Combata a queda de produção.",
      description: "Reduza os minerais indesejados que podem causar desgaste prematuro dos equipamentos. Contribua para a melhoria do desempenho do seu setor (hotelaria, agroalimentar, intercomunais, ...).",
      cta: "Simplifique a sua gestão escolhendo um único intermediário e subcontratante para os seus sistemas de água.",
      href: "/secteurs/industries",
      waveColor: "from-primary/15 to-primary/8",
    },
  ],
  lb: [
    {
      id: "particuliers",
      icon: Home,
      title: "Dir sidd Privatpersoun",
      subtitle: "Onendlech propert Waasser.",
      description: "Wien huet nach ni Kalkspueren op sengen Hähnen, Haushaltsapparater oder Leitunge gesinn? Haart Waasser kann verschidde Problemer an Ärem Doheem verursaachen an och Är Hoer a Haut réch a dahmlos maachen.",
      cta: "Schützt Är Haushaltsapparater, Heizungssystemer, Är Leitungen, Är Haut, ... Äert ganzt Doheem!",
      href: "/secteurs/particuliers",
      waveColor: "from-primary/10 to-primary/5",
    },
    {
      id: "entreprises",
      icon: Building2,
      title: "Dir sidd e Betrib",
      subtitle: "Erhéicht Är Rentabilitéit.",
      description: "Betribsmanager? Restaurateur? Car-wash Verantwortlechen? Verbessert d'Rentabilitéit vun Ärem Betrib andeems Dir d'Reparatur- a Ënnerhaltskäschte reduzéiert an d'Qualitéit vun Äre Produkter oder Servicer verbessert.",
      cta: "Ob d'Waasser fir de Verbrauch oder d'Botzen ass, et wäert reng an ouni Kalk sinn.",
      href: "/secteurs/entreprises",
      waveColor: "from-accent/20 to-accent/10",
    },
    {
      id: "industries",
      icon: Factory,
      title: "Dir sidd eng Industrie",
      subtitle: "Kämpft géint de Produktiounsréckgang.",
      description: "Reduzéiert onerwënscht Mineralien déi zu engem fréizäitege Verschleiss vun den Ausrüstunge féieren. Dréckt zum Leeschtungsverbesserung vun Ärem Secteur bäi (Hotellerie, Liewensmëttel, Interkommunal, ...).",
      cta: "Vereinfacht Är Gestioun andeems Dir en eenzegen Tëschenhändler a Subunternehmer fir Är Waassersystemer wielt.",
      href: "/secteurs/industries",
      waveColor: "from-primary/15 to-primary/8",
    },
  ],
};

const sectionContent: Record<Language, { eyebrow: string; title: string; subtitle: string; learnMore: string; guarantee: string }> = {
  fr: {
    eyebrow: "Nos domaines d'expertise",
    title: "Une approche humaine et en fonction de vos besoins",
    subtitle: "Chez Purefy, vous bénéficiez non seulement d'un adoucisseur d'eau fiable et de qualité, mais également d'une",
    learnMore: "En savoir plus",
    guarantee: "garantie à vie !",
  },
  pt: {
    eyebrow: "As nossas áreas de especialização",
    title: "Uma abordagem humana adaptada às suas necessidades",
    subtitle: "Na Purefy, beneficia não só de um amaciador de água fiável e de qualidade, mas também de uma",
    learnMore: "Saber mais",
    guarantee: "garantia vitalícia!",
  },
  lb: {
    eyebrow: "Eis Expertisebereicher",
    title: "Eng mënschlech Approche ugepasst un Är Besoinen",
    subtitle: "Bei Purefy profitéiert Dir net nëmme vun engem zouverlässegen an héichqualitativen Enthäerter, mee och vun enger",
    learnMore: "Méi gewuer ginn",
    guarantee: "lieewenslanger Garantie!",
  },
};

export default function ExpertiseCards() {
  const { language } = useTranslation();
  const expertiseItems = expertiseItemsData[language];
  const content = sectionContent[language];
  
  return (
    <Reveal>
      <section className="py-20 md:py-32 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <Reveal>
            <div className="text-center mb-16">
              <p className="text-sm font-semibold uppercase tracking-wide text-primary mb-4" data-testid="text-expertise-eyebrow">
                {content.eyebrow}
              </p>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4" data-testid="text-expertise-title">
                {content.title}
              </h2>
              <p className="text-lg text-muted-foreground max-w-3xl mx-auto" data-testid="text-expertise-subtitle">
                {content.subtitle} <strong>{content.guarantee}</strong>
              </p>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {expertiseItems.map((item, index) => {
            const Icon = item.icon;
            return (
              <Reveal key={item.id} delay={index * 0.1} variants={fadeInUp} className="h-full">
                <Card
                  className="relative overflow-hidden h-full min-h-[400px] p-8 hover-elevate transition-all duration-300 group"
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
                  
                  <Link href={buildLocalizedPath(item.href, language)}>
                    <button 
                      className="flex items-center gap-2 text-primary font-semibold hover-elevate rounded-md px-2 py-1 w-fit"
                      data-testid={`button-${item.id}-learn-more`}
                    >
                      {content.learnMore}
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
