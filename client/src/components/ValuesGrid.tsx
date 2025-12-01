import { Package, Banknote, Shield, DollarSign, Leaf, Heart } from "lucide-react";
import { Card } from "@/components/ui/card";
import Reveal from "@/components/Reveal";
import { fadeInUp } from "@/lib/animations";
import { useTranslation, type Language } from "@/lib/i18n";

const valuesData: Record<Language, Array<{
  id: string;
  icon: typeof Package | typeof Banknote | typeof Shield | typeof DollarSign | typeof Leaf | typeof Heart;
  title: string;
  description: string;
}>> = {
  fr: [
    {
      id: "durabilite",
      icon: Package,
      title: "Durabilité long-terme",
      description: "Un adoucisseur d'eau Purefy protège vos canalisations, votre linge, votre foyer au grand complet. En plus de sa durée de vie jusqu'à 30 ans, il est garanti à vie tant qu'un de nos experts s'en occupe.",
    },
    {
      id: "transparence",
      icon: Banknote,
      title: "Transparence des prix",
      description: "L'eau adoucie en calcaire n'a que des bénéfices. Vous économisez sur votre facture d'énergie, vos produits nettoyants, vos électroménagers, ... soit une économie estimée de 650€ par an !",
    },
    {
      id: "garantie",
      icon: Shield,
      title: "Garantie à vie",
      description: "Avec Purefy, vous savez ce que vous payez sur toute la durée. Pas de surprise sur la facture, que des économies au long-terme.",
    },
    {
      id: "accessibilite",
      icon: DollarSign,
      title: "Accessibilité",
      description: "Tant dans les prix que dans les pièces, nos produits sont abordables et faciles à entretenir. Nous vous proposons divers modèles d'adoucisseurs, adaptés à vos besoins et à votre budget.",
    },
    {
      id: "ecologie",
      icon: Leaf,
      title: "Écologie",
      description: "Tous nos adoucisseurs éliminent le chlore, les pesticides, les herbicides, les résidus de médicaments, les sédiments, les métaux lourds et ... le calcaire. De plus, l'eau adoucie réduira votre consommation de produits nettoyants.",
    },
    {
      id: "sante",
      icon: Heart,
      title: "Santé",
      description: "Une douche avec de l'eau calcaire peut abimer votre peau et vos cheveux. Votre peau picote, votre cuir chevelu devient rêche, ... Bénéficiez d'une eau limpide pour toute la famille.",
    },
  ],
  pt: [
    {
      id: "durabilite",
      icon: Package,
      title: "Durabilidade a longo prazo",
      description: "Um amaciador de água Purefy protege as suas tubagens, a sua roupa, toda a sua casa. Além de uma vida útil de até 30 anos, tem garantia vitalícia desde que um dos nossos especialistas cuide dele.",
    },
    {
      id: "transparence",
      icon: Banknote,
      title: "Transparência de preços",
      description: "A água amaciada só traz benefícios. Poupa na fatura de energia, nos produtos de limpeza, nos eletrodomésticos, ... uma poupança estimada de 650€ por ano!",
    },
    {
      id: "garantie",
      icon: Shield,
      title: "Garantia vitalícia",
      description: "Com a Purefy, sabe o que paga durante toda a duração. Sem surpresas na fatura, só poupanças a longo prazo.",
    },
    {
      id: "accessibilite",
      icon: DollarSign,
      title: "Acessibilidade",
      description: "Tanto nos preços como nas peças, os nossos produtos são acessíveis e fáceis de manter. Oferecemos vários modelos de amaciadores, adaptados às suas necessidades e orçamento.",
    },
    {
      id: "ecologie",
      icon: Leaf,
      title: "Ecologia",
      description: "Todos os nossos amaciadores eliminam o cloro, pesticidas, herbicidas, resíduos de medicamentos, sedimentos, metais pesados e... o calcário. Além disso, a água amaciada reduz o consumo de produtos de limpeza.",
    },
    {
      id: "sante",
      icon: Heart,
      title: "Saúde",
      description: "Um duche com água calcária pode danificar a sua pele e cabelo. A sua pele fica irritada, o couro cabeludo fica áspero, ... Beneficie de água límpida para toda a família.",
    },
  ],
  lb: [
    {
      id: "durabilite",
      icon: Package,
      title: "Laangfristeg Haltbarkeet",
      description: "E Purefy Waasserenthäerter schützt Är Leitungen, Är Wäsch, Äert ganzt Doheem. Zousätzlech zu enger Liewensdauer vu bis zu 30 Joer, ass en lieewenslank garantéiert soulaang een vun eisen Experten sech duerëm këmmert.",
    },
    {
      id: "transparence",
      icon: Banknote,
      title: "Präistransparenz",
      description: "Enthäert Waasser huet nëmme Virdeeler. Dir spart op der Energierechnung, de Botzprodukter, den Elektrohaushaltsapparater, ... eng geschat Spueren vu 650€ pro Joer!",
    },
    {
      id: "garantie",
      icon: Shield,
      title: "Lieewenslang Garantie",
      description: "Mat Purefy wësst Dir wat Dir iwwer déi ganz Dauer bezuelt. Keng Iwwerraschunge op der Rechnung, nëmme laangfristeg Spueren.",
    },
    {
      id: "accessibilite",
      icon: DollarSign,
      title: "Zougänglechkeet",
      description: "Souwuel bei de Präisser wéi bei den Deeler, eis Produkter si bezuelbar a liicht z'ënnerhalen. Mir proposéieren verschidden Enthäertermodeller, ugepasst un Är Besoinen an Äre Budget.",
    },
    {
      id: "ecologie",
      icon: Leaf,
      title: "Ekologie",
      description: "All eis Enthäerter eliminéieren de Chlor, Pestiziden, Herbiziden, Medikamentreschter, Sedimenter, Schwermetaller an ... de Kalk. Zousätzlech reduzéiert d'enthäert Waasser de Verbrauch vu Botzprodukter.",
    },
    {
      id: "sante",
      icon: Heart,
      title: "Gesondheet",
      description: "Eng Dusch mat Kalkwaasser kann Är Haut an Är Hoer beschiedegen. Är Haut stécht, d'Kopfhaut gëtt réch, ... Profitéiert vu klorem Waasser fir déi ganz Famill.",
    },
  ],
};

