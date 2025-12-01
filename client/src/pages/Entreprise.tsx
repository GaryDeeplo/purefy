import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Shield, Leaf, Eye, Target, Award, Clock, CheckCircle2, Users } from "lucide-react";
import technicianCarImage from "@assets/image_1762780264799.webp";
import technicianSoftenerImage from "@assets/image_1762780518812.webp";
import technicianKitchenImage from "@assets/470001293_1066496768607609_4070253107100969544_n_1762780861995.webp";
import purefyVanImage from "@assets/150935037_182362957020999_7742851986644368259_n_1762780862050.webp";
import { Link } from "wouter";
import Reveal from "@/components/Reveal";
import { fadeInUp } from "@/lib/animations";
import { useTranslation, type Language } from "@/lib/i18n";
import { buildLocalizedPath } from "@/lib/languageRouting";

const pageContent: Record<Language, {
  badge: string;
  heroTitle: string;
  heroTitleHighlight: string;
  heroDescription: string;
  heroButton: string;
  missionLabel: string;
  missionTitle: string;
  missionP1: string;
  missionP2: string;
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
  historyLabel: string;
  historyTitle: string;
  historyDescription: string;
  impactTitle: string;
  impactDescription: string;
  equipmentTitle: string;
  equipmentDescription: string;
  improvementTitle: string;
  improvementDescription: string;
  vanAlt: string;
  valuesLabel: string;
  valuesTitle: string;
  technicianAlt: string;
  guaranteeTitle: string;
  guaranteeP1: string;
  guaranteeP2: string;
  durabilityTitle: string;
  durabilityP1: string;
  durabilityP2: string;
  transparencyTitle: string;
  transparencyP1: string;
  transparencyP2: string;
  teamLabel: string;
  teamTitle: string;
  teamDescription: string;
  teamKitchenAlt: string;
  directionTitle: string;
  directionSub: string;
  technicalTitle: string;
  technicalSub: string;
  commercialTitle: string;
  commercialSub: string;
  adminTitle: string;
  adminSub: string;
  whyTitle: string;
  installationTitle: string;
  installationDescription: string;
  reactiveTitle: string;
  reactiveDescription: string;
  lifetimeTitle: string;
  lifetimeDescription: string;
  ctaTitle: string;
  ctaDescription: string;
  ctaButton: string;
}> = {
  fr: {
    badge: "Purefy Water Systems Luxembourg",
    heroTitle: "Votre satisfaction : ",
    heroTitleHighlight: "notre priorité absolue",
    heroDescription: "Purefy Water Systems Luxembourg est une entreprise spécialisée dans la purification de l'eau et l'installation d'adoucisseurs d'eau, bénéficiant d'une renommée nationale et internationale. Nous avons pour mission de rendre l'eau pure et accessible à tous, en respectant une charte de qualité rigoureuse.",
    heroButton: "Découvrez nos adoucisseurs",
    missionLabel: "Notre mission",
    missionTitle: "Protéger, équiper et garantir une eau plus saine pour tous.",
    missionP1: "Purefy s'engage à accompagner ses clients dans l'analyse complète et transparente de la qualité de leur eau. Cela passe notamment par une expertise sur le choix de l'adoucisseur, la dureté de l'eau au Luxembourg ainsi que les différentes solutions préventives.",
    missionP2: "Nous croyons que l'eau douce est un élément essentiel pour la santé et le bien-être de tous, et c'est pourquoi nous mettons notre expertise à votre disposition pour vous aider à améliorer la qualité de l'eau que vous utilisez au quotidien.",
    stat1Value: "2013",
    stat1Label: "année de fondation",
    stat1Sub: "au Luxembourg",
    stat2Value: "15,000+",
    stat2Label: "clients satisfaits",
    stat2Sub: "à travers le Luxembourg",
    stat3Value: "100%",
    stat3Label: "satisfaction client",
    stat3Sub: "Notre engagement qualité",
    stat4Value: "À vie",
    stat4Label: "garantie incluse",
    stat4Sub: "Sur tous nos adoucisseurs",
    historyLabel: "Historique",
    historyTitle: "Une expertise forte d'une décennie dans l'adoucissement d'eau",
    historyDescription: "Depuis plus de 10 ans, Purefy s'impose au Luxembourg avec des solutions clé en main facilitant la vie de nombreux foyers, d'entreprises et d'industriels.",
    impactTitle: "Impact considérable",
    impactDescription: "Enclins à considérablement changer la qualité de vie de nos clients, nos adoucisseurs ont un impact au niveau écologique, sanitaire et en consommation d'énergie.",
    equipmentTitle: "Matériel de pointe",
    equipmentDescription: "Nous avons investi dans du matériel de pointe et formé notre équipe de professionnels aux dernières techniques de purification de l'eau.",
    improvementTitle: "Amélioration continue",
    improvementDescription: "Depuis notre création, nous avons travaillé à l'amélioration continue de la qualité de l'eau que nous proposons à nos clients.",
    vanAlt: "Camion Purefy Water Systems Luxembourg",
    valuesLabel: "Nos valeurs",
    valuesTitle: "Les piliers de Purefy Luxembourg",
    technicianAlt: "Technicien Purefy installant un adoucisseur d'eau",
    guaranteeTitle: "Garantie à vie",
    guaranteeP1: "Tant qu'un expert Purefy s'occupe de votre adoucisseur d'eau, il est garanti à vie. Nous croyons que l'investissement dans une installation d'adoucissement d'eau est un choix important et nous voulons être sûrs que nos clients sont satisfaits à long terme.",
    guaranteeP2: "Nous souhaitons garantir une durabilité à long terme de votre investissement.",
    durabilityTitle: "Durabilité long-terme",
    durabilityP1: "Nous avons choisi les meilleurs composants du marché pour construire un produit supérieur. Nous avons à cœur de proposer des solutions durables. Nos adoucisseurs possèdent jusqu'à 30 ans de durée de vie. Rien que ça.",
    durabilityP2: "Nous croyons que c'est en prenant soin de notre planète que nous pouvons garantir une qualité de vie à long terme pour tous.",
    transparencyTitle: "Transparence",
    transparencyP1: "Avec Purefy, pas de surprise sur la facture, que des économies au long-terme. Nous vous proposons toujours un devis clair et détaillé avant de démarrer tout projet, car la transparence est essentielle pour une relation de confiance avec nos clients.",
    transparencyP2: "Nous sommes toujours à l'écoute de vos besoins et de vos préoccupations.",
    teamLabel: "L'équipe",
    teamTitle: "Une équipe aux petits soins pour une eau douce à l'infini",
    teamDescription: "Des professionnels passionnés et certifiés à votre service au Luxembourg",
    teamKitchenAlt: "Technicien Purefy au travail dans une cuisine professionnelle",
    directionTitle: "Direction",
    directionSub: "Administrateur gérant",
    technicalTitle: "Équipe technique",
    technicalSub: "Directeur technique & techniciens",
    commercialTitle: "Équipe commerciale",
    commercialSub: "Commercial Luxembourg",
    adminTitle: "Service administratif",
    adminSub: "Administration & comptabilité",
    whyTitle: "Pourquoi choisir Purefy Luxembourg ?",
    installationTitle: "Installation professionnelle",
    installationDescription: "Nos techniciens certifiés assurent une installation rapide et soignée",
    reactiveTitle: "Service réactif",
    reactiveDescription: "Intervention rapide et support client disponible pour vous accompagner",
    lifetimeTitle: "Garantie à vie",
    lifetimeDescription: "Tranquillité d'esprit totale avec notre garantie à vie sur tous nos produits",
    ctaTitle: "Besoin d'une analyse d'eau ou d'un devis personnalisé ?",
    ctaDescription: "Contactez nos experts Purefy Luxembourg pour une analyse gratuite de votre eau et un devis personnalisé sans engagement. Notre équipe vous accompagne à chaque étape de votre projet.",
    ctaButton: "Obtenir mon devis gratuit",
  },
  pt: {
    badge: "Purefy Water Systems Luxemburgo",
    heroTitle: "A sua satisfação: ",
    heroTitleHighlight: "a nossa prioridade absoluta",
    heroDescription: "A Purefy Water Systems Luxemburgo é uma empresa especializada na purificação de água e instalação de amaciadores de água, com reconhecimento nacional e internacional. A nossa missão é tornar a água pura e acessível a todos, respeitando rigorosos padrões de qualidade.",
    heroButton: "Descubra os nossos amaciadores",
    missionLabel: "A nossa missão",
    missionTitle: "Proteger, equipar e garantir água mais saudável para todos.",
    missionP1: "A Purefy compromete-se a acompanhar os seus clientes numa análise completa e transparente da qualidade da sua água. Isto inclui especialização na escolha do amaciador, dureza da água no Luxemburgo e diferentes soluções preventivas.",
    missionP2: "Acreditamos que a água macia é essencial para a saúde e bem-estar de todos, e é por isso que colocamos a nossa especialização à sua disposição para ajudá-lo a melhorar a qualidade da água que utiliza diariamente.",
    stat1Value: "2013",
    stat1Label: "ano de fundação",
    stat1Sub: "no Luxemburgo",
    stat2Value: "15.000+",
    stat2Label: "clientes satisfeitos",
    stat2Sub: "em todo o Luxemburgo",
    stat3Value: "100%",
    stat3Label: "satisfação do cliente",
    stat3Sub: "O nosso compromisso de qualidade",
    stat4Value: "Vitalícia",
    stat4Label: "garantia incluída",
    stat4Sub: "Em todos os nossos amaciadores",
    historyLabel: "História",
    historyTitle: "Uma década de especialização em amaciamento de água",
    historyDescription: "Há mais de 10 anos, a Purefy afirma-se no Luxemburgo com soluções chave na mão, facilitando a vida de muitas famílias, empresas e industriais.",
    impactTitle: "Impacto considerável",
    impactDescription: "Empenhados em mudar significativamente a qualidade de vida dos nossos clientes, os nossos amaciadores têm impacto ecológico, sanitário e no consumo de energia.",
    equipmentTitle: "Equipamento de ponta",
    equipmentDescription: "Investimos em equipamento de ponta e formámos a nossa equipa de profissionais nas mais recentes técnicas de purificação de água.",
    improvementTitle: "Melhoria contínua",
    improvementDescription: "Desde a nossa criação, temos trabalhado na melhoria contínua da qualidade da água que oferecemos aos nossos clientes.",
    vanAlt: "Carrinha Purefy Water Systems Luxemburgo",
    valuesLabel: "Os nossos valores",
    valuesTitle: "Os pilares da Purefy Luxemburgo",
    technicianAlt: "Técnico Purefy a instalar um amaciador de água",
    guaranteeTitle: "Garantia vitalícia",
    guaranteeP1: "Enquanto um especialista Purefy cuidar do seu amaciador de água, ele está garantido para toda a vida. Acreditamos que o investimento numa instalação de amaciamento de água é uma escolha importante e queremos garantir que os nossos clientes estão satisfeitos a longo prazo.",
    guaranteeP2: "Queremos garantir a durabilidade a longo prazo do seu investimento.",
    durabilityTitle: "Durabilidade a longo prazo",
    durabilityP1: "Escolhemos os melhores componentes do mercado para construir um produto superior. Temos como objetivo oferecer soluções duráveis. Os nossos amaciadores têm até 30 anos de vida útil. Nada mais, nada menos.",
    durabilityP2: "Acreditamos que é cuidando do nosso planeta que podemos garantir qualidade de vida a longo prazo para todos.",
    transparencyTitle: "Transparência",
    transparencyP1: "Com a Purefy, sem surpresas na fatura, apenas poupanças a longo prazo. Oferecemos sempre um orçamento claro e detalhado antes de iniciar qualquer projeto, pois a transparência é essencial para uma relação de confiança com os nossos clientes.",
    transparencyP2: "Estamos sempre atentos às suas necessidades e preocupações.",
    teamLabel: "A equipa",
    teamTitle: "Uma equipa dedicada para água macia infinita",
    teamDescription: "Profissionais apaixonados e certificados ao seu serviço no Luxemburgo",
    teamKitchenAlt: "Técnico Purefy a trabalhar numa cozinha profissional",
    directionTitle: "Direção",
    directionSub: "Administrador gerente",
    technicalTitle: "Equipa técnica",
    technicalSub: "Diretor técnico e técnicos",
    commercialTitle: "Equipa comercial",
    commercialSub: "Comercial Luxemburgo",
    adminTitle: "Serviço administrativo",
    adminSub: "Administração e contabilidade",
    whyTitle: "Porquê escolher a Purefy Luxemburgo?",
    installationTitle: "Instalação profissional",
    installationDescription: "Os nossos técnicos certificados garantem uma instalação rápida e cuidada",
    reactiveTitle: "Serviço reativo",
    reactiveDescription: "Intervenção rápida e apoio ao cliente disponível para o acompanhar",
    lifetimeTitle: "Garantia vitalícia",
    lifetimeDescription: "Tranquilidade total com a nossa garantia vitalícia em todos os nossos produtos",
    ctaTitle: "Precisa de uma análise de água ou orçamento personalizado?",
    ctaDescription: "Contacte os nossos especialistas Purefy Luxemburgo para uma análise gratuita da sua água e um orçamento personalizado sem compromisso. A nossa equipa acompanha-o em cada etapa do seu projeto.",
    ctaButton: "Obter o meu orçamento gratuito",
  },
  lb: {
    badge: "Purefy Water Systems Lëtzebuerg",
    heroTitle: "Är Zefriddenheet: ",
    heroTitleHighlight: "eis absolut Prioritéit",
    heroDescription: "Purefy Water Systems Lëtzebuerg ass eng Firma spezialiséiert op Waasserreinigung an d'Installatioun vun Enthäerter, mat nationaler an internationaler Unerkennung. Eis Missioun ass et, propert Waasser zougänglech fir jiddereen ze maachen, mat strenge Qualitéitsstandards.",
    heroButton: "Entdeckt eis Enthäerter",
    missionLabel: "Eis Missioun",
    missionTitle: "Schützen, equipéieren a garantéieren méi gesond Waasser fir jiddereen.",
    missionP1: "Purefy engagéiert sech, seng Cliente bei enger kompletter an transparenter Analyse vun hirer Waasserqualitéit ze begleeden. Dëst beinhalt Expertise bei der Wiel vum Enthäerter, der Waasserhäert zu Lëtzebuerg an de verschiddene preventive Léisungen.",
    missionP2: "Mir gleewen, datt weeche Waasser essentiell fir d'Gesondheet a Wuelbefannen vun jidderengem ass, a dofir stellen mir eis Expertise zur Verfügung, fir Iech ze hëllefen, d'Qualitéit vun Ärem deegleche Waasser ze verbesseren.",
    stat1Value: "2013",
    stat1Label: "Grënnungsjoer",
    stat1Sub: "zu Lëtzebuerg",
    stat2Value: "15.000+",
    stat2Label: "zefridden Clienten",
    stat2Sub: "duerch ganz Lëtzebuerg",
    stat3Value: "100%",
    stat3Label: "Clientszefriddenheet",
    stat3Sub: "Eist Qualitéitsengagement",
    stat4Value: "A Liewen",
    stat4Label: "Garantie abegraff",
    stat4Sub: "Op all eisen Enthäerter",
    historyLabel: "Geschicht",
    historyTitle: "Eng Dekad Expertise am Waasserenthärten",
    historyDescription: "Zënter méi wéi 10 Joer etabléiert sech Purefy zu Lëtzebuerg mat schlësselfäerdege Léisungen, déi d'Liewe vu ville Stéit, Betriber an Industriëlle vereinfachen.",
    impactTitle: "Bedeitenden Impakt",
    impactDescription: "Motivéiert fir d'Liewensqualitéit vun eise Cliente wesentlech ze verbesseren, hunn eis Enthäerter en ekologesche, sanitären an energeteschen Impakt.",
    equipmentTitle: "Modernst Material",
    equipmentDescription: "Mir hunn an modernst Material investéiert an eist Team vu Professionnellen an de neisten Technike vun der Waasserreinigung ausgebilt.",
    improvementTitle: "Kontinuéierlech Verbesserung",
    improvementDescription: "Zënter eiser Grënnung hu mir un der kontinuéierlecher Verbesserung vun der Waasserqualitéit geschafft, déi mir eise Cliente ubidden.",
    vanAlt: "Purefy Water Systems Lëtzebuerg Camion",
    valuesLabel: "Eis Wäerter",
    valuesTitle: "D'Piliere vu Purefy Lëtzebuerg",
    technicianAlt: "Purefy Techniker installéiert en Enthäerter",
    guaranteeTitle: "Lieewenslaang Garantie",
    guaranteeP1: "Soulaang e Purefy-Expert sech ëm Ären Enthäerter këmmert, ass en lieewenslaang garantéiert. Mir gleewen, datt d'Investitioun an eng Enthäertungsanlag eng wichteg Entscheedung ass, a mir wëllen sécher sinn, datt eis Cliente laangfristeg zefridden sinn.",
    guaranteeP2: "Mir wëllen eng laangfristeg Haltbarkeet vun Ärer Investitioun garantéieren.",
    durabilityTitle: "Laangfristeg Haltbarkeet",
    durabilityP1: "Mir hunn déi bescht Komponente vum Maart gewielt fir e superieur Produkt ze bauen. Mir hunn et um Häerz, nohalteg Léisungen unzebidden. Eis Enthäerter hunn bis zu 30 Joer Liewensdauer. Net méi, net manner.",
    durabilityP2: "Mir gleewen, datt et duerch d'Suerge fir eise Planéit ass, datt mir eng laangfristeg Liewensqualitéit fir jiddereen garantéiere kënnen.",
    transparencyTitle: "Transparenz",
    transparencyP1: "Mat Purefy keng Iwwerraschunge bei der Rechnung, nëmmen laangfristeg Spueren. Mir bidden Iech ëmmer e kloeren a detailléierten Devis ier mir mat engem Projet ufänken, well Transparenz essentiell fir eng Vertrauensrelatioun mat eise Cliente ass.",
    transparencyP2: "Mir lauschteren ëmmer op Är Besoinen an Är Bedenken.",
    teamLabel: "D'Equipe",
    teamTitle: "Eng Equipe am Déngscht fir ouni Enn weeche Waasser",
    teamDescription: "Passionéiert an zertifiéiert Professionnellen zu Ärem Service zu Lëtzebuerg",
    teamKitchenAlt: "Purefy Techniker bei der Aarbecht an enger professioneller Kichen",
    directionTitle: "Direktioun",
    directionSub: "Administrateur gérant",
    technicalTitle: "Technesch Equipe",
    technicalSub: "Techneschen Direkter & Technikeren",
    commercialTitle: "Kommerziell Equipe",
    commercialSub: "Commercial Lëtzebuerg",
    adminTitle: "Administrativen Déngscht",
    adminSub: "Administratioun & Comptabilitéit",
    whyTitle: "Firwat Purefy Lëtzebuerg wielen?",
    installationTitle: "Professionell Installatioun",
    installationDescription: "Eis zertifiéiert Technikeren garantéieren eng séier a suergfälteg Installatioun",
    reactiveTitle: "Reaktive Service",
    reactiveDescription: "Séier Interventioun a Client-Support verfügbar fir Iech ze begleeden",
    lifetimeTitle: "Lieewenslaang Garantie",
    lifetimeDescription: "Total Gemietsrou mat eiser lieewenslanger Garantie op all eise Produkter",
    ctaTitle: "Braucht Dir eng Waasseranalyse oder e personaliséierten Devis?",
    ctaDescription: "Kontaktéiert eis Purefy Lëtzebuerg Experten fir eng gratis Analyse vun Ärem Waasser an e personaliséierten Devis ouni Verpflichtung. Eist Team begleet Iech bei all Schrëtt vun Ärem Projet.",
    ctaButton: "Mäi gratis Devis kréien",
  },
};

