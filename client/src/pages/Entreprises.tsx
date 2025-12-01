import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import PartnersLogos from "@/components/PartnersLogos";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Building2, Car, Briefcase, Droplets, CheckCircle2, Award, TrendingDown, Clock, Shield } from "lucide-react";
import technicianSoftenerImage from "@assets/image_1762780518812.webp";
import technicianKitchenImage from "@assets/470001293_1066496768607609_4070253107100969544_n_1762780861995.webp";
import purefyVanImage from "@assets/150935037_182362957020999_7742851986644368259_n_1762780862050.webp";
import carWashImage from "@assets/pexels-pixabay-372810_1762787255082.webp";
import officeWaterImage from "@assets/pexels-cottonbro-4098232_1762787255068.webp";
import Reveal from "@/components/Reveal";
import { fadeInUp } from "@/lib/animations";
import { useTranslation, type Language } from "@/lib/i18n";
import { buildLocalizedPath } from "@/lib/languageRouting";

import { Link } from "wouter";

const pageContent: Record<Language, {
  badge: string;
  heroTitle: string;
  heroP1: string;
  heroP2: string;
  heroButton: string;
  careLabel: string;
  careTitle: string;
  careP1: string;
  careP2: string;
  careP3: string;
  stat1Value: string;
  stat1Label: string;
  stat1Sub: string;
  stat2Value: string;
  stat2Label: string;
  stat2Sub: string;
  stat3Value: string;
  stat3Label: string;
  stat3Sub: string;
  stat4Value: string;
  stat4Label: string;
  stat4Sub: string;
  protectionTitle: string;
  protectionDescription: string;
  savingsTitle: string;
  savingsDescription: string;
  solutionsTitle: string;
  solutionsSubtitle: string;
  horecaTitle: string;
  horecaP1: string;
  horecaP2: string;
  horecaP3: string;
  carwashTitle: string;
  carwashP1: string;
  carwashP2: string;
  carwashP3: string;
  officesTitle: string;
  officesP1: string;
  officesP2: string;
  officesP3: string;
  carWashAlt: string;
  officeAlt: string;
  kitchenAlt: string;
  vanAlt: string;
  serviceLabel: string;
  serviceTitle: string;
  serviceDescription: string;
  interventionTitle: string;
  interventionDescription: string;
  installationTitle: string;
  installationDescription: string;
  guaranteeTitle: string;
  guaranteeDescription: string;
  referencesLabel: string;
  referencesTitle: string;
  referencesSubtitle: string;
  refStat1Value: string;
  refStat1Label: string;
  refStat2Value: string;
  refStat2Label: string;
  refStat3Value: string;
  refStat3Label: string;
  refStat4Value: string;
  refStat4Label: string;
  partnersTitle: string;
  partnersSubtitle: string;
  ctaTitle: string;
  ctaDescription: string;
  ctaButton: string;
}> = {
  fr: {
    badge: "Entreprises",
    heroTitle: "Adoucisseurs d'eau pour entreprises",
    heroP1: "Gérant d'entreprise ? Restaurateur ? Responsable de car-wash ? Améliorez la rentabilité de votre entreprise en réduisant les coûts de réparation et de maintenance tout en améliorant la qualité de vos produits ou services avec nos solutions sur mesure.",
    heroP2: "Que l'eau serve à la consommation ou au nettoyage, elle sera pure et sans calcaire.",
    heroButton: "Demandez votre devis gratuit",
    careLabel: "Aux petits soins",
    careTitle: "Un osmoseur pour une eau plus pure",
    careP1: "Un osmoseur vous fournira une meilleure qualité d'eau. Avec une eau plus pure et au meilleur goût, c'est toute votre entreprise qui bénéficiera d'une solution écologique et économique. Que l'eau serve à la consommation ou au nettoyage, elle sera pure et sans calcaire.",
    careP2: "L'osmoseur de Purefy est fabriqué en interne. Nous centralisons toute la chaîne : de la production à la mise en service en passant par la livraison et l'installation, mais également l'entretien de la machine.",
    careP3: "Nous proposons aux clients des alternatives et possibilités afin de répondre au mieux à leurs attentes et de mettre en exergue la solution optimale. Le tout, jusqu'à -25% d'économies par rapport aux concurrents sur le marché, pour la même gamme de produits.",
    stat1Value: "300+",
    stat1Label: "installations",
    stat1Sub: "au Luxembourg",
    stat2Value: "+1.2M",
    stat2Label: "litres d'eau adoucie",
    stat2Sub: "chaque mois",
    stat3Value: "25%",
    stat3Label: "d'économies",
    stat3Sub: "vs. la concurrence",
    stat4Value: "24/7",
    stat4Label: "support client",
    stat4Sub: "Service réactif",
    protectionTitle: "Protection de vos équipements",
    protectionDescription: "Si vous êtes propriétaire d'un hôtel, d'un restaurant, d'un bureau, d'un magasin ou d'un centre de lavage de voitures, il est important de veiller à ce que votre entreprise dispose de l'adoucisseur d'eau qu'elle mérite.",
    savingsTitle: "Économies à long terme",
    savingsDescription: "Saviez-vous que les problèmes d'eau dure peuvent également affecter vos chaudières, machines à laver et même votre piscine ? Nos solutions innovantes protègent vos équipements contre le dépôt de calcaire.",
    solutionsTitle: "Vos problèmes, nos solutions",
    solutionsSubtitle: "Des solutions adaptées à chaque secteur d'activité au Luxembourg",
    horecaTitle: "HoReCa",
    horecaP1: "Dans le secteur de l'HORECA au Luxembourg, l'eau dure peut causer de nombreux problèmes qui peuvent avoir un impact sur la qualité de votre service et la satisfaction de vos clients.",
    horecaP2: "Les taches difficiles à enlever sur la vaisselle et les verres peuvent être un véritable problème pour votre image de marque, tandis que les appareils ménagers endommagés peuvent entraîner des coûts de réparation importants et une perte de productivité.",
    horecaP3: "De plus, l'eau dure peut affecter la qualité de vos boissons et de vos aliments, ce qui peut déplaire à vos clients.",
    carwashTitle: "Car-Wash",
    carwashP1: "Les centres de lavage de voitures utilisent de l'eau osmosée traitée pour éliminer les résidus de calcaire et de minéraux avant de laver les voitures.",
    carwashP2: "Les taches difficiles à enlever, les appareils ménagers endommagés et les problèmes de peau et de cheveux peuvent tous causer des problèmes dans votre activité.",
    carwashP3: "Purefy propose une solution \"zéro traces\", spécifiquement adaptée au secteur du lavage de voiture et du car-washing.",
    officesTitle: "Bureaux",
    officesP1: "Que vous soyez team café, thé, ou eau minérale, votre espace de travail à Luxembourg-Ville, Kirchberg ou ailleurs au Grand-Duché doit disposer d'une eau pure, claire, et limpide pour vous et vos employés.",
    officesP2: "En plus de prolonger la durée de vie des appareils utilisant de l'eau dans votre bureau, un adoucisseur d'eau peut également vous faire économiser du temps et de l'argent en facilitant le nettoyage.",
    officesP3: "Chez Purefy, nous comprenons plus que quiconque l'importance de disposer d'une eau de qualité dans les espaces de travail.",
    carWashAlt: "Station de lavage automobile utilisant l'eau adoucie Purefy",
    officeAlt: "Espace de travail professionnel avec eau pure Purefy",
    kitchenAlt: "Technicien Purefy intervenant dans une cuisine professionnelle au Luxembourg",
    vanAlt: "Véhicule de service Purefy Luxembourg - intervention rapide",
    serviceLabel: "Service professionnel",
    serviceTitle: "Une équipe dédiée à votre service au Luxembourg",
    serviceDescription: "Notre équipe technique intervient rapidement partout au Grand-Duché pour installer, maintenir et entretenir vos systèmes d'adoucissement et d'osmose inverse.",
    interventionTitle: "Intervention rapide",
    interventionDescription: "Support technique disponible et intervention sous 24h au Luxembourg",
    installationTitle: "Installation professionnelle",
    installationDescription: "Techniciens certifiés avec expertise dans tous types d'installations commerciales",
    guaranteeTitle: "Garantie à vie",
    guaranteeDescription: "Contrat de maintenance avec garantie à vie sur tous nos équipements professionnels",
    referencesLabel: "Nos références",
    referencesTitle: "La confiance des entreprises luxembourgeoises",
    referencesSubtitle: "Purefy participe au traitement et à l'adoucissement de l'eau de nombreuses entreprises au Luxembourg",
    refStat1Value: "300+",
    refStat1Label: "installations au Luxembourg",
    refStat2Value: "50+",
    refStat2Label: "restaurants équipés",
    refStat3Value: "30+",
    refStat3Label: "stations de lavage",
    refStat4Value: "100%",
    refStat4Label: "satisfaction client",
    partnersTitle: "Nos partenaires de confiance",
    partnersSubtitle: "Purefy accompagne de nombreuses entreprises au Luxembourg et en Belgique",
    ctaTitle: "Besoin d'une analyse d'eau ou d'un devis personnalisé ?",
    ctaDescription: "Contactez nos experts Purefy Luxembourg pour une analyse gratuite de votre eau et un devis personnalisé sans engagement. Notre équipe vous accompagne à chaque étape de votre projet professionnel.",
    ctaButton: "Obtenir mon devis gratuit",
  },
  pt: {
    badge: "Empresas",
    heroTitle: "Amaciadores de água para empresas",
    heroP1: "Gerente de empresa? Restaurador? Responsável de car-wash? Melhore a rentabilidade da sua empresa reduzindo custos de reparação e manutenção enquanto melhora a qualidade dos seus produtos ou serviços com as nossas soluções à medida.",
    heroP2: "Quer a água seja para consumo ou limpeza, será pura e sem calcário.",
    heroButton: "Peça o seu orçamento gratuito",
    careLabel: "Cuidado dedicado",
    careTitle: "Um osmótico para água mais pura",
    careP1: "Um osmótico fornecerá melhor qualidade de água. Com água mais pura e de melhor sabor, toda a sua empresa beneficiará de uma solução ecológica e económica. Quer a água seja para consumo ou limpeza, será pura e sem calcário.",
    careP2: "O osmótico da Purefy é fabricado internamente. Centralizamos toda a cadeia: da produção à colocação em serviço, passando pela entrega e instalação, bem como a manutenção da máquina.",
    careP3: "Oferecemos aos clientes alternativas e possibilidades para melhor responder às suas expectativas e destacar a solução ideal. Tudo isto, com até -25% de poupança comparado aos concorrentes no mercado, para a mesma gama de produtos.",
    stat1Value: "300+",
    stat1Label: "instalações",
    stat1Sub: "no Luxemburgo",
    stat2Value: "+1.2M",
    stat2Label: "litros de água amaciada",
    stat2Sub: "todos os meses",
    stat3Value: "25%",
    stat3Label: "de poupanças",
    stat3Sub: "vs. a concorrência",
    stat4Value: "24/7",
    stat4Label: "apoio ao cliente",
    stat4Sub: "Serviço reativo",
    protectionTitle: "Proteção do seu equipamento",
    protectionDescription: "Se é proprietário de um hotel, restaurante, escritório, loja ou centro de lavagem de automóveis, é importante garantir que a sua empresa tem o amaciador de água que merece.",
    savingsTitle: "Poupanças a longo prazo",
    savingsDescription: "Sabia que os problemas de água dura também podem afetar as suas caldeiras, máquinas de lavar e até a sua piscina? As nossas soluções inovadoras protegem o seu equipamento contra depósitos de calcário.",
    solutionsTitle: "Os seus problemas, as nossas soluções",
    solutionsSubtitle: "Soluções adaptadas a cada setor de atividade no Luxemburgo",
    horecaTitle: "HoReCa",
    horecaP1: "No setor HORECA no Luxemburgo, a água dura pode causar muitos problemas que podem ter impacto na qualidade do seu serviço e na satisfação dos seus clientes.",
    horecaP2: "As manchas difíceis de remover na loiça e copos podem ser um verdadeiro problema para a sua imagem de marca, enquanto os eletrodomésticos danificados podem levar a custos de reparação significativos e perda de produtividade.",
    horecaP3: "Além disso, a água dura pode afetar a qualidade das suas bebidas e alimentos, o que pode desagradar aos seus clientes.",
    carwashTitle: "Car-Wash",
    carwashP1: "Os centros de lavagem de automóveis utilizam água osmótica tratada para eliminar resíduos de calcário e minerais antes de lavar os carros.",
    carwashP2: "Manchas difíceis de remover, eletrodomésticos danificados e problemas de pele e cabelo podem todos causar problemas no seu negócio.",
    carwashP3: "A Purefy oferece uma solução \"zero marcas\", especificamente adaptada ao setor de lavagem de automóveis e car-washing.",
    officesTitle: "Escritórios",
    officesP1: "Quer seja da equipa do café, chá ou água mineral, o seu espaço de trabalho na Cidade do Luxemburgo, Kirchberg ou noutro local do Grão-Ducado deve ter água pura, clara e límpida para si e os seus funcionários.",
    officesP2: "Além de prolongar a vida útil dos aparelhos que utilizam água no seu escritório, um amaciador de água também pode poupar tempo e dinheiro facilitando a limpeza.",
    officesP3: "Na Purefy, compreendemos melhor que ninguém a importância de ter água de qualidade nos espaços de trabalho.",
    carWashAlt: "Estação de lavagem automóvel a utilizar água amaciada Purefy",
    officeAlt: "Espaço de trabalho profissional com água pura Purefy",
    kitchenAlt: "Técnico Purefy a intervir numa cozinha profissional no Luxemburgo",
    vanAlt: "Veículo de serviço Purefy Luxemburgo - intervenção rápida",
    serviceLabel: "Serviço profissional",
    serviceTitle: "Uma equipa dedicada ao seu serviço no Luxemburgo",
    serviceDescription: "A nossa equipa técnica intervém rapidamente em todo o Grão-Ducado para instalar, manter e fazer a manutenção dos seus sistemas de amaciamento e osmose inversa.",
    interventionTitle: "Intervenção rápida",
    interventionDescription: "Apoio técnico disponível e intervenção em 24h no Luxemburgo",
    installationTitle: "Instalação profissional",
    installationDescription: "Técnicos certificados com especialização em todos os tipos de instalações comerciais",
    guaranteeTitle: "Garantia vitalícia",
    guaranteeDescription: "Contrato de manutenção com garantia vitalícia em todo o nosso equipamento profissional",
    referencesLabel: "As nossas referências",
    referencesTitle: "A confiança das empresas luxemburguesas",
    referencesSubtitle: "A Purefy participa no tratamento e amaciamento da água de muitas empresas no Luxemburgo",
    refStat1Value: "300+",
    refStat1Label: "instalações no Luxemburgo",
    refStat2Value: "50+",
    refStat2Label: "restaurantes equipados",
    refStat3Value: "30+",
    refStat3Label: "estações de lavagem",
    refStat4Value: "100%",
    refStat4Label: "satisfação do cliente",
    partnersTitle: "Os nossos parceiros de confiança",
    partnersSubtitle: "A Purefy acompanha muitas empresas no Luxemburgo e na Bélgica",
    ctaTitle: "Precisa de uma análise de água ou orçamento personalizado?",
    ctaDescription: "Contacte os nossos especialistas Purefy Luxemburgo para uma análise gratuita da sua água e um orçamento personalizado sem compromisso. A nossa equipa acompanha-o em cada etapa do seu projeto profissional.",
    ctaButton: "Obter o meu orçamento gratuito",
  },
  lb: {
    badge: "Betriber",
    heroTitle: "Enthäerter fir Betriber",
    heroP1: "Betribsgerant? Restaurateur? Car-Wash Responsablen? Verbessert d'Rentabilitéit vun Ärem Betrib andeems Dir Reparatur- a Maintenancekäschte reduzéiert a gläichzäiteg d'Qualitéit vun Äre Produkter oder Servicer mat eise maßgeschneiderte Léisunge verbessert.",
    heroP2: "Ob d'Waasser fir de Konsum oder d'Botzen ass, et wäert reng a kalkfräi sinn.",
    heroButton: "Frot Äre gratis Devis un",
    careLabel: "Bescht Fleeg",
    careTitle: "En Osmoseapparat fir méi propert Waasser",
    careP1: "En Osmoseapparat liwwert Iech eng besser Waasserqualitéit. Mat méi properem Waasser a beschtem Goût profitéiert Äre ganze Betrib vun enger ekologescher an ekonomescher Léisung. Ob d'Waasser fir de Konsum oder d'Botzen ass, et wäert reng a kalkfräi sinn.",
    careP2: "Den Osmoseapparat vu Purefy gëtt intern fabrizéiert. Mir zentraliséieren déi ganz Kette: vun der Produktioun bis zur Inbetribnahm, iwwer d'Liwwerung an d'Installatioun, awer och d'Ënnerhale vun der Maschinn.",
    careP3: "Mir bidden de Cliente Alternativen a Méiglechkeeten, fir beschtméiglech op hir Erwaardungen ze reagéieren an déi optimal Léisung hervierzehiewen. Dat Ganzt, mat bis zu -25% Aspuerunge par rapport zu de Konkurrenten um Maart, fir déiselwecht Produktpalette.",
    stat1Value: "300+",
    stat1Label: "Installatiounen",
    stat1Sub: "zu Lëtzebuerg",
    stat2Value: "+1.2M",
    stat2Label: "Liter enthäert Waasser",
    stat2Sub: "all Mount",
    stat3Value: "25%",
    stat3Label: "Aspuerungen",
    stat3Sub: "vs. d'Konkurrenz",
    stat4Value: "24/7",
    stat4Label: "Client-Support",
    stat4Sub: "Reaktive Service",
    protectionTitle: "Schutz vun Ärem Equipment",
    protectionDescription: "Wann Dir Besëtzer vun engem Hotel, Restaurant, Büro, Geschäft oder Car-Wash sinn, ass et wichteg sécherzestellen, datt Äre Betrib den Enthäerter huet, deen e verdéngt.",
    savingsTitle: "Laangfristeg Aspuerungen",
    savingsDescription: "Wosst Dir, datt Problemer mat haardem Waasser och Är Heizungsanlagen, Wäschmaschinn a souguer Äre Pool affektéiere kënnen? Eis innovativ Léisunge schützen Äert Equipment géint Kalkoflaagerungen.",
    solutionsTitle: "Är Problemer, eis Léisungen",
    solutionsSubtitle: "Léisungen ugepasst un all Branche zu Lëtzebuerg",
    horecaTitle: "HoReCa",
    horecaP1: "Am HORECA-Secteur zu Lëtzebuerg kann haardt Waasser vill Problemer verursaachen, déi d'Qualitéit vun Ärem Service an d'Zefriddenheet vun Äre Cliente beaflosse kënnen.",
    horecaP2: "Schwéier ze entfernende Flecken op Geschier a Glieser kënnen e richtege Problem fir Äert Image sinn, während beschiedegt Haushaltsapparater zu wichtegen Reparaturkäschten an engem Produktivitéitsverloscht féiere kënnen.",
    horecaP3: "Zousätzlech kann haardt Waasser d'Qualitéit vun Äre Gedrénks a Liewensmëttel affektéieren, wat Äre Cliente net gefale kéint.",
    carwashTitle: "Car-Wash",
    carwashP1: "Autowaschzentren benotzen behandelt Osmosewaasser fir Kalk- a Mineralresiduen ze entfernen ier d'Autoen gewäsch ginn.",
    carwashP2: "Schwéier ze entfernende Flecken, beschiedegt Haushaltsapparater an Haut- a Hoerprobemer kënnen all Problemer an Ärem Geschäft verursaachen.",
    carwashP3: "Purefy bitt eng \"Null Spueren\" Léisung, speziell ugepasst un de Car-Wash Secteur.",
    officesTitle: "Büro'en",
    officesP1: "Ob Dir Team Kaffi, Téi oder Mineralwaasser sidd, Äre Büroesraum zu Lëtzebuerg-Stad, Kierchbierg oder soss wou am Groussherzogtum soll properem, kloer a reng Waasser fir Iech an Är Mataarbechter hunn.",
    officesP2: "Niewent der Verlängerung vun der Liewensdauer vun Apparater déi Waasser an Ärem Büro benotzen, kann en Enthäerter och Zäit a Suen spueren andeems d'Botzen erliichtert gëtt.",
    officesP3: "Bei Purefy verstoe mir besser wéi jiddereen d'Wichtegkeet vu Qualitéitswaasser an Aarbechtsraim.",
    carWashAlt: "Autowaschstatioun déi Purefy enthäert Waasser benotzt",
    officeAlt: "Professionellen Aarbechtsraum mat Purefy rengem Waasser",
    kitchenAlt: "Purefy Techniker bei der Interventioun an enger professioneller Kichen zu Lëtzebuerg",
    vanAlt: "Purefy Lëtzebuerg Service Gefier - séier Interventioun",
    serviceLabel: "Professionelle Service",
    serviceTitle: "Eng Equipe engagéiert fir Äre Service zu Lëtzebuerg",
    serviceDescription: "Eist technescht Team intervenéiert séier iwwerall am Groussherzogtum fir Är Enthäertungs- an Osmosesystemer z'installéieren, z'ënnerhalen an ze waarden.",
    interventionTitle: "Séier Interventioun",
    interventionDescription: "Technesche Support verfügbar an Interventioun bannent 24h zu Lëtzebuerg",
    installationTitle: "Professionell Installatioun",
    installationDescription: "Zertifiéiert Technikere mat Expertise fir all Aart vun kommerziellen Installatiounen",
    guaranteeTitle: "Lieewenslaang Garantie",
    guaranteeDescription: "Maintenancevertrag mat lieewenslanger Garantie op all eise professionellen Equipment",
    referencesLabel: "Eis Referenzen",
    referencesTitle: "D'Vertraue vu Lëtzebuerger Betriber",
    referencesSubtitle: "Purefy hëlleft beim Waasserbehandlung an Enthäertung vu ville Betriber zu Lëtzebuerg",
    refStat1Value: "300+",
    refStat1Label: "Installatiounen zu Lëtzebuerg",
    refStat2Value: "50+",
    refStat2Label: "equipéiert Restauranten",
    refStat3Value: "30+",
    refStat3Label: "Waschstatiounen",
    refStat4Value: "100%",
    refStat4Label: "Clientszefriddenheet",
    partnersTitle: "Eis Vertrauenspartner",
    partnersSubtitle: "Purefy begleet vill Betriber zu Lëtzebuerg an an der Belsch",
    ctaTitle: "Braucht Dir eng Waasseranalyse oder e personaliséierten Devis?",
    ctaDescription: "Kontaktéiert eis Purefy Lëtzebuerg Experten fir eng gratis Analyse vun Ärem Waasser an e personaliséierten Devis ouni Verpflichtung. Eist Team begleet Iech bei all Schrëtt vun Ärem professionelle Projet.",
    ctaButton: "Mäi gratis Devis kréien",
  },
};

