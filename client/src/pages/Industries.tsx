import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import PartnersLogos from "@/components/PartnersLogos";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Factory, Zap, Settings, BarChart, Clock, Shield } from "lucide-react";
import industrialImage from "@assets/generated_images/Industrial_water_treatment_eb6ae880.webp";
import medicalWaterImage from "@assets/pexels-shvets-production-8413097_1762787377030.webp";
import foodIndustryImage from "@assets/MjAyMzA3ZDkyODY1MjgxMGM2NDNlZDIxMGZlMDg3NGE4OTQwNTc_1762789511735.webp";
import Reveal from "@/components/Reveal";
import { fadeInUp } from "@/lib/animations";
import { useTranslation, type Language } from "@/lib/i18n";
import { buildLocalizedPath } from "@/lib/languageRouting";

import { Link } from "wouter";

const pageContent: Record<Language, {
  heroLabel: string;
  heroTitle: string;
  heroDescription: string;
  heroButton: string;
  partnerTitle: string;
  partnerSubtitle: string;
  sectorsTitle: string;
  sectorsDescription: string;
  performanceTitle: string;
  performanceDescription: string;
  maintenanceTitle: string;
  maintenanceDescription: string;
  trackingTitle: string;
  trackingDescription: string;
  interventionTitle: string;
  interventionDescription: string;
  partnershipTitle: string;
  partnershipDescription: string;
  medicalAlt: string;
  foodAlt: string;
  solutionsTitle: string;
  solutionsDescription: string;
  solutionsButton: string;
  partnersTitle: string;
  partnersSubtitle: string;
}> = {
  fr: {
    heroLabel: "Industries",
    heroTitle: "Combattez la baisse de production",
    heroDescription: "Réduisez les minéraux indésirables qui peuvent entraîner une usure prématurée des équipements. Contribuez à l'amélioration des performances de votre secteur (hôtellerie, agroalimentaire, intercommunales, ...).",
    heroButton: "Demander une solution industrielle",
    partnerTitle: "Votre partenaire unique pour vos systèmes d'eau",
    partnerSubtitle: "Simplifiez votre gestion en choisissant un seul intermédiaire et sous-traitant pour vos systèmes d'eau.",
    sectorsTitle: "Secteurs industriels",
    sectorsDescription: "Hôpitaux, casernes militaires, de police et de pompiers, groupes agroalimentaires, intercommunales et autres grands sites industriels.",
    performanceTitle: "Performance optimale",
    performanceDescription: "Améliorez l'efficacité énergétique de vos installations. Réduisez la consommation et les coûts opérationnels.",
    maintenanceTitle: "Maintenance préventive",
    maintenanceDescription: "Évitez les arrêts de production coûteux grâce à un entretien régulier. Prolongez la durée de vie de vos équipements.",
    trackingTitle: "Suivi et reporting",
    trackingDescription: "Bénéficiez d'un suivi détaillé de vos installations avec rapports réguliers. Optimisez vos processus industriels.",
    interventionTitle: "Intervention rapide",
    interventionDescription: "Notre équipe technique intervient rapidement en cas de besoin. Minimisez les temps d'arrêt de production.",
    partnershipTitle: "Partenariat à long terme",
    partnershipDescription: "Garantie industrielle avec contrat de maintenance sur mesure. Un seul partenaire pour tous vos besoins.",
    medicalAlt: "Hygiène médicale - Eau pure pour secteur hospitalier et soins de santé",
    foodAlt: "Industrie agroalimentaire - Systèmes de traitement d'eau pour production industrielle",
    solutionsTitle: "Solutions industrielles sur mesure",
    solutionsDescription: "Contactez nos experts pour une étude complète de vos installations. Nous proposons des solutions adaptées à votre volume et vos contraintes.",
    solutionsButton: "Demander une étude technique",
    partnersTitle: "Nos partenaires de confiance",
    partnersSubtitle: "Purefy accompagne de nombreuses entreprises au Luxembourg et en Belgique",
  },
  pt: {
    heroLabel: "Indústrias",
    heroTitle: "Combata a queda de produção",
    heroDescription: "Reduza os minerais indesejados que podem causar desgaste prematuro do equipamento. Contribua para a melhoria do desempenho do seu setor (hotelaria, agroalimentar, intercomunais, ...).",
    heroButton: "Pedir uma solução industrial",
    partnerTitle: "O seu parceiro único para os seus sistemas de água",
    partnerSubtitle: "Simplifique a sua gestão escolhendo um único intermediário e subcontratado para os seus sistemas de água.",
    sectorsTitle: "Setores industriais",
    sectorsDescription: "Hospitais, quartéis militares, de polícia e bombeiros, grupos agroalimentares, intercomunais e outros grandes locais industriais.",
    performanceTitle: "Desempenho ótimo",
    performanceDescription: "Melhore a eficiência energética das suas instalações. Reduza o consumo e os custos operacionais.",
    maintenanceTitle: "Manutenção preventiva",
    maintenanceDescription: "Evite paragens de produção dispendiosas graças à manutenção regular. Prolongue a vida útil do seu equipamento.",
    trackingTitle: "Acompanhamento e relatórios",
    trackingDescription: "Beneficie de um acompanhamento detalhado das suas instalações com relatórios regulares. Otimize os seus processos industriais.",
    interventionTitle: "Intervenção rápida",
    interventionDescription: "A nossa equipa técnica intervém rapidamente quando necessário. Minimize os tempos de paragem de produção.",
    partnershipTitle: "Parceria a longo prazo",
    partnershipDescription: "Garantia industrial com contrato de manutenção à medida. Um único parceiro para todas as suas necessidades.",
    medicalAlt: "Higiene médica - Água pura para setor hospitalar e cuidados de saúde",
    foodAlt: "Indústria agroalimentar - Sistemas de tratamento de água para produção industrial",
    solutionsTitle: "Soluções industriais à medida",
    solutionsDescription: "Contacte os nossos especialistas para um estudo completo das suas instalações. Propomos soluções adaptadas ao seu volume e às suas restrições.",
    solutionsButton: "Pedir um estudo técnico",
    partnersTitle: "Os nossos parceiros de confiança",
    partnersSubtitle: "A Purefy acompanha muitas empresas no Luxemburgo e na Bélgica",
  },
  lb: {
    heroLabel: "Industrien",
    heroTitle: "Bekämpft de Produktiounsréckgang",
    heroDescription: "Reduzéiert onerwënscht Mineralien, déi zu engem fréizäitege Verschleiss vum Equipment féiere kënnen. Droen zur Verbesserung vun de Leeschtunge vun Ärem Secteur bäi (Hotellerie, Agroalimentaire, Interkommunal, ...).",
    heroButton: "Eng industriell Léisung ufroen",
    partnerTitle: "Äre eenzege Partner fir Är Waassersystemer",
    partnerSubtitle: "Vereinfacht Är Gestioun andeems Dir en eenzegen Tëschemann an Ënnertraiteur fir Är Waassersystemer wielt.",
    sectorsTitle: "Industriell Secteuren",
    sectorsDescription: "Spideeler, Militärkasernen, Police- a Pompjeeën-Kasernen, Agroalimentaire-Gruppen, Interkommunalen an aner grouss industriell Siten.",
    performanceTitle: "Optimal Leeschtung",
    performanceDescription: "Verbessert d'Energieeffizienz vun Ären Installatiounen. Reduzéiert de Verbrauch an d'operationell Käschten.",
    maintenanceTitle: "Preventiv Maintenance",
    maintenanceDescription: "Vermeit deier Produktiounsausfäll duerch regelméisseg Ënnerhalt. Verlängert d'Liewensdauer vun Ärem Equipment.",
    trackingTitle: "Suivi a Reporting",
    trackingDescription: "Profitéiert vun engem detailléierten Suivi vun Ären Installatiounen mat regelméissege Berichter. Optimiséiert Är industriell Prozesser.",
    interventionTitle: "Séier Interventioun",
    interventionDescription: "Eist technescht Team intervenéiert séier bei Besoin. Minimiséiert d'Produktiounsausfallzäiten.",
    partnershipTitle: "Laangfristeg Partnerschaft",
    partnershipDescription: "Industriell Garantie mat maßgeschneidertem Maintenancevertrag. Een eenzege Partner fir all Är Besoinen.",
    medicalAlt: "Medezinesch Hygiène - Propert Waasser fir Spidolsberäich a Gesondheetsfleeg",
    foodAlt: "Agroalimentaire Industrie - Waasserbehandlungssystemer fir industriell Produktioun",
    solutionsTitle: "Maßgeschneidert industriell Léisungen",
    solutionsDescription: "Kontaktéiert eis Experten fir eng komplett Etude vun Ären Installatiounen. Mir bidden Léisungen un, déi un Äre Volume an Är Contrainten ugepasst sinn.",
    solutionsButton: "Eng technesch Etude ufroen",
    partnersTitle: "Eis Vertrauenspartner",
    partnersSubtitle: "Purefy begleet vill Betriber zu Lëtzebuerg an an der Belsch",
  },
};

