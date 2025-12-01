import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Home, Droplets, Heart, Wallet, Shield, TrendingDown, Sparkles, Users } from "lucide-react";
import happyFamilyImage from "@assets/pexels-mart-production-7415122_1762777364339.webp";
import waterGlassImage from "@assets/pexels-mikhail-nilov-6933132_1762777364339.webp";
import familyKitchenImage from "@assets/pexels-rdne-5593640_1762777364339.webp";
import handWashingImage from "@assets/pexels-ketut-subiyanto-4474058_1762777364340.webp";
import childFishImage from "@assets/pexels-mart-production-8434582_1762777364340.webp";
import Reveal from "@/components/Reveal";
import { fadeInUp } from "@/lib/animations";
import { useTranslation, type Language } from "@/lib/i18n";
import { buildLocalizedPath } from "@/lib/languageRouting";

import { Link } from "wouter";

const pageContent: Record<Language, {
  badge: string;
  heroTitle: string;
  heroDescription: string;
  heroButton: string;
  careLabel: string;
  careTitle: string;
  careP1: string;
  careP2: string;
  careP3: string;
  careButton: string;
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
  waterAlt: string;
  healthierLabel: string;
  healthierTitle: string;
  healthierP1: string;
  healthierP2: string;
  stat5Value: string;
  stat5Title: string;
  stat5Description: string;
  stat6Value: string;
  stat6Title: string;
  stat6Description: string;
  stat7Value: string;
  stat7Title: string;
  stat7Description: string;
  stat8Value: string;
  stat8Title: string;
  stat8Description: string;
  familyAlt: string;
  familyTitle: string;
  familyP1: string;
  familyP2: string;
  benefitsTitle: string;
  benefitsSubtitle: string;
  skinTitle: string;
  skinDescription: string;
  savingsTitle: string;
  savingsDescription: string;
  protectionTitle: string;
  protectionDescription: string;
  laundryTitle: string;
  laundryDescription: string;
  serviceTitle: string;
  serviceDescription: string;
  guaranteeTitle: string;
  guaranteeDescription: string;
  handAlt: string;
  hygieneTitle: string;
  hygieneDescription: string;
  childAlt: string;
  pureTitle: string;
  pureDescription: string;
  ctaTitle: string;
  ctaP1: string;
  ctaP2: string;
  ctaButton: string;
}> = {
  fr: {
    badge: "Particuliers",
    heroTitle: "Une eau pure à l'infini pour toute la famille",
    heroDescription: "Au Luxembourg, l'eau dure peut causer divers problèmes dans votre maison et peut également rendre vos cheveux et votre peau rêches et ternes. Protégez vos appareils ménagers, vos tuyauteries, votre peau... votre foyer au grand complet !",
    heroButton: "Demandez votre devis gratuit",
    careLabel: "Aux petits soins",
    careTitle: "Confiez votre traitement de l'eau à Purefy Luxembourg",
    careP1: "Chez Purefy Luxembourg, nous comprenons que les problèmes liés à l'eau dure peuvent être sources de stress pour votre maison et le bien-être de votre famille.",
    careP2: "C'est pourquoi nous avons développé une gamme d'adoucisseurs d'eau de qualité supérieure pour vous aider à résoudre ces problèmes de manière efficace et durable.",
    careP3: "En choisissant Purefy Luxembourg, vous bénéficiez d'un produit de qualité supérieure, d'une installation professionnelle et d'un service client dédié pour vous aider à trouver la solution adaptée aux besoins de votre famille.",
    careButton: "Demander un devis gratuit",
    stat1Value: "+2000",
    stat1Label: "familles luxembourgeoises",
    stat1Sub: "Faites confiance à l'expérience de milliers de familles satisfaites",
    stat2Value: "+3M",
    stat2Label: "de litres d'eau adoucie",
    stat2Sub: "Une eau pure au quotidien pour votre famille",
    stat3Value: "100%",
    stat3Label: "satisfaction client",
    stat3Sub: "Notre priorité : votre bien-être familial",
    stat4Value: "À vie",
    stat4Label: "garantie incluse",
    stat4Sub: "Tranquillité d'esprit garantie",
    waterAlt: "Eau pure avec citron",
    healthierLabel: "Une eau plus saine",
    healthierTitle: "Faire disparaître le calcaire grâce à un adoucisseur d'eau",
    healthierP1: "Au Luxembourg, le calcaire est un problème auquel de nombreuses familles sont confrontées. Découvrez son impact sur votre quotidien et comment Purefy peut vous aider.",
    healthierP2: "Une eau douce et pure pour toute la famille, c'est la garantie d'un quotidien plus sain, d'économies substantielles et d'un confort incomparable.",
    stat5Value: "15%",
    stat5Title: "de dépenses énergétiques",
    stat5Description: "C'est le pourcentage moyen que consomment vos électroménagers en plus par mois, à cause du calcaire. L'eau calcaire met plus longtemps à chauffer.",
    stat6Value: "3x",
    stat6Title: "plus de produits nettoyants",
    stat6Description: "Pour une même surface lavable, le calcaire vous fera utiliser trois fois plus de produits ménagers. Avec l'eau douce, vos produits deviennent plus efficaces.",
    stat7Value: "120",
    stat7Title: "bouteilles en plastique",
    stat7Description: "C'est le nombre de bouteilles d'eau consommées par personne par an au Luxembourg. Pour une famille de 4, ça fait 14 kilos de plastique par an !",
    stat8Value: "85%",
    stat8Title: "des problèmes de machines",
    stat8Description: "...sont causés par le calcaire au Luxembourg. Du lave-vaisselle à la machine à café, ils subissent tous une durée de vie diminuée.",
    familyAlt: "Famille utilisant l'eau du robinet",
    familyTitle: "Une eau pure pour toute la famille, au quotidien",
    familyP1: "De la cuisine à la salle de bain, profitez d'une eau douce et pure dans toute votre maison. Vos enfants méritent ce qu'il y a de mieux pour leur santé et leur bien-être.",
    familyP2: "Avec Purefy, transformez l'eau de votre robinet en une source de bien-être quotidien pour toute la famille. Plus besoin d'acheter des bouteilles d'eau en plastique !",
    benefitsTitle: "Les bénéfices d'un adoucisseur Purefy pour votre famille",
    benefitsSubtitle: "Améliorez le quotidien de toute votre famille avec une eau douce et pure",
    skinTitle: "Peau et cheveux doux",
    skinDescription: "Dites adieu aux démangeaisons et à la peau sèche. Vos enfants et toute la famille profiteront d'une eau douce qui respecte la peau et les cheveux.",
    savingsTitle: "Économies familiales",
    savingsDescription: "Réduisez jusqu'à 650€ par an sur l'énergie, les produits d'entretien et la maintenance. Un investissement rentable pour votre budget familial.",
    protectionTitle: "Protection de votre maison",
    protectionDescription: "Protégez vos canalisations, chauffe-eau et tous vos appareils contre le tartre. Prolongez la durée de vie de votre équipement.",
    laundryTitle: "Linge éclatant",
    laundryDescription: "Les vêtements de toute la famille restent doux et éclatants. Utilisez moins de lessive et d'adoucissant.",
    serviceTitle: "Service local luxembourgeois",
    serviceDescription: "Nos techniciens luxembourgeois certifiés interviennent rapidement. Un service de proximité pour votre tranquillité d'esprit.",
    guaranteeTitle: "Garantie à vie",
    guaranteeDescription: "Profitez d'une tranquillité d'esprit totale avec notre garantie à vie sur tous nos adoucisseurs d'eau. Pour votre famille, pour longtemps.",
    handAlt: "Lavage de mains avec eau douce",
    hygieneTitle: "Hygiène et douceur",
    hygieneDescription: "Une eau douce pour le bien-être de toute la famille au quotidien",
    childAlt: "Enfant avec eau pure",
    pureTitle: "Eau pure et saine",
    pureDescription: "Pour le bonheur et la santé de vos enfants",
    ctaTitle: "Prêt à offrir une eau pure à votre famille ?",
    ctaP1: "Rejoignez les milliers de familles luxembourgeoises qui ont fait confiance à Purefy.",
    ctaP2: "Demandez votre devis personnalisé gratuit et sans engagement. Notre équipe locale vous contactera dans les 24 heures.",
    ctaButton: "Obtenir mon devis gratuit",
  },
  pt: {
    badge: "Particulares",
    heroTitle: "Água pura infinita para toda a família",
    heroDescription: "No Luxemburgo, a água dura pode causar vários problemas na sua casa e também pode deixar o seu cabelo e pele ásperos e baços. Proteja os seus eletrodomésticos, canalizações, pele... todo o seu lar!",
    heroButton: "Peça o seu orçamento gratuito",
    careLabel: "Cuidado dedicado",
    careTitle: "Confie o tratamento da sua água à Purefy Luxemburgo",
    careP1: "Na Purefy Luxemburgo, compreendemos que os problemas relacionados com água dura podem ser fonte de stress para a sua casa e o bem-estar da sua família.",
    careP2: "Por isso desenvolvemos uma gama de amaciadores de água de qualidade superior para ajudá-lo a resolver estes problemas de forma eficaz e duradoura.",
    careP3: "Ao escolher a Purefy Luxemburgo, beneficia de um produto de qualidade superior, instalação profissional e serviço ao cliente dedicado para ajudá-lo a encontrar a solução adaptada às necessidades da sua família.",
    careButton: "Pedir orçamento gratuito",
    stat1Value: "+2000",
    stat1Label: "famílias luxemburguesas",
    stat1Sub: "Confie na experiência de milhares de famílias satisfeitas",
    stat2Value: "+3M",
    stat2Label: "de litros de água amaciada",
    stat2Sub: "Água pura diariamente para a sua família",
    stat3Value: "100%",
    stat3Label: "satisfação do cliente",
    stat3Sub: "A nossa prioridade: o bem-estar da sua família",
    stat4Value: "Vitalícia",
    stat4Label: "garantia incluída",
    stat4Sub: "Tranquilidade garantida",
    waterAlt: "Água pura com limão",
    healthierLabel: "Água mais saudável",
    healthierTitle: "Eliminar o calcário com um amaciador de água",
    healthierP1: "No Luxemburgo, o calcário é um problema que muitas famílias enfrentam. Descubra o seu impacto no seu dia a dia e como a Purefy pode ajudá-lo.",
    healthierP2: "Água macia e pura para toda a família é a garantia de um dia a dia mais saudável, poupanças substanciais e conforto incomparável.",
    stat5Value: "15%",
    stat5Title: "de despesas energéticas",
    stat5Description: "É a percentagem média que os seus eletrodomésticos consomem a mais por mês, devido ao calcário. A água calcária demora mais tempo a aquecer.",
    stat6Value: "3x",
    stat6Title: "mais produtos de limpeza",
    stat6Description: "Para a mesma superfície lavável, o calcário fará com que use três vezes mais produtos domésticos. Com água macia, os seus produtos tornam-se mais eficazes.",
    stat7Value: "120",
    stat7Title: "garrafas de plástico",
    stat7Description: "É o número de garrafas de água consumidas por pessoa por ano no Luxemburgo. Para uma família de 4, são 14 quilos de plástico por ano!",
    stat8Value: "85%",
    stat8Title: "dos problemas das máquinas",
    stat8Description: "...são causados pelo calcário no Luxemburgo. Da máquina de lavar loiça à máquina de café, todos sofrem uma vida útil reduzida.",
    familyAlt: "Família a utilizar água da torneira",
    familyTitle: "Água pura para toda a família, diariamente",
    familyP1: "Da cozinha à casa de banho, desfrute de água macia e pura em toda a sua casa. Os seus filhos merecem o melhor para a sua saúde e bem-estar.",
    familyP2: "Com a Purefy, transforme a água da sua torneira numa fonte de bem-estar diário para toda a família. Sem necessidade de comprar garrafas de água de plástico!",
    benefitsTitle: "Os benefícios de um amaciador Purefy para a sua família",
    benefitsSubtitle: "Melhore o dia a dia de toda a sua família com água macia e pura",
    skinTitle: "Pele e cabelo macios",
    skinDescription: "Diga adeus à comichão e à pele seca. Os seus filhos e toda a família vão desfrutar de água macia que respeita a pele e o cabelo.",
    savingsTitle: "Poupanças familiares",
    savingsDescription: "Reduza até 650€ por ano em energia, produtos de manutenção e manutenção. Um investimento rentável para o orçamento familiar.",
    protectionTitle: "Proteção da sua casa",
    protectionDescription: "Proteja as suas canalizações, esquentador e todos os seus aparelhos contra o calcário. Prolongue a vida útil do seu equipamento.",
    laundryTitle: "Roupa brilhante",
    laundryDescription: "A roupa de toda a família fica macia e brilhante. Use menos detergente e amaciador.",
    serviceTitle: "Serviço local luxemburguês",
    serviceDescription: "Os nossos técnicos luxemburgueses certificados intervêm rapidamente. Um serviço de proximidade para a sua tranquilidade.",
    guaranteeTitle: "Garantia vitalícia",
    guaranteeDescription: "Desfrute de total tranquilidade com a nossa garantia vitalícia em todos os nossos amaciadores de água. Para a sua família, por muito tempo.",
    handAlt: "Lavagem de mãos com água macia",
    hygieneTitle: "Higiene e suavidade",
    hygieneDescription: "Água macia para o bem-estar de toda a família diariamente",
    childAlt: "Criança com água pura",
    pureTitle: "Água pura e saudável",
    pureDescription: "Para a felicidade e saúde dos seus filhos",
    ctaTitle: "Pronto para oferecer água pura à sua família?",
    ctaP1: "Junte-se às milhares de famílias luxemburguesas que confiaram na Purefy.",
    ctaP2: "Peça o seu orçamento personalizado gratuito e sem compromisso. A nossa equipa local contactá-lo-á em 24 horas.",
    ctaButton: "Obter o meu orçamento gratuito",
  },
  lb: {
    badge: "Privatleit",
    heroTitle: "Ouni Enn propert Waasser fir déi ganz Famill",
    heroDescription: "Zu Lëtzebuerg kann haardt Waasser verschidde Problemer an Ärer Wunneng verursaachen a kann och Är Hoer an Är Haut rau a glanzlos maachen. Schützt Är Haushaltsapparater, Är Leitungen, Är Haut... Ären ganzen Stot!",
    heroButton: "Frot Äre gratis Devis un",
    careLabel: "Bescht Fleeg",
    careTitle: "Vertraut Är Waasserbehandlung Purefy Lëtzebuerg un",
    careP1: "Bei Purefy Lëtzebuerg verstoe mir, datt Problemer mat haardem Waasser Stress fir Äert Doheem an d'Wuelbefannen vun Ärer Famill kënne sinn.",
    careP2: "Dofir hu mir eng Palette vun héichwäertegen Enthäerter entwéckelt, fir Iech ze hëllefen, dës Problemer effektiv an dauerhaft ze léisen.",
    careP3: "Wann Dir Purefy Lëtzebuerg wielt, profitéiert Dir vun engem héichwäertege Produkt, enger professioneller Installatioun an engem engagéierten Client-Service, fir Iech ze hëllefen, déi Léisung ze fannen, déi un d'Besoinen vun Ärer Famill ugepasst ass.",
    careButton: "Gratis Devis ufroen",
    stat1Value: "+2000",
    stat1Label: "Lëtzebuerger Famillen",
    stat1Sub: "Vertraut der Erfarung vun dausende zefriddene Famillen",
    stat2Value: "+3M",
    stat2Label: "Liter enthäert Waasser",
    stat2Sub: "Propert Waasser all Dag fir Är Famill",
    stat3Value: "100%",
    stat3Label: "Clientszefriddenheet",
    stat3Sub: "Eis Prioritéit: d'Wuelbefannen vun Ärer Famill",
    stat4Value: "A Liewen",
    stat4Label: "Garantie abegraff",
    stat4Sub: "Garantéiert Gemietsrou",
    waterAlt: "Propert Waasser mat Zitroun",
    healthierLabel: "Méi gesond Waasser",
    healthierTitle: "De Kalk verschwanne loossen mat engem Enthäerter",
    healthierP1: "Zu Lëtzebuerg ass de Kalk e Problem, mat deem vill Famillen konfrontéiert sinn. Entdeckt säin Impakt op Ären Alldag a wéi Purefy Iech hëllefe kann.",
    healthierP2: "Weeche a propert Waasser fir déi ganz Famill ass d'Garantie fir e méi gesonden Alldag, substantiell Aspuerungen an onvergläichleche Komfort.",
    stat5Value: "15%",
    stat5Title: "méi Energiekäschten",
    stat5Description: "Dat ass de Moyenne Prozentsaz, deen Är Haushaltsapparater all Mount méi verbrauchen, wéinst dem Kalk. Kalkwaasser brauch méi laang fir ze hëtzen.",
    stat6Value: "3x",
    stat6Title: "méi Botzprodukter",
    stat6Description: "Fir déiselwecht Fläch fir ze botzen, mécht de Kalk, datt Dir dräimol méi Haushaltsprodukter benotzt. Mat weechem Waasser gi Produkte méi effektiv.",
    stat7Value: "120",
    stat7Title: "Plastikflaschen",
    stat7Description: "Dat ass d'Zuel u Waasserflaschen déi pro Persoun pro Joer zu Lëtzebuerg verbraucht ginn. Fir eng Famill vun 4, sinn dat 14 Kilo Plastik d'Joer!",
    stat8Value: "85%",
    stat8Title: "vun de Maschinneproblemer",
    stat8Description: "...ginn duerch de Kalk zu Lëtzebuerg verursaacht. Vum Ofwäschmaschinn bis zur Kaffimaschinn, si leiden all ënner enger reduzéierter Liewensdauer.",
    familyAlt: "Famill déi Krunn-Waasser benotzt",
    familyTitle: "Propert Waasser fir déi ganz Famill, all Dag",
    familyP1: "Vun der Kichen bis zum Buedzëmmer, genéisst weeche a propert Waasser an Ärer ganzer Wunneng. Är Kanner verdéngen dat Bescht fir hir Gesondheet an hire Wuelbefannen.",
    familyP2: "Mat Purefy, transforméiert d'Waasser vun Ärem Krunn an eng Quell vun deeglechem Wuelbefannen fir déi ganz Famill. Keng Plastiksflaschen méi kafen!",
    benefitsTitle: "D'Virdeeler vun engem Purefy Enthäerter fir Är Famill",
    benefitsSubtitle: "Verbessert den Alldag vun Ärer ganzer Famill mat weechem a properem Waasser",
    skinTitle: "Weech Haut an Hoer",
    skinDescription: "Sot Äddi zu Juckreiz an dréchener Haut. Är Kanner an déi ganz Famill genéissen weeche Waasser, dat d'Haut an d'Hoer respektéiert.",
    savingsTitle: "Familljeaspuerungen",
    savingsDescription: "Spuert bis zu 650€ d'Joer bei Energie, Ënnerhaltsprodukter a Maintenance. Eng rentabel Investitioun fir Äre Familljëbudget.",
    protectionTitle: "Schutz vun Ärer Wunneng",
    protectionDescription: "Schützt Är Leitungen, Warmwaasserberedder an all Är Apparater géint de Kalk. Verlängert d'Liewensdauer vun Ärem Equipment.",
    laundryTitle: "Strahlend Wäsch",
    laundryDescription: "D'Kleeder vun der ganzer Famill bleiwen weech a stralen. Benotzt manner Wäschmëttel an Weichspüler.",
    serviceTitle: "Lokale Lëtzebuerger Service",
    serviceDescription: "Eis zertifiéiert Lëtzebuerger Technikeren intervenéiere séier. E Proximity-Service fir Är Gemietsrou.",
    guaranteeTitle: "Lieewenslaang Garantie",
    guaranteeDescription: "Genéisst total Gemietsrou mat eiser lieewenslanger Garantie op all eisen Enthäerter. Fir Är Famill, fir laang.",
    handAlt: "Hänn wäsche mat weechem Waasser",
    hygieneTitle: "Hygiène a Zärtheet",
    hygieneDescription: "Weeche Waasser fir d'Wuelbefannen vun der ganzer Famill all Dag",
    childAlt: "Kand mat properem Waasser",
    pureTitle: "Propert a gesond Waasser",
    pureDescription: "Fir d'Gléck an d'Gesondheet vun Äre Kanner",
    ctaTitle: "Prett fir Ärer Famill propert Waasser ze bidden?",
    ctaP1: "Schléisst Iech den dausende Lëtzebuerger Famillen un, déi Purefy vertraut hunn.",
    ctaP2: "Frot Äre personaliséierte gratis Devis ouni Verpflichtung un. Eist lokalt Team kontaktéiert Iech bannent 24 Stonnen.",
    ctaButton: "Mäi gratis Devis kréien",
  },
};

