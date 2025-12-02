import { type Language } from "@/lib/i18n";

export interface PageSEO {
  title: string;
  description: string;
  keywords: string;
}

export interface SEOData {
  [key: string]: Record<Language, PageSEO>;
}

const siteInfo = {
  fr: {
    siteName: "Purefy Luxembourg",
    locale: "fr_LU",
  },
  pt: {
    siteName: "Purefy Luxemburgo",
    locale: "pt_PT",
  },
  lb: {
    siteName: "Purefy Lëtzebuerg",
    locale: "lb_LU",
  },
};

export const pageSEO: SEOData = {
  "/": {
    fr: {
      title: "Purefy Luxembourg - Adoucisseurs d'eau | Solutions anti-calcaire pour particuliers et entreprises",
      description: "Purefy Luxembourg, expert en traitement de l'eau au Luxembourg. Adoucisseurs d'eau professionnels pour particuliers, entreprises et industries. Garantie à vie, économies jusqu'à 650€/an. Devis gratuit.",
      keywords: "adoucisseur eau Luxembourg, traitement eau, anti-calcaire, eau douce, Purefy, installation adoucisseur, eau pure Luxembourg",
    },
    pt: {
      title: "Purefy Luxemburgo - Amaciadores de água | Soluções anti-calcário para residências e empresas",
      description: "Purefy Luxemburgo, especialistas em tratamento de água no Luxemburgo. Amaciadores de água profissionais para residências, empresas e indústrias. Garantia vitalícia, poupanças até 650€/ano. Orçamento gratuito.",
      keywords: "amaciador água Luxemburgo, tratamento água, anti-calcário, água macia, Purefy, instalação amaciador, água pura Luxemburgo",
    },
    lb: {
      title: "Purefy Lëtzebuerg - Waasserenthäerter | Anti-Kalk Léisunge fir Privatpersounen an Entreprisen",
      description: "Purefy Lëtzebuerg, Expert am Waassertraitement zu Lëtzebuerg. Professionell Waasserenthäerter fir Privatpersounen, Entreprisen an Industrien. Lieweg Garantie, Erspuernisser bis zu 650€/Joer. Gratis Devis.",
      keywords: "Waasserenthäerter Lëtzebuerg, Waassertraitement, Anti-Kalk, weeches Waasser, Purefy, Enthäerter Installatioun, rent Waasser Lëtzebuerg",
    },
  },
  "/entreprise": {
    fr: {
      title: "Notre Entreprise - Purefy Luxembourg | Expert en traitement de l'eau depuis 2015",
      description: "Découvrez Purefy Luxembourg, votre partenaire local expert en adoucissement d'eau. Plus de 5000 clients satisfaits, équipe certifiée, garantie à vie sur tous nos produits. Entreprise 100% luxembourgeoise.",
      keywords: "Purefy entreprise, expert eau Luxembourg, histoire Purefy, équipe Purefy, entreprise luxembourgeoise, traitement eau professionnel",
    },
    pt: {
      title: "A Nossa Empresa - Purefy Luxemburgo | Especialistas em tratamento de água desde 2015",
      description: "Descubra a Purefy Luxemburgo, o seu parceiro local especialista em amaciamento de água. Mais de 5000 clientes satisfeitos, equipa certificada, garantia vitalícia em todos os nossos produtos. Empresa 100% luxemburguesa.",
      keywords: "Purefy empresa, especialista água Luxemburgo, história Purefy, equipa Purefy, empresa luxemburguesa, tratamento água profissional",
    },
    lb: {
      title: "Eis Firma - Purefy Lëtzebuerg | Expert am Waassertraitement zënter 2015",
      description: "Entdeckt Purefy Lëtzebuerg, Äre lokale Partner Expert am Waasserenthäertung. Méi wéi 5000 zefridden Clienten, zertifiéiert Equipe, lieweg Garantie op all eise Produkter. 100% Lëtzebuerger Firma.",
      keywords: "Purefy Firma, Waasser Expert Lëtzebuerg, Purefy Geschicht, Purefy Equipe, Lëtzebuerger Firma, professionell Waassertraitement",
    },
  },
  "/secteurs/particuliers": {
    fr: {
      title: "Adoucisseur d'eau pour Particuliers | Purefy Luxembourg - Eau pure à domicile",
      description: "Solutions d'adoucissement d'eau pour votre maison au Luxembourg. Protégez vos appareils, votre peau et vos cheveux du calcaire. Installation professionnelle, maintenance incluse, économies garanties.",
      keywords: "adoucisseur eau maison, eau douce domicile, anti-calcaire résidentiel, protection appareils ménagers, peau douce, cheveux brillants, Luxembourg",
    },
    pt: {
      title: "Amaciador de água para Particulares | Purefy Luxemburgo - Água pura em casa",
      description: "Soluções de amaciamento de água para a sua casa no Luxemburgo. Proteja os seus eletrodomésticos, pele e cabelo do calcário. Instalação profissional, manutenção incluída, poupanças garantidas.",
      keywords: "amaciador água casa, água macia domicílio, anti-calcário residencial, proteção eletrodomésticos, pele suave, cabelo brilhante, Luxemburgo",
    },
    lb: {
      title: "Waasserenthäerter fir Privatpersounen | Purefy Lëtzebuerg - Rent Waasser doheem",
      description: "Waasserenthäertungsléisunge fir Äert Doheem zu Lëtzebuerg. Schützt Är Apparater, Är Haut an Är Hoer géint de Kalk. Professionell Installatioun, Ënnerhalt abegraff, garantéiert Erspuernisser.",
      keywords: "Waasserenthäerter Doheem, weeches Waasser Privatpersoun, Anti-Kalk residentiell, Schutz Haushaltsapparater, weech Haut, glänzend Hoer, Lëtzebuerg",
    },
  },
  "/secteurs/entreprises": {
    fr: {
      title: "Adoucisseur d'eau pour Entreprises | Purefy Luxembourg - Solutions professionnelles",
      description: "Adoucisseurs d'eau professionnels pour entreprises au Luxembourg. Restaurants, hôtels, car-wash, bureaux. Réduisez vos coûts de maintenance, améliorez la qualité de vos services. Devis personnalisé gratuit.",
      keywords: "adoucisseur eau entreprise, eau douce professionnelle, restaurant Luxembourg, hôtel, car-wash, maintenance réduite, qualité service",
    },
    pt: {
      title: "Amaciador de água para Empresas | Purefy Luxemburgo - Soluções profissionais",
      description: "Amaciadores de água profissionais para empresas no Luxemburgo. Restaurantes, hotéis, lavagens auto, escritórios. Reduza os custos de manutenção, melhore a qualidade dos seus serviços. Orçamento personalizado gratuito.",
      keywords: "amaciador água empresa, água macia profissional, restaurante Luxemburgo, hotel, lavagem auto, manutenção reduzida, qualidade serviço",
    },
    lb: {
      title: "Waasserenthäerter fir Entreprisen | Purefy Lëtzebuerg - Professionell Léisungen",
      description: "Professionell Waasserenthäerter fir Entreprisen zu Lëtzebuerg. Restauranten, Hotellen, Car-Wash, Büroen. Reduzéiert Är Ënnerhaltskäschten, verbessert d'Qualitéit vun Äre Servicer. Gratis personaliséierten Devis.",
      keywords: "Waasserenthäerter Entreprise, professionell weeches Waasser, Restaurant Lëtzebuerg, Hotel, Car-Wash, reduzéiert Ënnerhalt, Service Qualitéit",
    },
  },
  "/secteurs/industries": {
    fr: {
      title: "Adoucisseur d'eau Industriel | Purefy Luxembourg - Solutions haute capacité",
      description: "Solutions de traitement d'eau industrielles au Luxembourg. Agroalimentaire, hôtellerie, intercommunales. Systèmes haute capacité, maintenance préventive, conformité réglementaire. Audit gratuit.",
      keywords: "adoucisseur eau industriel, traitement eau industrie, agroalimentaire, intercommunale, haute capacité, conformité, Luxembourg",
    },
    pt: {
      title: "Amaciador de água Industrial | Purefy Luxemburgo - Soluções de alta capacidade",
      description: "Soluções de tratamento de água industriais no Luxemburgo. Agroalimentar, hotelaria, intercomunais. Sistemas de alta capacidade, manutenção preventiva, conformidade regulamentar. Auditoria gratuita.",
      keywords: "amaciador água industrial, tratamento água indústria, agroalimentar, intercomunal, alta capacidade, conformidade, Luxemburgo",
    },
    lb: {
      title: "Industriell Waasserenthäerter | Purefy Lëtzebuerg - Héich Kapazitéit Léisungen",
      description: "Industriell Waasserbehandlungsléisunge zu Lëtzebuerg. Agro-alimentaire, Hotellerie, Interkommunalen. Héich Kapazitéit Systemer, preventiv Ënnerhalt, reglementaresch Konformitéit. Gratis Audit.",
      keywords: "industriell Waasserenthäerter, Waasserbehandlung Industrie, Agro-alimentaire, Interkommunal, héich Kapazitéit, Konformitéit, Lëtzebuerg",
    },
  },
  "/blog": {
    fr: {
      title: "Blog Purefy | Conseils et astuces sur le traitement de l'eau au Luxembourg",
      description: "Découvrez nos articles et conseils d'experts sur l'adoucissement de l'eau, les solutions anti-calcaire et l'amélioration de la qualité de votre eau au quotidien. Blog Purefy Luxembourg.",
      keywords: "blog eau, conseils adoucisseur, astuces anti-calcaire, qualité eau, articles Purefy, traitement eau Luxembourg",
    },
    pt: {
      title: "Blog Purefy | Dicas e truques sobre tratamento de água no Luxemburgo",
      description: "Descubra os nossos artigos e conselhos de especialistas sobre amaciamento de água, soluções anti-calcário e melhoria da qualidade da sua água no dia a dia. Blog Purefy Luxemburgo.",
      keywords: "blog água, dicas amaciador, truques anti-calcário, qualidade água, artigos Purefy, tratamento água Luxemburgo",
    },
    lb: {
      title: "Purefy Blog | Tipps an Tricken iwwer Waasserbehandlung zu Lëtzebuerg",
      description: "Entdeckt eis Artikelen an Experten-Tipps iwwer Waasserenthäertung, Anti-Kalk Léisungen an d'Verbesserung vun der Qualitéit vun Ärem Waasser am Alldag. Purefy Lëtzebuerg Blog.",
      keywords: "Waasser Blog, Enthäerter Tipps, Anti-Kalk Tricken, Waasser Qualitéit, Purefy Artikelen, Waasserbehandlung Lëtzebuerg",
    },
  },
  "/contact": {
    fr: {
      title: "Contact & Devis Gratuit | Purefy Luxembourg - Demandez votre analyse d'eau",
      description: "Contactez Purefy Luxembourg pour un devis gratuit et personnalisé. Analyse d'eau offerte, réponse sous 24h. Appelez-nous ou remplissez notre formulaire. Experts disponibles pour vous conseiller.",
      keywords: "contact Purefy, devis gratuit, analyse eau, formulaire contact, Luxembourg, adoucisseur eau devis, conseil personnalisé",
    },
    pt: {
      title: "Contacto & Orçamento Gratuito | Purefy Luxemburgo - Peça a sua análise de água",
      description: "Contacte a Purefy Luxemburgo para um orçamento gratuito e personalizado. Análise de água oferecida, resposta em 24h. Ligue-nos ou preencha o nosso formulário. Especialistas disponíveis para o aconselhar.",
      keywords: "contacto Purefy, orçamento gratuito, análise água, formulário contacto, Luxemburgo, amaciador água orçamento, conselho personalizado",
    },
    lb: {
      title: "Kontakt & Gratis Devis | Purefy Lëtzebuerg - Frot Är Waasseranalyse un",
      description: "Kontaktéiert Purefy Lëtzebuerg fir e gratis a personaliséierten Devis. Waasseranalyse geschenkt, Äntwert bannent 24 Stonnen. Rufft eis un oder fëllt eise Formulaire aus. Experten verfügbar fir Iech ze beroden.",
      keywords: "Kontakt Purefy, gratis Devis, Waasseranalyse, Kontakt Formulaire, Lëtzebuerg, Waasserenthäerter Devis, personaliséiert Berodung",
    },
  },
};

