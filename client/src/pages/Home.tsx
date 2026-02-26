import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Link } from "wouter";
import { ArrowRight, Droplets, ShieldCheck, Zap, Home as HomeIcon, Building2, Factory, Leaf, Heart, Banknote, ChevronRight } from "lucide-react";
import Reveal from "@/components/Reveal";
import { fadeInUp } from "@/lib/animations";
import { useTranslation, type Language } from "@/lib/i18n";
import { buildLocalizedPath } from "@/lib/languageRouting";

import heroImage from "@assets/generated_images/Hero_water_softener_installation_f4277f1d.webp";
import residentialImage from "@assets/generated_images/Residential_home_showcase_73693dc2.webp";
import industrialImage from "@assets/generated_images/Industrial_water_treatment_eb6ae880.webp";
import glassWaterImage from "@assets/stock_images/clean_glass_of_fresh_3b693c0d.webp";
import cookingImage from "@assets/stock_images/cooking_with_water_i_a6c0cb79.webp";
import waterHardnessImage from "@assets/stock_images/water_hardness_testi_4a5f2f87.jpg";

import veoliaLogo from "@assets/veolia-luxembourg_1764587893906.png";
import equansLogo from "@assets/Equans_Logo_1764587893929.png";
import soclairLogo from "@assets/soclair_logo_dark_1764587893930.png";
import parlementEuropeenLogo from "@assets/meta-facebook-fr_1764587893930.jpg";
import villeLuxembourgLogo from "@assets/Ville-de-Luxembourg_1764587893931.png";
import bwtLogo from "@assets/BWT_logo_2020_1764587893932.png";

const partners = [
  { name: "Veolia Luxembourg", logo: veoliaLogo },
  { name: "Equans", logo: equansLogo },
  { name: "Soclair", logo: soclairLogo },
  { name: "Parlement européen", logo: parlementEuropeenLogo },
  { name: "Ville de Luxembourg", logo: villeLuxembourgLogo },
  { name: "BWT", logo: bwtLogo },
];

type T = Record<Language, string>;
type TObj<K extends string> = Record<Language, Record<K, string>>;

const hero: TObj<"title" | "subtitle" | "cta"> = {
  fr: {
    title: "UNE EAU PURE POUR TOUT VOTRE FOYER",
    subtitle: "Votre partenaire luxembourgeois pour des solutions d'eau adaptées aux besoins de particuliers, entreprises et industries. Économisez jusqu'à 650€/an tout en protégeant vos installations.",
    cta: "Demander un devis gratuit",
  },
  pt: {
    title: "ÁGUA PURA PARA TODA A SUA CASA",
    subtitle: "O seu parceiro luxemburguês para soluções de água adaptadas às necessidades de residências, empresas e indústrias. Poupe até 650€/ano protegendo as suas instalações.",
    cta: "Pedir orçamento gratuito",
  },
  lb: {
    title: "RENT WAASSER FIR ÄERT GANZT DOHEEM",
    subtitle: "Äre Lëtzebuerger Partner fir Waasserléisunge ugepasst un d'Besoinen vu Privatleit, Betriber an Industrien. Spart bis zu 650€/Joer an schützt Är Installatiounen.",
    cta: "Gratis Devis froen",
  },
};

const heroCard: TObj<"label" | "savings" | "energy" | "energyVal" | "guarantee" | "guaranteeVal"> = {
  fr: {
    label: "purefy.",
    savings: "650€/an",
    energy: "Économie d'énergie",
    energyVal: "+25% d'efficacité",
    guarantee: "Garantie",
    guaranteeVal: "À vie",
  },
  pt: {
    label: "purefy.",
    savings: "650€/ano",
    energy: "Poupança de energia",
    energyVal: "+25% eficiência",
    guarantee: "Garantia",
    guaranteeVal: "Vitalícia",
  },
  lb: {
    label: "purefy.",
    savings: "650€/Joer",
    energy: "Energiespueren",
    energyVal: "+25% Effizienz",
    guarantee: "Garantie",
    guaranteeVal: "Lieewenslang",
  },
};