export default function Industries() {
  const { language } = useTranslation();
  const c = pageContent[language];

  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />
      <main className="flex-1">
        <Reveal>
          <div className="relative min-h-[500px] sm:min-h-[550px] md:min-h-[600px] flex items-center overflow-hidden">
          <div 
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url(${industrialImage})` }}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-background/95 via-background/80 to-transparent" />
          
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
            <div className="max-w-2xl">
              <p className="text-primary text-sm font-semibold uppercase tracking-wide mb-4">
                {c.heroLabel}
              </p>
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6">
                {c.heroTitle}
              </h1>
              <p className="text-lg md:text-xl text-muted-foreground leading-relaxed mb-8">
                {c.heroDescription}
              </p>
              <Button size="lg" asChild>
                <Link href={buildLocalizedPath("/contact", language)}>{c.heroButton}</Link>
              </Button>
            </div>
          </div>
          </div>
        </Reveal>

        <section className="py-20 md:py-32 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <Reveal variants={fadeInUp}>
              <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                {c.partnerTitle}
              </h2>
              <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
                {c.partnerSubtitle}
              </p>
              </div>
            </Reveal>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              <Reveal delay={0.1} variants={fadeInUp} className="h-full">
                <Card className="p-8 h-full">
                <div className="w-14 h-14 rounded-lg bg-primary/10 flex items-center justify-center mb-6">
                  <Factory className="w-7 h-7 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-4">{c.sectorsTitle}</h3>
                <p className="text-muted-foreground leading-relaxed">
                  {c.sectorsDescription}
                </p>
              </Card>
              </Reveal>

              <Reveal delay={0.2} variants={fadeInUp} className="h-full">
                <Card className="p-8 h-full">
                <div className="w-14 h-14 rounded-lg bg-primary/10 flex items-center justify-center mb-6">
                  <Zap className="w-7 h-7 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-4">{c.performanceTitle}</h3>
                <p className="text-muted-foreground leading-relaxed">
                  {c.performanceDescription}
                </p>
              </Card>
              </Reveal>

              <Reveal delay={0.3} variants={fadeInUp} className="h-full">
                <Card className="p-8 h-full">
                <div className="w-14 h-14 rounded-lg bg-primary/10 flex items-center justify-center mb-6">
                  <Settings className="w-7 h-7 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-4">{c.maintenanceTitle}</h3>
                <p className="text-muted-foreground leading-relaxed">
                  {c.maintenanceDescription}
                </p>
              </Card>
              </Reveal>

              <Reveal delay={0.4} variants={fadeInUp} className="h-full">
                <Card className="p-8 h-full">
                <div className="w-14 h-14 rounded-lg bg-primary/10 flex items-center justify-center mb-6">
                  <BarChart className="w-7 h-7 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-4">{c.trackingTitle}</h3>
                <p className="text-muted-foreground leading-relaxed">
                  {c.trackingDescription}
                </p>
              </Card>
              </Reveal>

              <Reveal delay={0.5} variants={fadeInUp} className="h-full">
                <Card className="p-8 h-full">
                <div className="w-14 h-14 rounded-lg bg-primary/10 flex items-center justify-center mb-6">
                  <Clock className="w-7 h-7 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-4">{c.interventionTitle}</h3>
                <p className="text-muted-foreground leading-relaxed">
                  {c.interventionDescription}
                </p>
              </Card>
              </Reveal>

              <Reveal delay={0.6} variants={fadeInUp} className="h-full">
                <Card className="p-8 h-full bg-primary text-primary-foreground">
                <div className="w-14 h-14 rounded-lg bg-white/20 flex items-center justify-center mb-6">
                  <Shield className="w-7 h-7" />
                </div>
                <h3 className="text-xl font-semibold mb-4">{c.partnershipTitle}</h3>
                <p className="leading-relaxed opacity-90">
                  {c.partnershipDescription}
                </p>
              </Card>
              </Reveal>
            </div>

            <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-8">
              <Reveal delay={0.1} variants={fadeInUp}>
                <div className="rounded-lg overflow-hidden shadow-lg">
                <img 
                  src={medicalWaterImage} 
                  alt={c.medicalAlt}
                  className="w-full h-[400px] object-cover"
                  loading="lazy"
                />
                </div>
              </Reveal>
              <Reveal delay={0.2} variants={fadeInUp}>
                <div className="rounded-lg overflow-hidden shadow-lg">
                <img 
                  src={foodIndustryImage} 
                  alt={c.foodAlt}
                  className="w-full h-[400px] object-cover"
                  loading="lazy"
                />
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        <section className="py-20 md:py-32 px-4 sm:px-6 lg:px-8 bg-muted/30">
          <Reveal variants={fadeInUp}>
            <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              {c.solutionsTitle}
            </h2>
            <p className="text-lg text-muted-foreground mb-8">
              {c.solutionsDescription}
            </p>
            <Button size="lg" asChild>
              <Link href={buildLocalizedPath("/contact", language)}>{c.solutionsButton}</Link>
            </Button>
            </div>
          </Reveal>
        </section>

        <PartnersLogos 
          title={c.partnersTitle}
          subtitle={c.partnersSubtitle}
        />
      </main>
      <Footer />
    </div>
  );
}