export default function Particuliers() {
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
            style={{ backgroundImage: `url(${happyFamilyImage})` }}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-background/95 via-background/85 to-background/40" />
          
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32">
            <div className="max-w-2xl">
              <Badge className="mb-4 text-xs uppercase tracking-wide">
                {c.badge}
              </Badge>
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6">
                {c.heroTitle}
              </h1>
              <p className="text-lg md:text-xl text-muted-foreground leading-relaxed mb-8">
                {c.heroDescription}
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
                <p className="text-muted-foreground leading-relaxed mb-8">
                  {c.careP3}
                </p>
                <Button asChild data-testid="button-care-quote">
                  <Link href={buildLocalizedPath("/contact", language)}>{c.careButton}</Link>
                </Button>
                </div>
              </Reveal>

              <div className="grid grid-cols-2 gap-4 sm:gap-6">
                <Reveal delay={0.1} variants={fadeInUp}>
                  <Card className="p-4 sm:p-6 bg-primary text-primary-foreground">
                  <div className="text-2xl sm:text-3xl md:text-4xl font-bold mb-2">{c.stat1Value}</div>
                  <p className="text-xs sm:text-sm opacity-90">{c.stat1Label}</p>
                  <p className="text-xs mt-2 opacity-75 hidden sm:block">
                    {c.stat1Sub}
                  </p>
                </Card>
                </Reveal>
                <Reveal delay={0.2} variants={fadeInUp}>
                  <Card className="p-4 sm:p-6">
                  <div className="text-2xl sm:text-3xl md:text-4xl font-bold text-primary mb-2">{c.stat2Value}</div>
                  <p className="text-xs sm:text-sm text-muted-foreground">{c.stat2Label}</p>
                  <p className="text-xs mt-2 text-muted-foreground hidden sm:block">
                    {c.stat2Sub}
                  </p>
                </Card>
                </Reveal>
                <Reveal delay={0.3} variants={fadeInUp}>
                  <Card className="p-4 sm:p-6">
                  <div className="text-2xl sm:text-3xl md:text-4xl font-bold text-primary mb-2">{c.stat3Value}</div>
                  <p className="text-xs sm:text-sm text-muted-foreground">{c.stat3Label}</p>
                  <p className="text-xs mt-2 text-muted-foreground hidden sm:block">
                    {c.stat3Sub}
                  </p>
                </Card>
                </Reveal>
                <Reveal delay={0.4} variants={fadeInUp}>
                  <Card className="p-4 sm:p-6 bg-accent/30">
                  <div className="text-2xl sm:text-3xl md:text-4xl font-bold text-primary mb-2">{c.stat4Value}</div>
                  <p className="text-xs sm:text-sm text-muted-foreground">{c.stat4Label}</p>
                  <p className="text-xs mt-2 text-muted-foreground hidden sm:block">
                    {c.stat4Sub}
                  </p>
                </Card>
                </Reveal>
              </div>
            </div>
          </div>
        </section>

        <section className="py-20 md:py-32 px-4 sm:px-6 lg:px-8 bg-muted/30">
          <div className="max-w-7xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-16 items-center mb-16">
              <Reveal variants={fadeInUp}>
                <div className="order-2 lg:order-1">
                <img 
                  src={waterGlassImage} 
                  alt={c.waterAlt}
                  className="rounded-lg shadow-lg w-full h-auto object-cover"
                />
                </div>
              </Reveal>
              <Reveal delay={0.1} variants={fadeInUp}>
                <div className="order-1 lg:order-2">
                <p className="text-primary text-sm font-semibold uppercase tracking-wide mb-4">
                  {c.healthierLabel}
                </p>
                <h2 className="text-3xl md:text-4xl font-bold mb-6">
                  {c.healthierTitle}
                </h2>
                <p className="text-lg text-muted-foreground mb-6">
                  {c.healthierP1}
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  {c.healthierP2}
                </p>
                </div>
              </Reveal>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              <Reveal delay={0.2} variants={fadeInUp}>
                <Card className="p-8 text-center">
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6">
                  <TrendingDown className="w-8 h-8 text-primary" />
                </div>
                <div className="text-4xl font-bold text-primary mb-2">{c.stat5Value}</div>
                <h3 className="font-semibold mb-3">{c.stat5Title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {c.stat5Description}
                </p>
              </Card>
              </Reveal>

              <Reveal delay={0.3} variants={fadeInUp}>
                <Card className="p-8 text-center">
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6">
                  <Sparkles className="w-8 h-8 text-primary" />
                </div>
                <div className="text-4xl font-bold text-primary mb-2">{c.stat6Value}</div>
                <h3 className="font-semibold mb-3">{c.stat6Title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {c.stat6Description}
                </p>
              </Card>
              </Reveal>

              <Reveal delay={0.4} variants={fadeInUp}>
                <Card className="p-8 text-center">
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6">
                  <Droplets className="w-8 h-8 text-primary" />
                </div>
                <div className="text-4xl font-bold text-primary mb-2">{c.stat7Value}</div>
                <h3 className="font-semibold mb-3">{c.stat7Title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {c.stat7Description}
                </p>
              </Card>
              </Reveal>

              <Reveal delay={0.5} variants={fadeInUp}>
                <Card className="p-8 text-center bg-primary text-primary-foreground">
                <div className="w-16 h-16 rounded-full bg-white/20 flex items-center justify-center mx-auto mb-6">
                  <Home className="w-8 h-8" />
                </div>
                <div className="text-4xl font-bold mb-2">{c.stat8Value}</div>
                <h3 className="font-semibold mb-3">{c.stat8Title}</h3>
                <p className="text-sm leading-relaxed opacity-90">
                  {c.stat8Description}
                </p>
              </Card>
              </Reveal>
            </div>
          </div>
        </section>

        <section className="py-20 md:py-32 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-16 items-center mb-16">
              <Reveal variants={fadeInUp}>
                <div>
                <img 
                  src={familyKitchenImage} 
                  alt={c.familyAlt}
                  className="rounded-lg shadow-lg w-full h-auto object-cover"
                />
                </div>
              </Reveal>
              <Reveal delay={0.1} variants={fadeInUp}>
                <div>
                <h2 className="text-3xl md:text-4xl font-bold mb-6">
                  {c.familyTitle}
                </h2>
                <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                  {c.familyP1}
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  {c.familyP2}
                </p>
                </div>
              </Reveal>
            </div>

            <Reveal variants={fadeInUp}>
              <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                {c.benefitsTitle}
              </h2>
              <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
                {c.benefitsSubtitle}
              </p>
              </div>
            </Reveal>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
              <Reveal delay={0.1} variants={fadeInUp} className="h-full">
                <Card className="p-8 h-full">
                <div className="w-14 h-14 rounded-lg bg-primary/10 flex items-center justify-center mb-6">
                  <Heart className="w-7 h-7 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-4">{c.skinTitle}</h3>
                <p className="text-muted-foreground leading-relaxed">
                  {c.skinDescription}
                </p>
              </Card>
              </Reveal>

              <Reveal delay={0.2} variants={fadeInUp} className="h-full">
                <Card className="p-8 h-full">
                <div className="w-14 h-14 rounded-lg bg-primary/10 flex items-center justify-center mb-6">
                  <Wallet className="w-7 h-7 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-4">{c.savingsTitle}</h3>
                <p className="text-muted-foreground leading-relaxed">
                  {c.savingsDescription}
                </p>
              </Card>
              </Reveal>

              <Reveal delay={0.3} variants={fadeInUp} className="h-full">
                <Card className="p-8 h-full">
                <div className="w-14 h-14 rounded-lg bg-primary/10 flex items-center justify-center mb-6">
                  <Home className="w-7 h-7 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-4">{c.protectionTitle}</h3>
                <p className="text-muted-foreground leading-relaxed">
                  {c.protectionDescription}
                </p>
              </Card>
              </Reveal>

              <Reveal delay={0.4} variants={fadeInUp} className="h-full">
                <Card className="p-8 h-full">
                <div className="w-14 h-14 rounded-lg bg-primary/10 flex items-center justify-center mb-6">
                  <Sparkles className="w-7 h-7 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-4">{c.laundryTitle}</h3>
                <p className="text-muted-foreground leading-relaxed">
                  {c.laundryDescription}
                </p>
              </Card>
              </Reveal>

              <Reveal delay={0.5} variants={fadeInUp} className="h-full">
                <Card className="p-8 h-full">
                <div className="w-14 h-14 rounded-lg bg-primary/10 flex items-center justify-center mb-6">
                  <Users className="w-7 h-7 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-4">{c.serviceTitle}</h3>
                <p className="text-muted-foreground leading-relaxed">
                  {c.serviceDescription}
                </p>
              </Card>
              </Reveal>

              <Reveal delay={0.6} variants={fadeInUp} className="h-full">
                <Card className="p-8 h-full bg-primary text-primary-foreground">
                <div className="w-14 h-14 rounded-lg bg-white/20 flex items-center justify-center mb-6">
                  <Shield className="w-7 h-7" />
                </div>
                <h3 className="text-xl font-semibold mb-4">{c.guaranteeTitle}</h3>
                <p className="leading-relaxed opacity-90">
                  {c.guaranteeDescription}
                </p>
              </Card>
              </Reveal>
            </div>

            <div className="grid lg:grid-cols-2 gap-8">
              <Reveal delay={0.1} variants={fadeInUp}>
                <div className="relative rounded-lg overflow-hidden shadow-lg h-[400px]">
                <img 
                  src={handWashingImage} 
                  alt={c.handAlt}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/50 to-transparent flex items-end">
                  <div className="p-8">
                    <h3 className="text-2xl font-bold mb-3">{c.hygieneTitle}</h3>
                    <p className="text-muted-foreground">
                      {c.hygieneDescription}
                    </p>
                  </div>
                </div>
                </div>
              </Reveal>
              <Reveal delay={0.2} variants={fadeInUp}>
                <div className="relative rounded-lg overflow-hidden shadow-lg h-[400px]">
                <img 
                  src={childFishImage} 
                  alt={c.childAlt}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/50 to-transparent flex items-end">
                  <div className="p-8">
                    <h3 className="text-2xl font-bold mb-3">{c.pureTitle}</h3>
                    <p className="text-muted-foreground">
                      {c.pureDescription}
                    </p>
                  </div>
                </div>
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        <section className="py-20 md:py-32 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-primary/5 to-accent/5">
          <Reveal variants={fadeInUp}>
            <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              {c.ctaTitle}
            </h2>
            <p className="text-lg text-muted-foreground mb-4">
              {c.ctaP1}
            </p>
            <p className="text-lg text-muted-foreground mb-8">
              {c.ctaP2}
            </p>
            <Button size="lg" asChild data-testid="button-final-quote">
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