const hubSection: TObj<"eyebrow" | "title" | "subtitle" | "darkCardTitle" | "darkCardSub" | "featureTitle1" | "featureSub1" | "featureTitle2" | "featureSub2" | "featureTitle3" | "featureSub3" | "featureTitle4" | "featureSub4" | "ecologyTitle" | "ecologyDesc"> = {
  fr: {
    eyebrow: "Votre expert eau",
    title: "VOTRE SOLUTION ANTI-CALCAIRE",
    subtitle: "De l'analyse à l'installation — tout ce dont vous avez besoin pour protéger et améliorer votre eau en un seul endroit.",
    darkCardTitle: "UNE EAU QUI PROTÈGE VOTRE MAISON CHAQUE JOUR.",
    darkCardSub: "Réduisez le calcaire, prolongez la vie de vos appareils et profitez d'une eau pure au quotidien.",
    featureTitle1: "Garantie à vie",
    featureSub1: "Nos adoucisseurs sont garantis à vie tant qu'un de nos experts s'en occupe.",
    featureTitle2: "Économisez jusqu'à 650€/an",
    featureSub2: "Réduisez vos factures d'énergie, de produits et d'entretien.",
    featureTitle3: "Installation professionnelle",
    featureSub3: "Nos techniciens certifiés s'occupent de tout, du diagnostic à la mise en service.",
    featureTitle4: "Écologique & responsable",
    featureSub4: "Moins de produits chimiques, moins de déchets, une eau plus pure naturellement.",
    ecologyTitle: "ÉCOLOGIE, SANTÉ & GARANTIE",
    ecologyDesc: "Tous nos adoucisseurs éliminent le chlore, les pesticides et le calcaire. L'eau adoucie protège votre peau, vos cheveux et toute votre famille au quotidien.",
  },
  pt: {
    eyebrow: "O seu especialista em água",
    title: "A SUA SOLUÇÃO ANTI-CALCÁRIO",
    subtitle: "Da análise à instalação — tudo o que precisa para proteger e melhorar a sua água num só lugar.",
    darkCardTitle: "ÁGUA QUE PROTEGE A SUA CASA TODOS OS DIAS.",
    darkCardSub: "Reduza o calcário, prolongue a vida dos seus aparelhos e desfrute de água pura no dia a dia.",
    featureTitle1: "Garantia vitalícia",
    featureSub1: "Os nossos amaciadores têm garantia vitalícia enquanto um dos nossos especialistas cuida deles.",
    featureTitle2: "Poupe até 650€/ano",
    featureSub2: "Reduza as suas faturas de energia, produtos e manutenção.",
    featureTitle3: "Instalação profissional",
    featureSub3: "Os nossos técnicos certificados tratam de tudo, do diagnóstico à colocação em funcionamento.",
    featureTitle4: "Ecológico & responsável",
    featureSub4: "Menos produtos químicos, menos resíduos, água mais pura naturalmente.",
    ecologyTitle: "ECOLOGIA, SAÚDE & GARANTIA",
    ecologyDesc: "Todos os nossos amaciadores eliminam o cloro, os pesticidas e o calcário. A água amaciada protege a sua pele, o seu cabelo e toda a sua família no dia a dia.",
  },
  lb: {
    eyebrow: "Äre Waasserexpert",
    title: "ÄR ANTI-KALK LÉISUNG",
    subtitle: "Vun der Analyse bis zur Installatioun — alles wat Dir braucht fir Äert Waasser ze schützen an ze verbesseren op enger Plaz.",
    darkCardTitle: "WAASSER DAT ÄERT DOHEEM ALL DAG SCHÜTZT.",
    darkCardSub: "Reduzéiert de Kalk, verlängert d'Liewen vun Ären Apparater a genéisst all Dag rent Waasser.",
    featureTitle1: "Lieewenslang Garantie",
    featureSub1: "Eis Enthäerter si lieewenslank garantéiert soulaang een vun eisen Experten sech drëm këmmert.",
    featureTitle2: "Spart bis zu 650€/Joer",
    featureSub2: "Reduzéiert Är Energie-, Produkt- a Maintenancerechnungen.",
    featureTitle3: "Professionell Installatioun",
    featureSub3: "Eis zertifizéiert Techniker këmmeren sech ëm alles, vun der Diagnos bis zur Inbetribnam.",
    featureTitle4: "Ekologesch & verantwortlech",
    featureSub4: "Manner cheemesch Produkter, manner Offall, méi rent Waasser op natiirlech Aart.",
    ecologyTitle: "EKOLOGIE, GESONDHEET & GARANTIE",
    ecologyDesc: "All eis Enthäerter eliminéieren de Chlor, Pestiziden an de Kalk. Enthäert Waasser schützt Är Haut, Är Hoer an Är ganz Famill am Alldag.",
  },
};