export const blogArticleSEO: Record<string, Record<Language, PageSEO>> = {
  "etat-des-lieux-durete-eau-luxembourg": {
    fr: {
      title: "État des lieux de la dureté de l'eau au Luxembourg | Analyse complète | Blog Purefy",
      description: "Découvrez la situation actuelle de la dureté de l'eau au Luxembourg par région. Analyse des niveaux de calcaire, impacts sur votre quotidien et solutions efficaces. Guide complet Purefy.",
      keywords: "dureté eau Luxembourg, calcaire Luxembourg, eau dure, carte dureté eau, problèmes calcaire, adoucisseur Luxembourg, SEBES, qualité eau",
    },
    pt: {
      title: "Situação da dureza da água no Luxemburgo | Análise completa | Blog Purefy",
      description: "Descubra a situação atual da dureza da água no Luxemburgo por região. Análise dos níveis de calcário, impactos no seu dia a dia e soluções eficazes. Guia completo Purefy.",
      keywords: "dureza água Luxemburgo, calcário Luxemburgo, água dura, mapa dureza água, problemas calcário, amaciador Luxemburgo, SEBES, qualidade água",
    },
    lb: {
      title: "Standbild vun der Waasserhäert zu Lëtzebuerg | Komplett Analyse | Purefy Blog",
      description: "Entdeckt déi aktuell Situatioun vun der Waasserhäert zu Lëtzebuerg no Regioun. Analyse vun de Kalkniveauen, Auswierkungen op Ären Alldag a wierksam Léisungen. Komplett Purefy Guide.",
      keywords: "Waasserhäert Lëtzebuerg, Kalk Lëtzebuerg, haardt Waasser, Kaart Waasserhäert, Kalkproblemer, Enthäerter Lëtzebuerg, SEBES, Waasserqualitéit",
    },
  },
  "situacao-dureza-agua-luxemburgo": {
    fr: {
      title: "État des lieux de la dureté de l'eau au Luxembourg | Analyse complète | Blog Purefy",
      description: "Découvrez la situation actuelle de la dureté de l'eau au Luxembourg par région. Analyse des niveaux de calcaire, impacts sur votre quotidien et solutions efficaces. Guide complet Purefy.",
      keywords: "dureté eau Luxembourg, calcaire Luxembourg, eau dure, carte dureté eau, problèmes calcaire, adoucisseur Luxembourg, SEBES, qualité eau",
    },
    pt: {
      title: "Situação da dureza da água no Luxemburgo | Análise completa | Blog Purefy",
      description: "Descubra a situação atual da dureza da água no Luxemburgo por região. Análise dos níveis de calcário, impactos no seu dia a dia e soluções eficazes. Guia completo Purefy.",
      keywords: "dureza água Luxemburgo, calcário Luxemburgo, água dura, mapa dureza água, problemas calcário, amaciador Luxemburgo, SEBES, qualidade água",
    },
    lb: {
      title: "Standbild vun der Waasserhäert zu Lëtzebuerg | Komplett Analyse | Purefy Blog",
      description: "Entdeckt déi aktuell Situatioun vun der Waasserhäert zu Lëtzebuerg no Regioun. Analyse vun de Kalkniveauen, Auswierkungen op Ären Alldag a wierksam Léisungen. Komplett Purefy Guide.",
      keywords: "Waasserhäert Lëtzebuerg, Kalk Lëtzebuerg, haardt Waasser, Kaart Waasserhäert, Kalkproblemer, Enthäerter Lëtzebuerg, SEBES, Waasserqualitéit",
    },
  },
  "standbild-waasserhaert-letzebuerg": {
    fr: {
      title: "État des lieux de la dureté de l'eau au Luxembourg | Analyse complète | Blog Purefy",
      description: "Découvrez la situation actuelle de la dureté de l'eau au Luxembourg par région. Analyse des niveaux de calcaire, impacts sur votre quotidien et solutions efficaces. Guide complet Purefy.",
      keywords: "dureté eau Luxembourg, calcaire Luxembourg, eau dure, carte dureté eau, problèmes calcaire, adoucisseur Luxembourg, SEBES, qualité eau",
    },
    pt: {
      title: "Situação da dureza da água no Luxemburgo | Análise completa | Blog Purefy",
      description: "Descubra a situação atual da dureza da água no Luxemburgo por região. Análise dos níveis de calcário, impactos no seu dia a dia e soluções eficazes. Guia completo Purefy.",
      keywords: "dureza água Luxemburgo, calcário Luxemburgo, água dura, mapa dureza água, problemas calcário, amaciador Luxemburgo, SEBES, qualidade água",
    },
    lb: {
      title: "Standbild vun der Waasserhäert zu Lëtzebuerg | Komplett Analyse | Purefy Blog",
      description: "Entdeckt déi aktuell Situatioun vun der Waasserhäert zu Lëtzebuerg no Regioun. Analyse vun de Kalkniveauen, Auswierkungen op Ären Alldag a wierksam Léisungen. Komplett Purefy Guide.",
      keywords: "Waasserhäert Lëtzebuerg, Kalk Lëtzebuerg, haardt Waasser, Kaart Waasserhäert, Kalkproblemer, Enthäerter Lëtzebuerg, SEBES, Waasserqualitéit",
    },
  },
  "utiliser-les-bienfaits-de-leau-osmosee-pour-laver-sa-voiture": {
    fr: {
      title: "Laver sa voiture à l'eau osmosée : avantages et conseils | Blog Purefy",
      description: "Découvrez comment utiliser l'eau osmosée pour laver votre voiture sans traces de calcaire. Conseils d'experts Purefy pour un résultat professionnel à domicile.",
      keywords: "eau osmosée voiture, lavage auto sans traces, eau pure lavage, calcaire carrosserie, conseils lavage voiture",
    },
    pt: {
      title: "Lavar o carro com água osmótica: vantagens e dicas | Blog Purefy",
      description: "Descubra como utilizar água osmótica para lavar o seu carro sem marcas de calcário. Dicas de especialistas Purefy para um resultado profissional em casa.",
      keywords: "água osmótica carro, lavagem auto sem marcas, água pura lavagem, calcário carroçaria, dicas lavagem carro",
    },
    lb: {
      title: "Auto mat Osmosewaasser wäschen: Virdeeler an Tipps | Purefy Blog",
      description: "Entdeckt wéi Dir Osmosewaasser benotze kënnt fir Ären Auto ouni Kalkspueren ze wäschen. Purefy Expert Tipps fir e professionellt Resultat doheem.",
      keywords: "Osmosewaasser Auto, Autowäsch ouni Spueren, rent Waasser Wäsch, Kalk Karosserie, Tipps Autowäsch",
    },
  },
  "beneficios-agua-osmotica-lavar-carro": {
    fr: {
      title: "Laver sa voiture à l'eau osmosée : avantages et conseils | Blog Purefy",
      description: "Découvrez comment utiliser l'eau osmosée pour laver votre voiture sans traces de calcaire. Conseils d'experts Purefy pour un résultat professionnel à domicile.",
      keywords: "eau osmosée voiture, lavage auto sans traces, eau pure lavage, calcaire carrosserie, conseils lavage voiture",
    },
    pt: {
      title: "Lavar o carro com água osmótica: vantagens e dicas | Blog Purefy",
      description: "Descubra como utilizar água osmótica para lavar o seu carro sem marcas de calcário. Dicas de especialistas Purefy para um resultado profissional em casa.",
      keywords: "água osmótica carro, lavagem auto sem marcas, água pura lavagem, calcário carroçaria, dicas lavagem carro",
    },
    lb: {
      title: "Auto mat Osmosewaasser wäschen: Virdeeler an Tipps | Purefy Blog",
      description: "Entdeckt wéi Dir Osmosewaasser benotze kënnt fir Ären Auto ouni Kalkspueren ze wäschen. Purefy Expert Tipps fir e professionellt Resultat doheem.",
      keywords: "Osmosewaasser Auto, Autowäsch ouni Spueren, rent Waasser Wäsch, Kalk Karosserie, Tipps Autowäsch",
    },
  },
  "virdeeler-osmosewaasser-auto-waschen": {
    fr: {
      title: "Laver sa voiture à l'eau osmosée : avantages et conseils | Blog Purefy",
      description: "Découvrez comment utiliser l'eau osmosée pour laver votre voiture sans traces de calcaire. Conseils d'experts Purefy pour un résultat professionnel à domicile.",
      keywords: "eau osmosée voiture, lavage auto sans traces, eau pure lavage, calcaire carrosserie, conseils lavage voiture",
    },
    pt: {
      title: "Lavar o carro com água osmótica: vantagens e dicas | Blog Purefy",
      description: "Descubra como utilizar água osmótica para lavar o seu carro sem marcas de calcário. Dicas de especialistas Purefy para um resultado profissional em casa.",
      keywords: "água osmótica carro, lavagem auto sem marcas, água pura lavagem, calcário carroçaria, dicas lavagem carro",
    },
    lb: {
      title: "Auto mat Osmosewaasser wäschen: Virdeeler an Tipps | Purefy Blog",
      description: "Entdeckt wéi Dir Osmosewaasser benotze kënnt fir Ären Auto ouni Kalkspueren ze wäschen. Purefy Expert Tipps fir e professionellt Resultat doheem.",
      keywords: "Osmosewaasser Auto, Autowäsch ouni Spueren, rent Waasser Wäsch, Kalk Karosserie, Tipps Autowäsch",
    },
  },
  "comment-ameliorer-le-gout-de-leau-du-robinet": {
    fr: {
      title: "Améliorer le goût de l'eau du robinet : 4 solutions efficaces | Blog Purefy",
      description: "L'eau du robinet a mauvais goût ? Découvrez nos 4 astuces pour améliorer la qualité et le goût de votre eau. Solutions Purefy pour une eau pure et agréable.",
      keywords: "goût eau robinet, améliorer eau, eau mauvais goût, chlore eau, filtre eau, adoucisseur goût",
    },
    pt: {
      title: "Melhorar o sabor da água da torneira: 4 soluções eficazes | Blog Purefy",
      description: "A água da torneira tem mau sabor? Descubra as nossas 4 dicas para melhorar a qualidade e o sabor da sua água. Soluções Purefy para uma água pura e agradável.",
      keywords: "sabor água torneira, melhorar água, água mau sabor, cloro água, filtro água, amaciador sabor",
    },
    lb: {
      title: "De Goût vum Krunn-Waasser verbesseren: 4 effizient Léisungen | Purefy Blog",
      description: "Huet d'Krunn-Waasser e schlechte Goût? Entdeckt eis 4 Tipps fir d'Qualitéit an de Goût vun Ärem Waasser ze verbesseren. Purefy Léisunge fir rent an agreabelt Waasser.",
      keywords: "Goût Krunn-Waasser, Waasser verbesseren, Waasser schlechte Goût, Chlor Waasser, Waasserfilter, Enthäerter Goût",
    },
  },
  "dicas-melhorar-sabor-agua-torneira": {
    fr: {
      title: "Améliorer le goût de l'eau du robinet : 4 solutions efficaces | Blog Purefy",
      description: "L'eau du robinet a mauvais goût ? Découvrez nos 4 astuces pour améliorer la qualité et le goût de votre eau. Solutions Purefy pour une eau pure et agréable.",
      keywords: "goût eau robinet, améliorer eau, eau mauvais goût, chlore eau, filtre eau, adoucisseur goût",
    },
    pt: {
      title: "Melhorar o sabor da água da torneira: 4 soluções eficazes | Blog Purefy",
      description: "A água da torneira tem mau sabor? Descubra as nossas 4 dicas para melhorar a qualidade e o sabor da sua água. Soluções Purefy para uma água pura e agradável.",
      keywords: "sabor água torneira, melhorar água, água mau sabor, cloro água, filtro água, amaciador sabor",
    },
    lb: {
      title: "De Goût vum Krunn-Waasser verbesseren: 4 effizient Léisungen | Purefy Blog",
      description: "Huet d'Krunn-Waasser e schlechte Goût? Entdeckt eis 4 Tipps fir d'Qualitéit an de Goût vun Ärem Waasser ze verbesseren. Purefy Léisunge fir rent an agreabelt Waasser.",
      keywords: "Goût Krunn-Waasser, Waasser verbesseren, Waasser schlechte Goût, Chlor Waasser, Waasserfilter, Enthäerter Goût",
    },
  },
  "tipps-krunn-waasser-goût-verbesseren": {
    fr: {
      title: "Améliorer le goût de l'eau du robinet : 4 solutions efficaces | Blog Purefy",
      description: "L'eau du robinet a mauvais goût ? Découvrez nos 4 astuces pour améliorer la qualité et le goût de votre eau. Solutions Purefy pour une eau pure et agréable.",
      keywords: "goût eau robinet, améliorer eau, eau mauvais goût, chlore eau, filtre eau, adoucisseur goût",
    },
    pt: {
      title: "Melhorar o sabor da água da torneira: 4 soluções eficazes | Blog Purefy",
      description: "A água da torneira tem mau sabor? Descubra as nossas 4 dicas para melhorar a qualidade e o sabor da sua água. Soluções Purefy para uma água pura e agradável.",
      keywords: "sabor água torneira, melhorar água, água mau sabor, cloro água, filtro água, amaciador sabor",
    },
    lb: {
      title: "De Goût vum Krunn-Waasser verbesseren: 4 effizient Léisungen | Purefy Blog",
      description: "Huet d'Krunn-Waasser e schlechte Goût? Entdeckt eis 4 Tipps fir d'Qualitéit an de Goût vun Ärem Waasser ze verbesseren. Purefy Léisunge fir rent an agreabelt Waasser.",
      keywords: "Goût Krunn-Waasser, Waasser verbesseren, Waasser schlechte Goût, Chlor Waasser, Waasserfilter, Enthäerter Goût",
    },
  },
  "peut-on-cuisiner-avec-de-leau-adoucie": {
    fr: {
      title: "Cuisiner avec de l'eau adoucie : ce qu'il faut savoir | Blog Purefy",
      description: "Est-il sûr de cuisiner avec de l'eau adoucie ? Découvrez les avantages et considérations pour utiliser l'eau adoucie en cuisine. Conseils d'experts Purefy.",
      keywords: "cuisiner eau adoucie, eau douce cuisine, sodium eau, café eau douce, thé eau adoucie, qualité cuisson",
    },
    pt: {
      title: "Cozinhar com água amaciada: o que precisa saber | Blog Purefy",
      description: "É seguro cozinhar com água amaciada? Descubra as vantagens e considerações para utilizar água amaciada na cozinha. Dicas de especialistas Purefy.",
      keywords: "cozinhar água amaciada, água macia cozinha, sódio água, café água macia, chá água amaciada, qualidade cozedura",
    },
    lb: {
      title: "Mat enthäertem Waasser kachen: wat Dir wësse musst | Purefy Blog",
      description: "Ass et sécher mat enthäertem Waasser ze kachen? Entdeckt d'Virdeeler an d'Considératiounen fir enthäert Waasser an der Kichen ze benotzen. Purefy Expert Tipps.",
      keywords: "kachen enthäert Waasser, weeches Waasser Kichen, Natrium Waasser, Kaffi weeches Waasser, Téi enthäert Waasser, Kach Qualitéit",
    },
  },
  "cozinhar-agua-amaciada": {
    fr: {
      title: "Cuisiner avec de l'eau adoucie : ce qu'il faut savoir | Blog Purefy",
      description: "Est-il sûr de cuisiner avec de l'eau adoucie ? Découvrez les avantages et considérations pour utiliser l'eau adoucie en cuisine. Conseils d'experts Purefy.",
      keywords: "cuisiner eau adoucie, eau douce cuisine, sodium eau, café eau douce, thé eau adoucie, qualité cuisson",
    },
    pt: {
      title: "Cozinhar com água amaciada: o que precisa saber | Blog Purefy",
      description: "É seguro cozinhar com água amaciada? Descubra as vantagens e considerações para utilizar água amaciada na cozinha. Dicas de especialistas Purefy.",
      keywords: "cozinhar água amaciada, água macia cozinha, sódio água, café água macia, chá água amaciada, qualidade cozedura",
    },
    lb: {
      title: "Mat enthäertem Waasser kachen: wat Dir wësse musst | Purefy Blog",
      description: "Ass et sécher mat enthäertem Waasser ze kachen? Entdeckt d'Virdeeler an d'Considératiounen fir enthäert Waasser an der Kichen ze benotzen. Purefy Expert Tipps.",
      keywords: "kachen enthäert Waasser, weeches Waasser Kichen, Natrium Waasser, Kaffi weeches Waasser, Téi enthäert Waasser, Kach Qualitéit",
    },
  },
  "kachen-mat-enthaertem-waasser": {
    fr: {
      title: "Cuisiner avec de l'eau adoucie : ce qu'il faut savoir | Blog Purefy",
      description: "Est-il sûr de cuisiner avec de l'eau adoucie ? Découvrez les avantages et considérations pour utiliser l'eau adoucie en cuisine. Conseils d'experts Purefy.",
      keywords: "cuisiner eau adoucie, eau douce cuisine, sodium eau, café eau douce, thé eau adoucie, qualité cuisson",
    },
    pt: {
      title: "Cozinhar com água amaciada: o que precisa saber | Blog Purefy",
      description: "É seguro cozinhar com água amaciada? Descubra as vantagens e considerações para utilizar água amaciada na cozinha. Dicas de especialistas Purefy.",
      keywords: "cozinhar água amaciada, água macia cozinha, sódio água, café água macia, chá água amaciada, qualidade cozedura",
    },
    lb: {
      title: "Mat enthäertem Waasser kachen: wat Dir wësse musst | Purefy Blog",
      description: "Ass et sécher mat enthäertem Waasser ze kachen? Entdeckt d'Virdeeler an d'Considératiounen fir enthäert Waasser an der Kichen ze benotzen. Purefy Expert Tipps.",
      keywords: "kachen enthäert Waasser, weeches Waasser Kichen, Natrium Waasser, Kaffi weeches Waasser, Téi enthäert Waasser, Kach Qualitéit",
    },
  },
};