const sectionContent: Record<Language, { eyebrow: string; title: string; subtitle: string }> = {
  fr: {
    eyebrow: "Nos valeurs",
    title: "Une expertise du traitement de l'eau, à votre service",
    subtitle: "Nous nous engageons à rendre l'adoucissement de l'eau accessible à tous, tout en respectant une charte de qualité rigoureuse.",
  },
  pt: {
    eyebrow: "Os nossos valores",
    title: "Especialização em tratamento de água, ao seu serviço",
    subtitle: "Comprometemo-nos a tornar o amaciamento de água acessível a todos, respeitando uma rigorosa carta de qualidade.",
  },
  lb: {
    eyebrow: "Eis Wäerter",
    title: "Expertise am Waassertraitement, zu Ärem Service",
    subtitle: "Mir engagéieren eis fir Waasserenthäertung fir jiddereen zougänglech ze maachen, andeems mir eng rigoréis Qualitéitscharta respektéieren.",
  },
};

export default function ValuesGrid() {
  const { language } = useTranslation();
  const values = valuesData[language];
  const content = sectionContent[language];
  
  return (
    <Reveal>
      <section className="py-20 md:py-32 px-4 sm:px-6 lg:px-8 bg-muted/30">
        <div className="max-w-7xl mx-auto">
          <Reveal>
            <div className="text-center mb-16">
              <p className="text-sm font-semibold uppercase tracking-wide text-primary mb-4" data-testid="text-values-eyebrow">
                {content.eyebrow}
              </p>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4" data-testid="text-values-title">
                {content.title}
              </h2>
              <p className="text-lg text-muted-foreground max-w-3xl mx-auto" data-testid="text-values-subtitle">
                {content.subtitle}
              </p>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12">
            {values.map((value, index) => {
            const Icon = value.icon;
            return (
              <Reveal key={value.id} delay={index * 0.1} variants={fadeInUp} className="h-full">
                <Card 
                  className="p-8 h-full hover-elevate transition-all duration-300"
                  data-testid={`card-value-${value.id}`}
                >
                <div className="mb-6">
                  <div className="w-14 h-14 rounded-lg bg-primary/10 flex items-center justify-center">
                    <Icon className="w-7 h-7 text-primary" />
                  </div>
                </div>
                <h3 className="text-xl md:text-2xl font-semibold mb-4" data-testid={`text-value-${value.id}-title`}>
                  {value.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed" data-testid={`text-value-${value.id}-description`}>
                  {value.description}
                </p>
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