const simpleSection: TObj<"title" | "quote" | "quoteAuthor" | "featureTitle" | "featureSub" | "videoTitle"> = {
  fr: {
    title: "L'EAU PURE, SIMPLEMENT",
    quote: "\"Depuis l'installation de notre adoucisseur Purefy, nous ne pouvons plus nous en passer. Fini les traces de calcaire, notre peau est plus douce et nos appareils durent plus longtemps.\"",
    quoteAuthor: "Client résidentiel, Luxembourg-Ville",
    featureTitle: "DÉCOUVREZ VOTRE SOLUTION SUR MESURE",
    featureSub: "Chaque foyer est unique. Nos experts analysent votre eau gratuitement et vous proposent la solution parfaitement adaptée à vos besoins et votre budget.",
    videoTitle: "Témoignage client",
  },
  pt: {
    title: "ÁGUA PURA, SIMPLESMENTE",
    quote: "\"Desde a instalação do nosso amaciador Purefy, não conseguimos viver sem ele. Acabaram-se as marcas de calcário, a nossa pele está mais macia e os nossos aparelhos duram mais tempo.\"",
    quoteAuthor: "Cliente residencial, Luxemburgo-Cidade",
    featureTitle: "DESCUBRA A SUA SOLUÇÃO À MEDIDA",
    featureSub: "Cada casa é única. Os nossos especialistas analisam a sua água gratuitamente e propõem a solução perfeitamente adaptada às suas necessidades e orçamento.",
    videoTitle: "Testemunho de cliente",
  },
  lb: {
    title: "RENT WAASSER, EINFACH",
    quote: "\"Zënter der Installatioun vun eisem Purefy Enthäerter kënne mir net méi ouni. Schluss mat Kalkspueren, eis Haut ass méi mëll an eis Apparater halen méi laang.\"",
    quoteAuthor: "Privat Client, Stad Lëtzebuerg",
    featureTitle: "ENTDECKT ÄR MASSGESCHNEIDERT LÉISUNG",
    featureSub: "All Doheem ass eenzegaarteg. Eis Experten analyséieren Äert Waasser gratis a proposéieren Iech déi perfekt Léisung ugepasst un Är Besoinen an Äre Budget.",
    videoTitle: "Client Temoignage",
  },
};

const milestones: TObj<"title" | "stat1" | "stat1Label" | "stat2" | "stat2Label" | "stat3" | "stat3Label" | "stat4" | "stat4Label"> = {
  fr: {
    title: "NOS RÉALISATIONS",
    stat1: "650€", stat1Label: "Économies moyennes par an",
    stat2: "30", stat2Label: "Années de durabilité",
    stat3: "98%", stat3Label: "Taux de satisfaction client",
    stat4: "1.000+", stat4Label: "Installations réalisées",
  },
  pt: {
    title: "AS NOSSAS REALIZAÇÕES",
    stat1: "650€", stat1Label: "Poupanças médias por ano",
    stat2: "30", stat2Label: "Anos de durabilidade",
    stat3: "98%", stat3Label: "Taxa de satisfação do cliente",
    stat4: "1.000+", stat4Label: "Instalações realizadas",
  },
  lb: {
    title: "EIS LEESCHTUNGEN",
    stat1: "650€", stat1Label: "Duerchschnëttlech Spueren pro Joer",
    stat2: "30", stat2Label: "Joer Haltbarkeet",
    stat3: "98%", stat3Label: "Client Zefriddenheetsquot",
    stat4: "1.000+", stat4Label: "Realiséiert Installatiounen",
  },
};

const sectors: TObj<"title" | "subtitle" | "residential" | "residentialDesc" | "business" | "businessDesc" | "industrial" | "industrialDesc" | "learnMore"> = {
  fr: {
    title: "POUR TOUS LES SECTEURS",
    subtitle: "Des solutions adaptées à chaque besoin, du particulier à l'industrie.",
    residential: "Particuliers",
    residentialDesc: "Protégez votre foyer du calcaire. Peau plus douce, appareils protégés, économies garanties.",
    business: "Entreprises",
    businessDesc: "Augmentez votre rentabilité en réduisant les coûts de maintenance et en améliorant la qualité de vos services.",
    industrial: "Industries",
    industrialDesc: "Combattez l'usure prématurée de vos équipements et améliorez les performances de votre secteur.",
    learnMore: "En savoir plus",
  },
  pt: {
    title: "PARA TODOS OS SETORES",
    subtitle: "Soluções adaptadas a cada necessidade, do particular à indústria.",
    residential: "Particulares",
    residentialDesc: "Proteja a sua casa do calcário. Pele mais macia, aparelhos protegidos, poupanças garantidas.",
    business: "Empresas",
    businessDesc: "Aumente a sua rentabilidade reduzindo os custos de manutenção e melhorando a qualidade dos seus serviços.",
    industrial: "Indústrias",
    industrialDesc: "Combata o desgaste prematuro dos seus equipamentos e melhore o desempenho do seu setor.",
    learnMore: "Saber mais",
  },
  lb: {
    title: "FIR ALL SECTEUREN",
    subtitle: "Léisungen ugepasst un all Besoin, vum Privaten bis zur Industrie.",
    residential: "Privatleit",
    residentialDesc: "Schützt Äert Doheem virum Kalk. Méi mëll Haut, geschützt Apparater, garantéiert Spueren.",
    business: "Betriber",
    businessDesc: "Erhéicht Är Rentabilitéit andeems Dir d'Maintenancekäschte reduzéiert an d'Qualitéit vun Äre Servicer verbessert.",
    industrial: "Industrien",
    industrialDesc: "Kämpft géint de fréizäitege Verschleiss vun Ären Equipementer a verbessert d'Leeschtung vun Ärem Secteur.",
    learnMore: "Méi gewuer ginn",
  },
};