const defaultSEO: Record<Language, PageSEO> = {
  fr: {
    title: "Purefy Luxembourg - Adoucisseurs d'eau professionnels",
    description: "Purefy Luxembourg, expert en traitement de l'eau au Luxembourg. Adoucisseurs d'eau professionnels pour particuliers, entreprises et industries. Garantie à vie, économies jusqu'à 650€/an.",
    keywords: "adoucisseur eau Luxembourg, traitement eau, anti-calcaire, eau douce, Purefy",
  },
  pt: {
    title: "Purefy Luxemburgo - Amaciadores de água profissionais",
    description: "Purefy Luxemburgo, especialistas em tratamento de água no Luxemburgo. Amaciadores de água profissionais para residências, empresas e indústrias. Garantia vitalícia, poupanças até 650€/ano.",
    keywords: "amaciador água Luxemburgo, tratamento água, anti-calcário, água macia, Purefy",
  },
  lb: {
    title: "Purefy Lëtzebuerg - Professionell Waasserenthäerter",
    description: "Purefy Lëtzebuerg, Expert am Waassertraitement zu Lëtzebuerg. Professionell Waasserenthäerter fir Privatpersounen, Entreprisen an Industrien. Lieweg Garantie, Erspuernisser bis zu 650€/Joer.",
    keywords: "Waasserenthäerter Lëtzebuerg, Waassertraitement, Anti-Kalk, weeches Waasser, Purefy",
  },
};

export function getSiteInfo(language: Language) {
  return siteInfo[language];
}

export function getDefaultSEO(language: Language): PageSEO {
  return defaultSEO[language];
}

export function getPageSEO(path: string, language: Language): PageSEO {
  const normalizedPath = path === "" ? "/" : path;
  
  if (pageSEO[normalizedPath]) {
    return pageSEO[normalizedPath][language];
  }
  
  const stripLanguagePrefix = (p: string): string => {
    if (p.startsWith("/pt/")) return p.replace("/pt", "");
    if (p.startsWith("/lu/")) return p.replace("/lu", "");
    return p;
  };
  
  const pathWithoutLang = stripLanguagePrefix(normalizedPath);
  
  if (pathWithoutLang.startsWith("/blog/")) {
    const articleId = pathWithoutLang.replace("/blog/", "");
    if (blogArticleSEO[articleId]) {
      return blogArticleSEO[articleId][language];
    }
  }
  
  return defaultSEO[language];
}