export default function Entreprises() {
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
            style={{ backgroundImage: `url(${technicianSoftenerImage})` }}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-background/95 via-background/85 to-background/40" />
          
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32">
            <div className="max-w-2xl">
              <Badge className="mb-4 text-xs uppercase tracking-wide">
                {c.badge}
              </Badge>
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6" data-testid="text-hero-title">
                {c.heroTitle}
              </h1>
              <p className="text-lg md:text-xl text-muted-foreground leading-relaxed mb-8" data-testid="text-hero-subtitle">
                {c.heroP1}
              </p>
              <p className="text-lg text-muted-foreground mb-8">
                {c.heroP2}
              </p>
              <Button size="lg" asChild data-testid="button-hero-quote">
                <Link href={buildLocalizedPath("/contact", language)}>{c.heroButton}</Link>
              </Button>
            </div>
          </div>
          </div>
        </Reveal>

        <section className="py-20 md:py-32 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <Reveal variants={fadeInUp}>
                <div>
                <p className="text-primary text-sm font-semibold uppercase tracking-wide mb-4">
                  {c.careLabel}
                </p>
                <h2 className="text-3xl md:text-4xl font-bold mb-6">
                  {c.careTitle}
                </h2>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  {c.careP1}
                </p>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  {c.careP2}
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  {c.careP3}
                </p>
                </div>
              </Reveal>

              <div className="grid grid-cols-2 gap-4 sm:gap-6">
                <Reveal delay={0.1} variants={fadeInUp} className="h-full">
                  <Card className="p-4 sm:p-6 h-full bg-primary text-primary-foreground">
                  <div className="text-2xl sm:text-3xl md:text-4xl font-bold mb-2">{c.stat1Value}</div>
                  <p className="text-xs sm:text-sm opacity-90">{c.stat1Label}</p>
                  <p className="text-xs mt-2 opacity-75 hidden sm:block">
                    {c.stat1Sub}
                  </p>
                </Card>
                </Reveal>
                <Reveal delay={0.2} variants={fadeInUp} className="h-full">
                  <Card className="p-4 sm:p-6 h-full">
                  <div className="text-2xl sm:text-3xl md:text-4xl font-bold text-primary mb-2">{c.stat2Value}</div>
                  <p className="text-xs sm:text-sm text-muted-foreground">{c.stat2Label}</p>
                  <p className="text-xs mt-2 text-muted-foreground hidden sm:block">
                    {c.stat2Sub}
                  </p>
                </Card>
                </Reveal>
                <Reveal delay={0.3} variants={fadeInUp} className="h-full">
                  <Card className="p-4 sm:p-6 h-full">
                  <div className="text-2xl sm:text-3xl md:text-4xl font-bold text-primary mb-2">{c.stat3Value}</div>
                  <p className="text-xs sm:text-sm text-muted-foreground">{c.stat3Label}</p>
                  <p className="text-xs mt-2 text-muted-foreground hidden sm:block">
                    {c.stat3Sub}
                  </p>
                </Card>
                </Reveal>
                <Reveal delay={0.4} variants={fadeInUp} className="h-full">
                  <Card className="p-4 sm:p-6 h-full bg-accent/30">
                  <div className="text-2xl sm:text-3xl md:text-4xl font-bold text-primary mb-2">{c.stat4Value}</div>
                  <p className="text-xs sm:text-sm text-muted-foreground">{c.stat4Label}</p>
                  <p className="text-xs mt-2 text-muted-foreground hidden sm:block">
                    {c.stat4Sub}
                  </p>
                </Card>
                </Reveal>
              </div>
            </div>

            <Reveal delay={0.1} variants={fadeInUp}>
              <div className="mt-16 p-8 bg-muted/30 rounded-lg">
              <div className="grid md:grid-cols-2 gap-8">
                <div className="flex gap-4">
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                      <Shield className="w-6 h-6 text-primary" />
                    </div>
                  </div>
                  <div>
                    <h3 className="font-semibold mb-2">{c.protectionTitle}</h3>
                    <p className="text-sm text-muted-foreground">
                      {c.protectionDescription}
                    </p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                      <TrendingDown className="w-6 h-6 text-primary" />
                    </div>
                  </div>
                  <div>
                    <h3 className="font-semibold mb-2">{c.savingsTitle}</h3>
                    <p className="text-sm text-muted-foreground">
                      {c.savingsDescription}
                    </p>
                  </div>
                </div>
              </div>
              </div>
            </Reveal>
          </div>
        </section>

        <section className="py-20 md:py-32 px-4 sm:px-6 lg:px-8 bg-muted/30">
          <div className="max-w-7xl mx-auto">
            <Reveal variants={fadeInUp}>
              <div className="text-center mb-16">
                <h2 className="text-3xl md:text-4xl font-bold mb-6">
                  {c.solutionsTitle}
                </h2>
                <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
                  {c.solutionsSubtitle}
                </p>
              </div>
            </Reveal>

            <div className="grid lg:grid-cols-3 gap-8 mb-16">
              <Reveal delay={0.1} variants={fadeInUp} className="h-full">
                <Card className="p-10 h-full hover-elevate">
                <div className="mb-6">
                  <div className="w-16 h-16 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                    <Building2 className="w-8 h-8 text-primary" />
                  </div>
                  <h3 className="text-2xl font-bold mb-4">{c.horecaTitle}</h3>
                </div>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  {c.horecaP1}
                </p>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  {c.horecaP2}
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  {c.horecaP3}
                </p>
              </Card>
              </Reveal>

              <Reveal delay={0.2} variants={fadeInUp} className="h-full">
                <Card className="p-10 h-full hover-elevate">
                <div className="mb-6">
                  <div className="w-16 h-16 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                    <Car className="w-8 h-8 text-primary" />
                  </div>
                  <h3 className="text-2xl font-bold mb-4">{c.carwashTitle}</h3>
                </div>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  {c.carwashP1}
                </p>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  {c.carwashP2}
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  {c.carwashP3}
                </p>
              </Card>
              </Reveal>

              <Reveal delay={0.3} variants={fadeInUp} className="h-full">
                <Card className="p-10 h-full hover-elevate">
                <div className="mb-6">
                  <div className="w-16 h-16 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                    <Briefcase className="w-8 h-8 text-primary" />
                  </div>
                  <h3 className="text-2xl font-bold mb-4">{c.officesTitle}</h3>
                </div>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  {c.officesP1}
                </p>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  {c.officesP2}
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  {c.officesP3}
                </p>
              </Card>
              </Reveal>
            </div>

            <div className="mt-16 grid lg:grid-cols-2 gap-8">
              <Reveal delay={0.1} variants={fadeInUp}>
                <div className="rounded-lg overflow-hidden shadow-lg">
                <img 
                  src={carWashImage} 
                  alt={c.carWashAlt}
                  className="w-full h-[400px] object-cover"
                  loading="lazy"
                />
                </div>
              </Reveal>
              <Reveal delay={0.2} variants={fadeInUp}>
                <div className="rounded-lg overflow-hidden shadow-lg">
                <img 
                  src={officeWaterImage} 
                  alt={c.officeAlt}
                  className="w-full h-[400px] object-cover"
                  loading="lazy"
                />
                </div>
              </Reveal>
            </div>

            <Reveal delay={0.3} variants={fadeInUp}>
              <div className="mt-8 rounded-lg overflow-hidden shadow-lg">
              <img 
                src={technicianKitchenImage} 
                alt={c.kitchenAlt}
                className="w-full h-auto object-cover"
              />
              </div>
            </Reveal>
          </div>
        </section>

        <section className="py-20 md:py-32 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <Reveal variants={fadeInUp}>
                <div className="rounded-lg overflow-hidden shadow-lg">
                <img 
                  src={purefyVanImage} 
                  alt={c.vanAlt}
                  className="w-full h-full object-cover"
                />
                </div>
              </Reveal>

              <Reveal delay={0.1} variants={fadeInUp}>
                <div>
                <p className="text-primary text-sm font-semibold uppercase tracking-wide mb-4">
                  {c.serviceLabel}
                </p>
                <h2 className="text-3xl md:text-4xl font-bold mb-6">
                  {c.serviceTitle}
                </h2>
                <p className="text-muted-foreground leading-relaxed mb-8">
                  {c.serviceDescription}
                </p>

                <div className="space-y-6">
                  <div className="flex gap-4">
                    <div className="flex-shrink-0">
                      <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                        <Clock className="w-6 h-6 text-primary" />
                      </div>
                    </div>
                    <div>
                      <h3 className="font-semibold mb-2">{c.interventionTitle}</h3>
                      <p className="text-muted-foreground">
                        {c.interventionDescription}
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <div className="flex-shrink-0">
                      <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                        <CheckCircle2 className="w-6 h-6 text-primary" />
                      </div>
                    </div>
                    <div>
                      <h3 className="font-semibold mb-2">{c.installationTitle}</h3>
                      <p className="text-muted-foreground">
                        {c.installationDescription}
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <div className="flex-shrink-0">
                      <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                        <Award className="w-6 h-6 text-primary" />
                      </div>
                    </div>
                    <div>
                      <h3 className="font-semibold mb-2">{c.guaranteeTitle}</h3>
                      <p className="text-muted-foreground">
                        {c.guaranteeDescription}
                      </p>
                    </div>
                  </div>
                </div>
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        <section className="py-20 md:py-32 px-4 sm:px-6 lg:px-8 bg-muted/30">
          <div className="max-w-7xl mx-auto">
            <Reveal variants={fadeInUp}>
              <div className="text-center mb-16">
              <p className="text-primary text-sm font-semibold uppercase tracking-wide mb-4">
                {c.referencesLabel}
              </p>
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                {c.referencesTitle}
              </h2>
              <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
                {c.referencesSubtitle}
              </p>
              </div>
            </Reveal>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              <Reveal delay={0.1} variants={fadeInUp}>
                <Card className="p-8 text-center">
                <div className="text-4xl font-bold text-primary mb-2">{c.refStat1Value}</div>
                <p className="text-sm text-muted-foreground">{c.refStat1Label}</p>
              </Card>
              </Reveal>
              <Reveal delay={0.2} variants={fadeInUp}>
                <Card className="p-8 text-center">
                <div className="text-4xl font-bold text-primary mb-2">{c.refStat2Value}</div>
                <p className="text-sm text-muted-foreground">{c.refStat2Label}</p>
              </Card>
              </Reveal>
              <Reveal delay={0.3} variants={fadeInUp}>
                <Card className="p-8 text-center">
                <div className="text-4xl font-bold text-primary mb-2">{c.refStat3Value}</div>
                <p className="text-sm text-muted-foreground">{c.refStat3Label}</p>
              </Card>
              </Reveal>
              <Reveal delay={0.4} variants={fadeInUp}>
                <Card className="p-8 text-center">
                <div className="text-4xl font-bold text-primary mb-2">{c.refStat4Value}</div>
                <p className="text-sm text-muted-foreground">{c.refStat4Label}</p>
              </Card>
              </Reveal>
            </div>
          </div>
        </section>

        <PartnersLogos 
          title={c.partnersTitle}
          subtitle={c.partnersSubtitle}
        />

        <section className="py-20 md:py-32 px-4 sm:px-6 lg:px-8">
          <Reveal variants={fadeInUp}>
            <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              {c.ctaTitle}
            </h2>
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              {c.ctaDescription}
            </p>
            <Button size="lg" asChild data-testid="button-cta-quote">
              <Link href={buildLocalizedPath("/contact", language)}>{c.ctaButton}</Link>
            </Button>
            </div>
          </Reveal>
        </section>
      </main>
      <Footer />
    </div>
  );
}