const faq: TObj<"title" | "q1" | "a1" | "q2" | "a2" | "q3" | "a3" | "q4" | "a4" | "q5" | "a5"> = {
  fr: {
    title: "QUESTIONS FRÉQUENTES",
    q1: "Comment fonctionne un adoucisseur d'eau ?",
    a1: "Un adoucisseur d'eau fonctionne par échange d'ions : les ions calcium et magnésium responsables du calcaire sont remplacés par des ions sodium. L'appareil se régénère automatiquement avec du sel, garantissant une eau douce en continu pour toute votre maison.",
    q2: "Combien coûte l'installation d'un adoucisseur ?",
    a2: "Le coût dépend de la taille de votre foyer et de vos besoins spécifiques. Chez Purefy, nous proposons une analyse gratuite de votre eau et un devis personnalisé sans engagement. L'investissement est rapidement rentabilisé grâce aux économies réalisées (jusqu'à 650€/an).",
    q3: "L'eau adoucie est-elle potable ?",
    a3: "Oui, l'eau adoucie est parfaitement potable et sans danger pour la santé. Le processus d'adoucissement remplace simplement les minéraux responsables du calcaire. Nos systèmes respectent toutes les normes sanitaires en vigueur au Luxembourg.",
    q4: "Quelle est la durée de vie d'un adoucisseur Purefy ?",
    a4: "Nos adoucisseurs ont une durée de vie pouvant aller jusqu'à 30 ans. De plus, nous offrons une garantie à vie sur tous nos équipements tant qu'un de nos techniciens certifiés assure la maintenance régulière.",
    q5: "L'installation nécessite-t-elle des travaux importants ?",
    a5: "Non, l'installation est rapide et non invasive. Nos techniciens certifiés s'occupent de tout en quelques heures, sans travaux majeurs. L'adoucisseur se connecte directement à votre arrivée d'eau principale.",
  },
  pt: {
    title: "PERGUNTAS FREQUENTES",
    q1: "Como funciona um amaciador de água?",
    a1: "Um amaciador de água funciona por troca iónica: os iões de cálcio e magnésio responsáveis pelo calcário são substituídos por iões de sódio. O aparelho regenera-se automaticamente com sal, garantindo água macia em contínuo para toda a sua casa.",
    q2: "Quanto custa a instalação de um amaciador?",
    a2: "O custo depende do tamanho da sua casa e das suas necessidades específicas. Na Purefy, oferecemos uma análise gratuita da sua água e um orçamento personalizado sem compromisso. O investimento é rapidamente rentabilizado graças às poupanças realizadas (até 650€/ano).",
    q3: "A água amaciada é potável?",
    a3: "Sim, a água amaciada é perfeitamente potável e sem perigo para a saúde. O processo de amaciamento substitui simplesmente os minerais responsáveis pelo calcário. Os nossos sistemas respeitam todas as normas sanitárias em vigor no Luxemburgo.",
    q4: "Qual é a vida útil de um amaciador Purefy?",
    a4: "Os nossos amaciadores têm uma vida útil que pode ir até 30 anos. Além disso, oferecemos garantia vitalícia em todos os nossos equipamentos enquanto um dos nossos técnicos certificados assegurar a manutenção regular.",
    q5: "A instalação requer obras importantes?",
    a5: "Não, a instalação é rápida e não invasiva. Os nossos técnicos certificados tratam de tudo em poucas horas, sem obras maiores. O amaciador liga-se diretamente à entrada principal de água.",
  },
  lb: {
    title: "HEEFEG GESTALLTE FROEN",
    q1: "Wéi funktionéiert en Waasserenthäerter?",
    a1: "En Waasserenthäerter funktionéiert duerch Iounen-Austausch: d'Kalzium- an Magnesiumionen, déi fir de Kalk verantwortlech sinn, gi duerch Natriumionen ersat. Den Apparat regeneréiert sech automatesch mat Salz, fir duergehend weeches Waasser fir Äert ganzt Doheem ze garantéieren.",
    q2: "Wéi vill kascht d'Installatioun vun engem Enthäerter?",
    a2: "D'Käschte hänken vun der Gréisst vun Ärem Doheem an Ären spezifesche Besoinen of. Bei Purefy bidden mir eng gratis Waasseranalyse an e personaliséierten Devis ouni Verpflichtung. D'Investitioun rentéiert sech séier dank de realiséierte Spueren (bis zu 650€/Joer).",
    q3: "Ass enthäert Waasser drénkbar?",
    a3: "Jo, enthäert Waasser ass perfekt drénkbar an ouni Gefor fir d'Gesondheet. Den Enthäertungsprozess ersat einfach d'Mineralien déi fir de Kalk verantwortlech sinn. Eis Systemer respektéieren all d'sanitär Normen déi zu Lëtzebuerg gëllen.",
    q4: "Wéi laang hält e Purefy Enthäerter?",
    a4: "Eis Enthäerter hunn eng Liewensdauer vu bis zu 30 Joer. Zousätzlech bidden mir eng lieewenslang Garantie op all eis Equipementer soulaang een vun eisen zertifizéierten Techniker déi regelméisseg Maintenance assuréiert.",
    q5: "Brauch d'Installatioun grouss Aarbechten?",
    a5: "Nee, d'Installatioun ass séier an net invasiv. Eis zertifizéiert Techniker këmmeren sech an e puer Stonnen ëm alles, ouni grouss Aarbechten. Den Enthäerter gëtt direkt un Är Haaptwasserleitung ugeschloss.",
  },
};