export default function Entreprise() {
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
              style={{ backgroundImage: `url(${technicianCarImage})` }}
            />
            <div className="absolute inset-0 bg-gradient-to-r from-background/95 via-background/85 to-background/40" />
            
            <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32">
              <div className="max-w-2xl">
                <Badge className="mb-4 text-xs uppercase tracking-wide">
                  {c.badge}
                </Badge>
                <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6">
                  {c.heroTitle}<span className="text-primary">{c.heroTitleHighlight}</span>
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
                    {c.missionLabel}
                  </p>
                  <h2 className="text-3xl md:text-4xl font-bold mb-6">
                    {c.missionTitle}
                  </h2>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  {c.missionP1}
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  {c.missionP2}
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
          </div>
        </section>

        <section className="py-20 md:py-32 px-4 sm:px-6 lg:px-8 bg-muted/30">
          <div className="max-w-7xl mx-auto">
            <Reveal variants={fadeInUp}>
              <div className="text-center mb-16">
                <p className="text-primary text-sm font-semibold uppercase tracking-wide mb-4">
                  {c.historyLabel}
                </p>
                <h2 className="text-3xl md:text-4xl font-bold mb-6">
                  {c.historyTitle}
                </h2>
                <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
                  {c.historyDescription}
                </p>
              </div>
            </Reveal>

            <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
              <div className="grid md:grid-cols-2 gap-8">
                <Reveal delay={0.1} variants={fadeInUp}>
                  <Card className="p-8">
                  <div className="w-14 h-14 rounded-lg bg-primary/10 flex items-center justify-center mb-6">
                    <Target className="w-7 h-7 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold mb-4">{c.impactTitle}</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {c.impactDescription}
                  </p>
                </Card>
                </Reveal>

                <Reveal delay={0.2} variants={fadeInUp}>
                  <Card className="p-8">
                  <div className="w-14 h-14 rounded-lg bg-primary/10 flex items-center justify-center mb-6">
                    <Award className="w-7 h-7 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold mb-4">{c.equipmentTitle}</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {c.equipmentDescription}
                  </p>
                </Card>
                </Reveal>

                <Reveal delay={0.3} variants={fadeInUp}>
                  <Card className="p-8 md:col-span-2">
                  <div className="w-14 h-14 rounded-lg bg-primary/10 flex items-center justify-center mb-6">
                    <CheckCircle2 className="w-7 h-7 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold mb-4">{c.improvementTitle}</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {c.improvementDescription}
                  </p>
                </Card>
                </Reveal>
              </div>

              <Reveal delay={0.4} variants={fadeInUp}>
                <div className="rounded-lg overflow-hidden shadow-lg">
                <img 
                  src={purefyVanImage} 
                  alt={c.vanAlt}
                  className="w-full h-full object-cover"
                />
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        <section className="py-20 md:py-32 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <Reveal variants={fadeInUp}>
              <div className="text-center mb-16">
                <p className="text-primary text-sm font-semibold uppercase tracking-wide mb-4">
                  {c.valuesLabel}
                </p>
                <h2 className="text-3xl md:text-4xl font-bold mb-6">
                  {c.valuesTitle}
                </h2>
              </div>
            </Reveal>

            <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
              <Reveal delay={0.1} variants={fadeInUp}>
                <div className="rounded-lg overflow-hidden shadow-lg">
                <img 
                  src={technicianSoftenerImage} 
                  alt={c.technicianAlt}
                  className="w-full h-full object-cover"
                />
                </div>
              </Reveal>

              <div className="space-y-8">
                <Reveal delay={0.2} variants={fadeInUp}>
                  <Card className="p-8">
                  <div className="flex items-start gap-4">
                    <div className="w-14 h-14 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <Shield className="w-7 h-7 text-primary" />
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold mb-3">{c.guaranteeTitle}</h3>
                      <p className="text-muted-foreground leading-relaxed mb-4">
                        {c.guaranteeP1}
                      </p>
                      <p className="text-muted-foreground leading-relaxed">
                        {c.guaranteeP2}
                      </p>
                    </div>
                  </div>
                </Card>
                </Reveal>

                <Reveal delay={0.3} variants={fadeInUp}>
                  <Card className="p-8 bg-primary text-primary-foreground">
                  <div className="flex items-start gap-4">
                    <div className="w-14 h-14 rounded-lg bg-white/20 flex items-center justify-center flex-shrink-0">
                      <Leaf className="w-7 h-7" />
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold mb-3">{c.durabilityTitle}</h3>
                      <p className="leading-relaxed mb-4 opacity-90">
                        {c.durabilityP1}
                      </p>
                      <p className="leading-relaxed opacity-90">
                        {c.durabilityP2}
                      </p>
                    </div>
                  </div>
                </Card>
                </Reveal>

                <Reveal delay={0.4} variants={fadeInUp}>
                  <Card className="p-8">
                  <div className="flex items-start gap-4">
                    <div className="w-14 h-14 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <Eye className="w-7 h-7 text-primary" />
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold mb-3">{c.transparencyTitle}</h3>
                      <p className="text-muted-foreground leading-relaxed mb-4">
                        {c.transparencyP1}
                      </p>
                      <p className="text-muted-foreground leading-relaxed">
                        {c.transparencyP2}
                      </p>
                    </div>
                  </div>
                </Card>
                </Reveal>
              </div>
            </div>
          </div>
        </section>

        <section className="py-20 md:py-32 px-4 sm:px-6 lg:px-8 bg-muted/30">
          <div className="max-w-7xl mx-auto">
            <Reveal variants={fadeInUp}>
              <div className="text-center mb-16">
                <p className="text-primary text-sm font-semibold uppercase tracking-wide mb-4">
                  {c.teamLabel}
                </p>
                <h2 className="text-3xl md:text-4xl font-bold mb-6">
                  {c.teamTitle}
                </h2>
                <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
                  {c.teamDescription}
                </p>
              </div>
            </Reveal>

            <div className="grid lg:grid-cols-2 gap-12 items-center mb-12">
              <Reveal delay={0.1} variants={fadeInUp}>
                <div className="rounded-lg overflow-hidden shadow-lg">
                <img 
                  src={technicianKitchenImage} 
                  alt={c.teamKitchenAlt}
                  className="w-full h-full object-cover"
                />
                </div>
              </Reveal>

              <div className="grid grid-cols-2 gap-6">
                <Reveal delay={0.2} variants={fadeInUp} className="h-full">
                  <Card className="p-8 h-full text-center hover-elevate">
                  <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6">
                    <Users className="w-10 h-10 text-primary" />
                  </div>
                  <h3 className="font-semibold text-lg mb-2">{c.directionTitle}</h3>
                  <p className="text-sm text-muted-foreground">{c.directionSub}</p>
                </Card>
                </Reveal>

                <Reveal delay={0.3} variants={fadeInUp} className="h-full">
                  <Card className="p-8 h-full text-center hover-elevate">
                  <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6">
                    <Users className="w-10 h-10 text-primary" />
                  </div>
                  <h3 className="font-semibold text-lg mb-2">{c.technicalTitle}</h3>
                  <p className="text-sm text-muted-foreground">{c.technicalSub}</p>
                </Card>
                </Reveal>

                <Reveal delay={0.4} variants={fadeInUp} className="h-full">
                  <Card className="p-8 h-full text-center hover-elevate">
                  <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6">
                    <Users className="w-10 h-10 text-primary" />
                  </div>
                  <h3 className="font-semibold text-lg mb-2">{c.commercialTitle}</h3>
                  <p className="text-sm text-muted-foreground">{c.commercialSub}</p>
                </Card>
                </Reveal>

                <Reveal delay={0.5} variants={fadeInUp} className="h-full">
                  <Card className="p-8 h-full text-center hover-elevate">
                  <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6">
                    <Users className="w-10 h-10 text-primary" />
                  </div>
                  <h3 className="font-semibold text-lg mb-2">{c.adminTitle}</h3>
                  <p className="text-sm text-muted-foreground">{c.adminSub}</p>
                </Card>
                </Reveal>
              </div>
            </div>
          </div>
        </section>

        <section className="py-20 md:py-32 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <Reveal variants={fadeInUp}>
                <div>
                <h2 className="text-3xl md:text-4xl font-bold mb-6">
                  {c.whyTitle}
                </h2>
                <div className="space-y-6">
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
                        <Clock className="w-6 h-6 text-primary" />
                      </div>
                    </div>
                    <div>
                      <h3 className="font-semibold mb-2">{c.reactiveTitle}</h3>
                      <p className="text-muted-foreground">
                        {c.reactiveDescription}
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <div className="flex-shrink-0">
                      <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                        <Shield className="w-6 h-6 text-primary" />
                      </div>
                    </div>
                    <div>
                      <h3 className="font-semibold mb-2">{c.lifetimeTitle}</h3>
                      <p className="text-muted-foreground">
                        {c.lifetimeDescription}
                      </p>
                    </div>
                  </div>
                </div>
                </div>
              </Reveal>

              <Reveal delay={0.1} variants={fadeInUp}>
                <Card className="p-10 bg-gradient-to-br from-primary/5 to-accent/5">
                <h3 className="text-2xl font-bold mb-6">
                  {c.ctaTitle}
                </h3>
                <p className="text-muted-foreground leading-relaxed mb-8">
                  {c.ctaDescription}
                </p>
                <Button size="lg" asChild className="w-full" data-testid="button-cta-quote">
                  <Link href={buildLocalizedPath("/contact", language)}>{c.ctaButton}</Link>
                </Button>
              </Card>
              </Reveal>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