const ctaSection: TObj<"title" | "subtitle" | "button"> = {
  fr: {
    title: "Prêt à améliorer la qualité de votre eau ?",
    subtitle: "Contactez nos experts pour une analyse gratuite de votre eau et un devis personnalisé sans engagement.",
    button: "Obtenir mon devis gratuit",
  },
  pt: {
    title: "Pronto para melhorar a qualidade da sua água?",
    subtitle: "Contacte os nossos especialistas para uma análise gratuita da sua água e um orçamento personalizado sem compromisso.",
    button: "Obter o meu orçamento gratuito",
  },
  lb: {
    title: "Prett fir d'Qualitéit vun Ärem Waasser ze verbesseren?",
    subtitle: "Kontaktéiert eis Experten fir eng gratis Waasseranalyse an e personaliséierten Devis ouni Verpflichtung.",
    button: "Mäi gratis Devis kréien",
  },
};

const trustedBy: T = {
  fr: "Ils nous font confiance",
  pt: "Confiam em nós",
  lb: "Si vertrauen eis",
};

export default function Home() {
  const { language } = useTranslation();
  const h = hero[language];
  const hc = heroCard[language];
  const hub = hubSection[language];
  const simple = simpleSection[language];
  const mile = milestones[language];
  const sec = sectors[language];
  const f = faq[language];
  const cta = ctaSection[language];

  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />
      <main className="flex-1">

        {/* HERO SECTION */}
        <section className="relative min-h-[550px] sm:min-h-[600px] md:min-h-[700px] lg:min-h-[800px] flex items-center overflow-hidden">
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url(${heroImage})` }}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-black/30" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />

          <div className="relative w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <h1
                  className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-black leading-[0.95] tracking-tight text-white mb-6"
                  data-testid="text-hero-title"
                >
                  {h.title}
                </h1>
                <p
                  className="text-base sm:text-lg text-white/80 leading-relaxed mb-8 max-w-xl"
                  data-testid="text-hero-description"
                >
                  {h.subtitle}
                </p>
                <Button
                  size="lg"
                  className="rounded-full px-8 bg-white text-foreground border-white"
                  asChild
                  data-testid="button-hero-cta"
                >
                  <Link href={buildLocalizedPath("/contact", language)}>
                    {h.cta}
                  </Link>
                </Button>
              </div>

              <div className="hidden lg:flex justify-end">
                <div className="bg-white/95 backdrop-blur-md rounded-2xl p-6 w-[320px] shadow-2xl border border-white/20">
                  <p className="text-sm font-bold text-foreground tracking-wide mb-1" data-testid="text-hero-card-brand">{hc.label}</p>
                  <p className="text-4xl font-black text-foreground mb-5" data-testid="text-hero-card-savings">{hc.savings}</p>
                  <div className="space-y-3">
                    <div className="flex items-center gap-3 bg-muted/50 rounded-xl p-3">
                      <div className="w-9 h-9 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                        <Zap className="w-4 h-4 text-primary" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-foreground">{hc.energy}</p>
                        <p className="text-xs text-muted-foreground">{hc.energyVal}</p>
                      </div>
                      <ChevronRight className="w-4 h-4 text-muted-foreground ml-auto shrink-0" />
                    </div>
                    <div className="flex items-center gap-3 bg-muted/50 rounded-xl p-3">
                      <div className="w-9 h-9 rounded-full bg-green-500/10 flex items-center justify-center shrink-0">
                        <ShieldCheck className="w-4 h-4 text-green-600" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-foreground">{hc.guarantee}</p>
                        <p className="text-xs text-muted-foreground">{hc.guaranteeVal}</p>
                      </div>
                      <ChevronRight className="w-4 h-4 text-muted-foreground ml-auto shrink-0" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* PARTNER LOGOS STRIP */}
        <Reveal>
          <section className="py-10 md:py-14 px-4 sm:px-6 lg:px-8 bg-[#171717]">
            <div className="max-w-7xl mx-auto">
              <p className="text-center text-sm uppercase tracking-widest text-white/50 mb-8" data-testid="text-partners-label">
                {trustedBy[language]}
              </p>
              <div className="flex flex-wrap items-center justify-center gap-8 md:gap-12">
                {partners.map((p, i) => (
                  <div
                    key={i}
                    className="flex items-center justify-center opacity-70 hover:opacity-100 transition-opacity"
                    data-testid={`logo-partner-${i}`}
                  >
                    <img
                      src={p.logo}
                      alt={p.name}
                      className="max-h-10 md:max-h-12 w-auto object-contain brightness-0 invert"
                      loading="lazy"
                    />
                  </div>
                ))}
              </div>
            </div>
          </section>
        </Reveal>

        {/* FEATURE HUB - BENTO GRID */}
        <section className="py-20 md:py-32 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <Reveal>
              <div className="mb-16">
                <p className="text-sm font-semibold uppercase tracking-widest text-primary mb-4" data-testid="text-hub-eyebrow">
                  {hub.eyebrow}
                </p>
                <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black tracking-tight mb-4" data-testid="text-hub-title">
                  {hub.title}
                </h2>
                <p className="text-lg text-muted-foreground max-w-2xl" data-testid="text-hub-subtitle">
                  {hub.subtitle}
                </p>
              </div>
            </Reveal>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-5">
              {/* Large image card */}
              <Reveal variants={fadeInUp} className="md:row-span-2">
                <div className="relative h-full min-h-[400px] md:min-h-[500px] rounded-2xl overflow-hidden" data-testid="card-hub-image">
                  <img src={glassWaterImage} alt="Pure water" className="absolute inset-0 w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8">
                    <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm rounded-full px-4 py-2 mb-3">
                      <Droplets className="w-4 h-4 text-white" />
                      <span className="text-sm font-medium text-white">{hub.featureTitle1}</span>
                    </div>
                    <p className="text-white/80 text-sm">{hub.featureSub1}</p>
                  </div>
                </div>
              </Reveal>

              {/* Dark card with bold text */}
              <Reveal variants={fadeInUp} delay={0.1}>
                <div className="bg-[#171717] rounded-2xl p-8 md:p-10 flex flex-col justify-center min-h-[240px]" data-testid="card-hub-dark">
                  <h3 className="text-2xl sm:text-3xl md:text-4xl font-black text-white leading-tight mb-4">
                    {hub.darkCardTitle}
                  </h3>
                  <p className="text-white/60 text-sm leading-relaxed">
                    {hub.darkCardSub}
                  </p>
                </div>
              </Reveal>

              {/* Two small feature cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-5">
                <Reveal variants={fadeInUp} delay={0.2}>
                  <Card className="p-6 h-full rounded-2xl" data-testid="card-hub-feature1">
                    <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                      <Banknote className="w-5 h-5 text-primary" />
                    </div>
                    <h4 className="font-bold text-sm mb-2">{hub.featureTitle2}</h4>
                    <p className="text-xs text-muted-foreground leading-relaxed">{hub.featureSub2}</p>
                  </Card>
                </Reveal>
                <Reveal variants={fadeInUp} delay={0.3}>
                  <div className="relative h-full min-h-[200px] rounded-2xl overflow-hidden" data-testid="card-hub-feature2">
                    <img src={residentialImage} alt="Installation" className="absolute inset-0 w-full h-full object-cover" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                    <div className="absolute bottom-0 left-0 right-0 p-5">
                      <p className="text-white font-bold text-sm">{hub.featureTitle3}</p>
                      <p className="text-white/70 text-xs mt-1">{hub.featureSub3}</p>
                    </div>
                  </div>
                </Reveal>
              </div>
            </div>

            {/* Second row */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-5 mt-4 md:mt-5">
              <Reveal variants={fadeInUp} delay={0.1}>
                <div className="relative h-full min-h-[280px] rounded-2xl overflow-hidden" data-testid="card-hub-team">
                  <img src={waterHardnessImage} alt="Water quality" className="absolute inset-0 w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-6">
                    <p className="text-white font-bold text-sm">{hub.featureTitle4}</p>
                    <p className="text-white/70 text-xs mt-1">{hub.featureSub4}</p>
                  </div>
                </div>
              </Reveal>
              <Reveal variants={fadeInUp} delay={0.2} className="md:col-span-2">
                <div className="bg-[#171717] rounded-2xl p-8 md:p-10 flex flex-col justify-center h-full min-h-[280px]" data-testid="card-hub-ecology">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 rounded-xl bg-green-500/20 flex items-center justify-center">
                      <Leaf className="w-5 h-5 text-green-400" />
                    </div>
                    <div className="w-10 h-10 rounded-xl bg-primary/20 flex items-center justify-center">
                      <Heart className="w-5 h-5 text-primary" />
                    </div>
                    <div className="w-10 h-10 rounded-xl bg-amber-500/20 flex items-center justify-center">
                      <ShieldCheck className="w-5 h-5 text-amber-400" />
                    </div>
                  </div>
                  <h3 className="text-xl md:text-2xl font-black text-white mb-2">
                    {hub.ecologyTitle}
                  </h3>
                  <p className="text-white/60 text-sm leading-relaxed">
                    {hub.ecologyDesc}
                  </p>
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        {/* SIMPLE SECTION - TESTIMONIAL + FEATURE */}
        <section className="py-20 md:py-32 px-4 sm:px-6 lg:px-8 bg-muted/30">
          <div className="max-w-7xl mx-auto">
            <Reveal>
              <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black tracking-tight mb-12 md:mb-16" data-testid="text-simple-title">
                {simple.title}
              </h2>
            </Reveal>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-5">
              <Reveal variants={fadeInUp}>
                <div className="bg-[#171717] rounded-2xl p-8 md:p-10 flex flex-col justify-between min-h-[400px]" data-testid="card-testimonial">
                  <p className="text-white text-lg md:text-xl leading-relaxed font-medium">
                    {simple.quote}
                  </p>
                  <div className="flex items-center gap-4 mt-8">
                    <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center">
                      <HomeIcon className="w-5 h-5 text-white/60" />
                    </div>
                    <div>
                      <p className="text-white font-semibold text-sm">{simple.quoteAuthor}</p>
                      <p className="text-white/40 text-xs">Purefy Luxembourg</p>
                    </div>
                  </div>
                </div>
              </Reveal>

              <Reveal variants={fadeInUp} delay={0.1}>
                <div className="relative h-full min-h-[400px] rounded-2xl overflow-hidden" data-testid="card-feature-custom">
                  <img src={cookingImage} alt={simple.featureTitle} className="absolute inset-0 w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-8">
                    <h3 className="text-xl md:text-2xl font-black text-white mb-3">{simple.featureTitle}</h3>
                    <p className="text-white/70 text-sm leading-relaxed">{simple.featureSub}</p>
                  </div>
                </div>
              </Reveal>
            </div>

            {/* Video testimonial */}
            <Reveal variants={fadeInUp} delay={0.2}>
              <div className="mt-4 md:mt-5">
                <div className="rounded-2xl overflow-hidden bg-[#171717]">
                  <div className="p-4 md:p-6">
                    <p className="text-white/50 text-xs uppercase tracking-widest mb-4">{simple.videoTitle}</p>
                    <div className="relative rounded-xl overflow-hidden" style={{ paddingBottom: "56.25%" }} data-testid="video-testimonial">
                      <iframe
                        className="absolute top-0 left-0 w-full h-full"
                        src="https://www.youtube.com/embed/0HTU8yG7ekY"
                        title={simple.videoTitle}
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                      />
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* MILESTONES SECTION */}
        <section className="py-20 md:py-32 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <Reveal>
              <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black tracking-tight text-center mb-12 md:mb-16" data-testid="text-milestones-title">
                {mile.title}
              </h2>
            </Reveal>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-5">
              {[
                { stat: mile.stat1, label: mile.stat1Label, suffix: "/an" },
                { stat: mile.stat2, label: mile.stat2Label, suffix: " ans" },
                { stat: mile.stat3, label: mile.stat3Label, suffix: "" },
                { stat: mile.stat4, label: mile.stat4Label, suffix: "" },
              ].map((item, i) => (
                <Reveal key={i} variants={fadeInUp} delay={i * 0.1}>
                  <Card className="p-6 md:p-8 rounded-2xl text-center h-full" data-testid={`card-milestone-${i}`}>
                    <p className="text-3xl sm:text-4xl md:text-5xl font-black text-primary mb-2">
                      {item.stat}
                    </p>
                    <p className="text-xs sm:text-sm text-muted-foreground">{item.label}</p>
                  </Card>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* SECTORS SECTION */}
        <section className="py-20 md:py-32 px-4 sm:px-6 lg:px-8 bg-[#171717]">
          <div className="max-w-7xl mx-auto">
            <Reveal>
              <div className="text-center mb-12 md:mb-16">
                <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black tracking-tight text-white mb-4" data-testid="text-sectors-title">
                  {sec.title}
                </h2>
                <p className="text-white/60 text-lg max-w-2xl mx-auto">{sec.subtitle}</p>
              </div>
            </Reveal>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-5">
              {[
                { title: sec.residential, desc: sec.residentialDesc, icon: HomeIcon, href: "/secteurs/particuliers", img: residentialImage },
                { title: sec.business, desc: sec.businessDesc, icon: Building2, href: "/secteurs/entreprises", img: cookingImage },
                { title: sec.industrial, desc: sec.industrialDesc, icon: Factory, href: "/secteurs/industries", img: industrialImage },
              ].map((item, i) => (
                <Reveal key={i} variants={fadeInUp} delay={i * 0.1}>
                  <Link href={buildLocalizedPath(item.href, language)}>
                    <div className="relative min-h-[360px] rounded-2xl overflow-hidden cursor-pointer" data-testid={`card-sector-${i}`}>
                      <img src={item.img} alt={item.title} className="absolute inset-0 w-full h-full object-cover" />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
                      <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8">
                        <div className="flex items-center gap-2 mb-3">
                          <item.icon className="w-5 h-5 text-white" />
                          <h3 className="text-xl md:text-2xl font-black text-white">{item.title}</h3>
                        </div>
                        <p className="text-white/70 text-sm mb-4 leading-relaxed">{item.desc}</p>
                        <span className="inline-flex items-center gap-1 text-white text-sm font-semibold">
                          {sec.learnMore}
                          <ArrowRight className="w-4 h-4" />
                        </span>
                      </div>
                    </div>
                  </Link>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ SECTION */}
        <section className="py-20 md:py-32 px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto">
            <Reveal>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight text-center mb-12 md:mb-16" data-testid="text-faq-title">
                {f.title}
              </h2>
            </Reveal>

            <Reveal variants={fadeInUp}>
              <Accordion type="single" collapsible className="w-full space-y-3" data-testid="accordion-faq">
                {[
                  { q: f.q1, a: f.a1 },
                  { q: f.q2, a: f.a2 },
                  { q: f.q3, a: f.a3 },
                  { q: f.q4, a: f.a4 },
                  { q: f.q5, a: f.a5 },
                ].map((item, i) => (
                  <AccordionItem key={i} value={`faq-${i}`} className="border rounded-xl px-6" data-testid={`faq-item-${i}`}>
                    <AccordionTrigger className="text-left font-semibold text-sm md:text-base py-5" data-testid={`faq-trigger-${i}`}>
                      {item.q}
                    </AccordionTrigger>
                    <AccordionContent className="text-muted-foreground text-sm leading-relaxed pb-5" data-testid={`faq-content-${i}`}>
                      {item.a}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </Reveal>
          </div>
        </section>

        {/* CTA SECTION */}
        <Reveal>
          <section className="py-20 md:py-32 px-4 sm:px-6 lg:px-8 bg-muted/30">
            <div className="max-w-4xl mx-auto text-center">
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight mb-6" data-testid="text-cta-title">
                {cta.title}
              </h2>
              <p className="text-lg text-muted-foreground mb-8 leading-relaxed max-w-2xl mx-auto">
                {cta.subtitle}
              </p>
              <Button
                size="lg"
                className="rounded-full px-8"
                asChild
                data-testid="button-cta-contact"
              >
                <Link href={buildLocalizedPath("/contact", language)}>
                  {cta.button}
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Link>
              </Button>
            </div>
          </section>
        </Reveal>

      </main>
      <Footer />
    </div>
  );
}
