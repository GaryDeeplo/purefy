import { useRoute } from "wouter";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Badge } from "@/components/ui/badge";
import { Clock, ArrowLeft } from "lucide-react";
import { Link } from "wouter";
import blogImage from "@assets/generated_images/Car_washing_blog_article_3e23ba62.webp";
import tapWaterImage from "@assets/stock_images/clean_glass_of_fresh_3b693c0d.webp";
import cookingWaterImage from "@assets/stock_images/cooking_with_water_i_a6c0cb79.webp";
import waterHardnessImage from "@assets/stock_images/water_hardness_testi_4a5f2f87.jpg";
import Reveal from "@/components/Reveal";
import { fadeInUp } from "@/lib/animations";
import { useTranslation, type Language } from "@/lib/i18n";
import { buildLocalizedPath } from "@/lib/languageRouting";

type ArticleData = {
  title: string;
  content: string;
  category: string;
  author: string;
  readTime: string;
  date: string;
  image?: string;
};

type ArticleId = 
  | "etat-des-lieux-durete-eau-luxembourg" 
  | "utiliser-les-bienfaits-de-leau-osmosee-pour-laver-sa-voiture" 
  | "comment-ameliorer-le-gout-de-leau-du-robinet" 
  | "peut-on-cuisiner-avec-de-leau-adoucie"
  | "situacao-dureza-agua-luxemburgo"
  | "beneficios-agua-osmotica-lavar-carro"
  | "dicas-melhorar-sabor-agua-torneira"
  | "cozinhar-agua-amaciada"
  | "standbild-waasserhaert-letzebuerg"
  | "virdeeler-osmosewaasser-auto-waschen"
  | "tipps-krunn-waasser-goût-verbesseren"
  | "kachen-mat-enthaertem-waasser";

const articles: Record<Language, Partial<Record<ArticleId, ArticleData>>> = {
  fr: {
    "etat-des-lieux-durete-eau-luxembourg": {
      title: "État des lieux de la dureté de l'eau au Luxembourg",
      content: `Le Luxembourg, petit pays au cœur de l'Europe, fait face à un défi que connaissent la majorité de ses habitants : une eau particulièrement calcaire. Cet article vous propose un état des lieux complet de la situation de la dureté de l'eau dans notre pays, ses origines géologiques, ses impacts sur votre quotidien, et les solutions efficaces pour y remédier.

## Qu'est-ce que la dureté de l'eau ?

La dureté de l'eau est une mesure de sa concentration en minéraux, principalement le calcium et le magnésium. Elle s'exprime généralement en degrés français (°fH) ou en degrés allemands (°dH). Une eau est considérée comme douce en dessous de 15°fH, moyennement dure entre 15 et 30°fH, et dure au-delà de 30°fH.

Au Luxembourg, la dureté moyenne de l'eau se situe entre 20 et 35°fH selon les régions, ce qui classe notre eau dans la catégorie "dure à très dure". Cette caractéristique n'est pas sans conséquence pour les ménages et les entreprises du pays.

## La situation géographique au Luxembourg

### Les régions les plus touchées

La dureté de l'eau varie considérablement d'une commune à l'autre au Luxembourg. Voici un aperçu des principales zones :

**Luxembourg-Ville et ses environs** : La capitale présente une eau particulièrement calcaire, avec des valeurs oscillant entre 25 et 32°fH. Les quartiers de Bonnevoie, Gasperich et Kirchberg sont particulièrement concernés.

**Le Sud du pays (Minette)** : Les communes de Esch-sur-Alzette, Dudelange, Differdange et Bettembourg affichent des niveaux élevés de calcaire, souvent supérieurs à 28°fH. Cette situation s'explique par la nature géologique du sol, riche en formations calcaires.

**Le Centre** : Strassen, Bertrange, Hesperange et Sandweiler présentent également une eau dure, avec des valeurs moyennes de 25 à 30°fH.

**Le Nord (Éislek)** : Paradoxalement, le nord du pays bénéficie généralement d'une eau légèrement plus douce, avec des valeurs comprises entre 18 et 25°fH, grâce à des formations géologiques différentes.

### Origine géologique de la dureté

Le Luxembourg repose principalement sur des formations géologiques datant du Trias et du Jurassique. Les couches de calcaire et de dolomie présentes dans le sous-sol dissolvent naturellement le calcium et le magnésium dans l'eau souterraine. C'est ce phénomène naturel qui explique la dureté particulière de notre eau.

Les nappes phréatiques qui alimentent une grande partie de notre réseau d'eau potable traversent ces formations calcaires, s'enrichissant au passage en minéraux. Si ce processus est entièrement naturel et ne présente aucun danger pour la santé, il pose des problèmes pratiques considérables.

## Les impacts concrets sur votre quotidien

### Sur vos appareils électroménagers

Le calcaire est l'ennemi numéro un de vos appareils électroménagers. Les dépôts de tartre s'accumulent progressivement dans :

- **Les chauffe-eau** : Le calcaire forme une couche isolante qui réduit l'efficacité de chauffe et augmente votre consommation d'énergie de 15 à 25%.
- **Les machines à laver** : Les résistances s'entartrent, réduisant la durée de vie de l'appareil de plusieurs années.
- **Les lave-vaisselle** : Les bras de lavage se bouchent, les verres ressortent tachés et opaques.
- **Les bouilloires et cafetières** : Ces appareils accumulent rapidement des dépôts blancs qui affectent le goût des boissons.

On estime qu'un ménage luxembourgeois perd en moyenne 400 à 650 euros par an à cause du calcaire, entre surconsommation énergétique, produits détartrants et remplacement prématuré d'appareils.

### Sur la plomberie et les canalisations

Les canalisations d'eau chaude sont particulièrement vulnérables. Au fil du temps, le diamètre intérieur des tuyaux se réduit à cause des dépôts calcaires, diminuant le débit d'eau et augmentant la pression nécessaire. Dans les cas extrêmes, des tuyaux peuvent se boucher complètement, nécessitant des travaux coûteux.

Les robinets et pommeaux de douche perdent également en efficacité. Les petits orifices se bouchent, créant des jets irréguliers et peu agréables.

### Sur votre confort personnel

L'eau calcaire n'épargne pas non plus votre corps :

- **La peau** : L'eau dure assèche la peau et peut aggraver les problèmes dermatologiques comme l'eczéma ou le psoriasis.
- **Les cheveux** : Ils deviennent ternes, cassants et difficiles à coiffer.
- **Le linge** : Les vêtements lavés à l'eau dure perdent leur souplesse et leurs couleurs s'estompent plus rapidement.

### Sur l'entretien ménager

Le nettoyage devient plus laborieux avec une eau calcaire. Les traces blanches sur les parois de douche, les robinets et la vaisselle nécessitent l'utilisation de produits détartrants agressifs et un effort supplémentaire. Les salles de bain et cuisines demandent un entretien plus fréquent.

## La réglementation et les analyses officielles

Le syndicat des eaux SEBES et les différentes communes luxembourgeoises effectuent régulièrement des analyses de la qualité de l'eau. Ces rapports, accessibles au public, confirment année après année les niveaux élevés de calcaire dans notre eau.

Il est important de noter que la dureté de l'eau n'est pas réglementée en tant que paramètre de qualité pour la santé. L'eau calcaire reste parfaitement potable et sans danger. Cependant, ses effets néfastes sur les installations et le confort quotidien sont bien réels.

## Les solutions efficaces contre le calcaire

### L'adoucisseur d'eau : la solution complète

L'installation d'un adoucisseur d'eau représente la solution la plus efficace et la plus durable pour traiter le problème du calcaire. Ces appareils fonctionnent par échange d'ions : les ions calcium et magnésium responsables de la dureté sont remplacés par des ions sodium.

Les avantages d'un adoucisseur sont nombreux :
- Protection totale de toutes vos installations
- Économies substantielles sur le long terme
- Confort amélioré pour la peau et les cheveux
- Linge plus doux et plus coloré
- Nettoyage facilité

### Pourquoi choisir Purefy ?

Chez Purefy, nous sommes spécialistes du traitement de l'eau au Luxembourg depuis de nombreuses années. Nous proposons des adoucisseurs adaptés à toutes les tailles de foyers et à tous les besoins, des particuliers aux entreprises et industries.

Notre approche inclut :
- Une analyse gratuite de la qualité de votre eau
- Un dimensionnement précis selon votre consommation
- Une installation professionnelle par nos techniciens certifiés
- Une garantie à vie sur nos équipements
- Un service de maintenance préventive

## Conclusion : agir maintenant pour votre confort

La dureté de l'eau au Luxembourg est une réalité avec laquelle nous devons composer. Mais loin d'être une fatalité, ce problème dispose aujourd'hui de solutions éprouvées et accessibles. Investir dans un système d'adoucissement d'eau, c'est protéger votre habitation, réaliser des économies durables et améliorer significativement votre qualité de vie au quotidien.

N'attendez pas que le calcaire endommage vos appareils ou votre plomberie. [Contactez-nous dès aujourd'hui](mailto:contact@purefy.lu) pour une évaluation gratuite de votre situation et découvrez comment Purefy peut transformer la qualité de votre eau.`,
      category: "Conseils et astuces contre le calcaire",
      author: "Mégane de Purefy",
      readTime: "8 minutes",
      date: "28 novembre 2025",
      image: waterHardnessImage,
    },
    "utiliser-les-bienfaits-de-leau-osmosee-pour-laver-sa-voiture": {
      title: "Utiliser les bienfaits de l'eau osmosée pour laver sa voiture",
      content: `Si vous êtes un propriétaire de voiture soucieux de son apparence, vous savez à quel point il est important de la laver régulièrement. Mais avez-vous déjà envisagé d'utiliser de l'eau osmosée pour laver votre voiture ?

## Qu'est-ce que l'eau osmosée ?

L'eau osmosée est une eau purifiée par un processus d'osmose inverse qui élimine les minéraux, les impuretés et autres contaminants. Le résultat est une eau pure, sans calcaire ni résidus.

## Les avantages pour le lavage automobile

### 1. Aucune trace de calcaire

L'eau osmosée ne laisse aucune trace blanche sur la carrosserie de votre véhicule après séchage. Vous obtenez une finition impeccable sans avoir à essuyer.

### 2. Protection de la peinture

Sans minéraux agressifs, l'eau osmosée est plus douce pour la peinture de votre voiture. Elle aide à préserver l'éclat et la brillance de la carrosserie.

### 3. Économies de produits

Vous aurez besoin de moins de produits de lavage et de séchage, car l'eau osmosée rince mieux et ne nécessite pas de séchage intensif.

## Comment utiliser l'eau osmosée pour laver votre voiture ?

1. Commencez par rincer votre véhicule avec de l'eau osmosée
2. Appliquez votre shampooing automobile habituel
3. Rincez abondamment avec de l'eau osmosée
4. Laissez sécher naturellement ou utilisez un chiffon microfibre

## Conclusion

L'eau osmosée est un excellent choix pour les passionnés d'automobile qui souhaitent obtenir des résultats professionnels. Si vous possédez déjà un système d'adoucissement d'eau Purefy, vous êtes déjà sur la bonne voie !`,
      category: "Conseils et astuces contre le calcaire",
      author: "Mégane de Purefy",
      readTime: "3 minutes",
      date: "14 octobre 2025",
      image: blogImage,
    },
    "comment-ameliorer-le-gout-de-leau-du-robinet": {
      title: "Nos astuces pour améliorer le goût de l'eau du robinet",
      content: `L'eau du robinet peut parfois avoir un goût désagréable qui peut gêner la consommation quotidienne. Cela peut être dû à une variété de facteurs tels que la qualité de l'eau, les tuyaux en plomb, les impuretés, ou simplement un excès de chlore.

## Pourquoi l'eau du robinet a-t-elle mauvais goût ?

Le goût de l'eau du robinet peut être affecté par plusieurs facteurs : le chlore utilisé pour la désinfection, les minéraux présents naturellement dans l'eau, ou les impuretés qui s'accumulent dans les canalisations.

## Solutions pour améliorer le goût

### 1. Installer un adoucisseur d'eau

Un adoucisseur d'eau élimine le calcaire et les minéraux qui donnent un goût désagréable à l'eau. C'est la solution la plus complète et durable.

### 2. Utiliser un filtre à charbon actif

Les filtres à charbon actif peuvent éliminer le chlore et certaines impuretés, améliorant ainsi le goût de l'eau.

### 3. Laisser l'eau s'aérer

Simplement laisser l'eau reposer dans une carafe pendant quelques heures peut permettre au chlore de s'évaporer.

### 4. Ajouter du citron

Une tranche de citron peut masquer les goûts désagréables tout en ajoutant une touche rafraîchissante.

## La solution Purefy

Avec un système d'adoucissement d'eau Purefy, vous profitez d'une eau pure et agréable au goût directement de votre robinet. Plus besoin d'acheter de l'eau en bouteille !`,
      category: "Conseils et astuces contre le calcaire",
      author: "Mégane de Purefy",
      readTime: "2 minutes",
      date: "5 septembre 2025",
      image: tapWaterImage,
    },
    "peut-on-cuisiner-avec-de-leau-adoucie": {
      title: "Ce qu'il faut savoir avant de cuisiner avec de l'eau adoucie",
      content: `Beaucoup de gens hésitent à utiliser de l'eau adoucie pour leur cuisine. Mais peut-on vraiment cuisiner avec de l'eau adoucie ?

## L'eau adoucie est-elle sûre pour la cuisine ?

Oui, l'eau adoucie est parfaitement sûre pour la cuisine et la consommation. Le processus d'adoucissement remplace simplement le calcium et le magnésium par du sodium, en quantités minimes.

## Les avantages de cuisiner avec de l'eau adoucie

### 1. Meilleur goût des aliments

L'eau adoucie peut améliorer le goût de vos plats en éliminant les minéraux qui peuvent altérer les saveurs.

### 2. Thé et café de meilleure qualité

Votre thé et votre café auront un goût plus pur sans les minéraux de l'eau dure.

### 3. Protection de vos ustensiles

L'eau adoucie ne laisse pas de dépôts calcaires sur vos casseroles, bouilloires et machines à café.

## Considérations à prendre en compte

### Teneur en sodium

Pour les personnes qui doivent surveiller leur consommation de sodium, il est bon de savoir que l'eau adoucie contient une petite quantité de sodium supplémentaire.

### Robinet d'eau non adoucie

Certaines installations Purefy peuvent inclure un robinet séparé d'eau non adoucie pour la cuisine, si vous le souhaitez.

## Conclusion

Cuisiner avec de l'eau adoucie est non seulement sûr, mais offre également plusieurs avantages. Avec Purefy, vous profitez d'une eau de qualité pour tous vos besoins domestiques.`,
      category: "Conseils et astuces contre le calcaire",
      author: "Mégane de Purefy",
      readTime: "3 minutes",
      date: "22 août 2025",
      image: cookingWaterImage,
    },
  },
  pt: {
    "situacao-dureza-agua-luxemburgo": {
      title: "Situação da dureza da água no Luxemburgo",
      content: `O Luxemburgo, pequeno país no coração da Europa, enfrenta um desafio que a maioria dos seus habitantes conhece: uma água particularmente calcária. Este artigo propõe-lhe um panorama completo da situação da dureza da água no nosso país, as suas origens geológicas, os seus impactos no seu dia a dia e as soluções eficazes para remediar a situação.

## O que é a dureza da água?

A dureza da água é uma medida da sua concentração em minerais, principalmente cálcio e magnésio. Expressa-se geralmente em graus franceses (°fH) ou em graus alemães (°dH). Uma água é considerada macia abaixo de 15°fH, moderadamente dura entre 15 e 30°fH, e dura acima de 30°fH.

No Luxemburgo, a dureza média da água situa-se entre 20 e 35°fH conforme as regiões, o que classifica a nossa água na categoria "dura a muito dura". Esta característica não é sem consequências para os lares e empresas do país.

## A situação geográfica no Luxemburgo

### As regiões mais afetadas

A dureza da água varia consideravelmente de uma comuna para outra no Luxemburgo. Eis uma visão geral das principais zonas:

**Cidade do Luxemburgo e arredores**: A capital apresenta uma água particularmente calcária, com valores oscilando entre 25 e 32°fH. Os bairros de Bonnevoie, Gasperich e Kirchberg são particularmente afetados.

**O Sul do país (Minette)**: As comunas de Esch-sur-Alzette, Dudelange, Differdange e Bettembourg apresentam níveis elevados de calcário, frequentemente superiores a 28°fH. Esta situação explica-se pela natureza geológica do solo, rico em formações calcárias.

**O Centro**: Strassen, Bertrange, Hesperange e Sandweiler apresentam igualmente uma água dura, com valores médios de 25 a 30°fH.

**O Norte (Éislek)**: Paradoxalmente, o norte do país beneficia geralmente de uma água ligeiramente mais macia, com valores compreendidos entre 18 e 25°fH, graças a formações geológicas diferentes.

### Origem geológica da dureza

O Luxemburgo assenta principalmente sobre formações geológicas datando do Triássico e do Jurássico. As camadas de calcário e dolomite presentes no subsolo dissolvem naturalmente o cálcio e o magnésio na água subterrânea. É este fenómeno natural que explica a dureza particular da nossa água.

Os lençóis freáticos que alimentam grande parte da nossa rede de água potável atravessam estas formações calcárias, enriquecendo-se com minerais. Se este processo é inteiramente natural e não apresenta nenhum perigo para a saúde, coloca problemas práticos consideráveis.

## Os impactos concretos no seu dia a dia

### Nos seus eletrodomésticos

O calcário é o inimigo número um dos seus eletrodomésticos. Os depósitos de calcário acumulam-se progressivamente em:

- **Os esquentadores**: O calcário forma uma camada isolante que reduz a eficiência de aquecimento e aumenta o seu consumo de energia de 15 a 25%.
- **As máquinas de lavar**: As resistências calcificam-se, reduzindo a vida útil do aparelho em vários anos.
- **As máquinas de lavar loiça**: Os braços de lavagem entopem, os copos saem manchados e opacos.
- **As chaleiras e máquinas de café**: Estes aparelhos acumulam rapidamente depósitos brancos que afetam o sabor das bebidas.

Estima-se que um lar luxemburguês perde em média 400 a 650 euros por ano devido ao calcário, entre consumo excessivo de energia, produtos descalcificantes e substituição prematura de aparelhos.

### Na canalização

As canalizações de água quente são particularmente vulneráveis. Com o tempo, o diâmetro interior dos tubos reduz-se devido aos depósitos calcários, diminuindo o caudal de água e aumentando a pressão necessária. Em casos extremos, tubos podem entupir completamente, necessitando de obras dispendiosas.

As torneiras e chuveiros também perdem eficiência. Os pequenos orifícios entopem, criando jatos irregulares e desagradáveis.

### No seu conforto pessoal

A água calcária também não poupa o seu corpo:

- **A pele**: A água dura seca a pele e pode agravar problemas dermatológicos como eczema ou psoríase.
- **O cabelo**: Torna-se baço, quebradiço e difícil de pentear.
- **A roupa**: As roupas lavadas em água dura perdem a sua maciez e as cores desbotam mais rapidamente.

### Na manutenção doméstica

A limpeza torna-se mais trabalhosa com água calcária. As marcas brancas nas paredes do duche, torneiras e loiça exigem a utilização de produtos descalcificantes agressivos e um esforço adicional. As casas de banho e cozinhas requerem uma manutenção mais frequente.

## A regulamentação e as análises oficiais

O sindicato das águas SEBES e as diferentes comunas luxemburguesas efetuam regularmente análises da qualidade da água. Estes relatórios, acessíveis ao público, confirmam ano após ano os níveis elevados de calcário na nossa água.

É importante notar que a dureza da água não é regulamentada como parâmetro de qualidade para a saúde. A água calcária permanece perfeitamente potável e sem perigo. No entanto, os seus efeitos nefastos nas instalações e no conforto diário são bem reais.

## As soluções eficazes contra o calcário

### O amaciador de água: a solução completa

A instalação de um amaciador de água representa a solução mais eficaz e mais duradoura para tratar o problema do calcário. Estes aparelhos funcionam por troca iónica: os iões cálcio e magnésio responsáveis pela dureza são substituídos por iões sódio.

As vantagens de um amaciador são numerosas:
- Proteção total de todas as suas instalações
- Poupanças substanciais a longo prazo
- Conforto melhorado para a pele e o cabelo
- Roupa mais macia e mais colorida
- Limpeza facilitada

### Porquê escolher a Purefy?

Na Purefy, somos especialistas no tratamento de água no Luxemburgo há muitos anos. Propomos amaciadores adaptados a todos os tamanhos de lares e a todas as necessidades, dos particulares às empresas e indústrias.

A nossa abordagem inclui:
- Uma análise gratuita da qualidade da sua água
- Um dimensionamento preciso segundo o seu consumo
- Uma instalação profissional pelos nossos técnicos certificados
- Uma garantia vitalícia nos nossos equipamentos
- Um serviço de manutenção preventiva

## Conclusão: agir agora para o seu conforto

A dureza da água no Luxemburgo é uma realidade com a qual devemos conviver. Mas longe de ser uma fatalidade, este problema dispõe hoje de soluções comprovadas e acessíveis. Investir num sistema de amaciamento de água é proteger a sua habitação, realizar poupanças duradouras e melhorar significativamente a sua qualidade de vida no dia a dia.

Não espere que o calcário danifique os seus aparelhos ou a sua canalização. [Contacte-nos hoje](mailto:contact@purefy.lu) para uma avaliação gratuita da sua situação e descubra como a Purefy pode transformar a qualidade da sua água.`,
      category: "Dicas e truques contra o calcário",
      author: "Mégane de Purefy",
      readTime: "8 minutos",
      date: "28 novembro 2025",
      image: waterHardnessImage,
    },
    "beneficios-agua-osmotica-lavar-carro": {
      title: "Utilizar os benefícios da água osmótica para lavar o carro",
      content: `Se é proprietário de um carro e se preocupa com a sua aparência, sabe o quão importante é lavá-lo regularmente. Mas já considerou utilizar água osmótica para lavar o seu carro?

## O que é a água osmótica?

A água osmótica é uma água purificada através de um processo de osmose inversa que elimina os minerais, impurezas e outros contaminantes. O resultado é uma água pura, sem calcário nem resíduos.

## As vantagens para a lavagem automóvel

### 1. Nenhuma marca de calcário

A água osmótica não deixa nenhuma marca branca na carroçaria do seu veículo após a secagem. Obtém um acabamento impecável sem ter de limpar.

### 2. Proteção da pintura

Sem minerais agressivos, a água osmótica é mais suave para a pintura do seu carro. Ajuda a preservar o brilho da carroçaria.

### 3. Poupança de produtos

Vai precisar de menos produtos de lavagem e secagem, pois a água osmótica enxagua melhor e não necessita de secagem intensiva.

## Como utilizar a água osmótica para lavar o seu carro?

1. Comece por enxaguar o seu veículo com água osmótica
2. Aplique o seu champô automóvel habitual
3. Enxague abundantemente com água osmótica
4. Deixe secar naturalmente ou utilize um pano de microfibra

## Conclusão

A água osmótica é uma excelente escolha para os apaixonados por automóveis que desejam obter resultados profissionais. Se já possui um sistema de amaciamento de água Purefy, está no caminho certo!`,
      category: "Dicas e truques contra o calcário",
      author: "Mégane de Purefy",
      readTime: "3 minutos",
      date: "14 outubro 2025",
      image: blogImage,
    },
    "dicas-melhorar-sabor-agua-torneira": {
      title: "As nossas dicas para melhorar o sabor da água da torneira",
      content: `A água da torneira pode por vezes ter um sabor desagradável que pode dificultar o consumo diário. Isto pode dever-se a uma variedade de fatores como a qualidade da água, os tubos de chumbo, as impurezas, ou simplesmente um excesso de cloro.

## Porque é que a água da torneira tem mau sabor?

O sabor da água da torneira pode ser afetado por vários fatores: o cloro utilizado para a desinfeção, os minerais presentes naturalmente na água, ou as impurezas que se acumulam nas canalizações.

## Soluções para melhorar o sabor

### 1. Instalar um amaciador de água

Um amaciador de água elimina o calcário e os minerais que dão um sabor desagradável à água. É a solução mais completa e duradoura.

### 2. Utilizar um filtro de carvão ativado

Os filtros de carvão ativado podem eliminar o cloro e certas impurezas, melhorando assim o sabor da água.

### 3. Deixar a água arejar

Simplesmente deixar a água repousar num jarro durante algumas horas pode permitir que o cloro evapore.

### 4. Adicionar limão

Uma rodela de limão pode mascarar os sabores desagradáveis enquanto adiciona um toque refrescante.

## A solução Purefy

Com um sistema de amaciamento de água Purefy, desfruta de uma água pura e agradável ao paladar diretamente da sua torneira. Não precisa mais de comprar água engarrafada!`,
      category: "Dicas e truques contra o calcário",
      author: "Mégane de Purefy",
      readTime: "2 minutos",
      date: "5 setembro 2025",
      image: tapWaterImage,
    },
    "cozinhar-agua-amaciada": {
      title: "O que saber antes de cozinhar com água amaciada",
      content: `Muitas pessoas hesitam em utilizar água amaciada na cozinha. Mas pode-se realmente cozinhar com água amaciada?

## A água amaciada é segura para cozinhar?

Sim, a água amaciada é perfeitamente segura para cozinhar e para consumo. O processo de amaciamento simplesmente substitui o cálcio e o magnésio por sódio, em quantidades mínimas.

## As vantagens de cozinhar com água amaciada

### 1. Melhor sabor dos alimentos

A água amaciada pode melhorar o sabor dos seus pratos eliminando os minerais que podem alterar os sabores.

### 2. Chá e café de melhor qualidade

O seu chá e café terão um sabor mais puro sem os minerais da água dura.

### 3. Proteção dos seus utensílios

A água amaciada não deixa depósitos calcários nas suas panelas, chaleiras e máquinas de café.

## Considerações a ter em conta

### Teor de sódio

Para as pessoas que devem vigiar o seu consumo de sódio, é bom saber que a água amaciada contém uma pequena quantidade de sódio adicional.

### Torneira de água não amaciada

Algumas instalações Purefy podem incluir uma torneira separada de água não amaciada para a cozinha, se o desejar.

## Conclusão

Cozinhar com água amaciada não só é seguro, como também oferece várias vantagens. Com a Purefy, desfruta de uma água de qualidade para todas as suas necessidades domésticas.`,
      category: "Dicas e truques contra o calcário",
      author: "Mégane de Purefy",
      readTime: "3 minutos",
      date: "22 agosto 2025",
      image: cookingWaterImage,
    },
  },
  lb: {
    "standbild-waasserhaert-letzebuerg": {
      title: "Standbild vun der Waasserhäert zu Lëtzebuerg",
      content: `Lëtzebuerg, e klengt Land am Häerz vun Europa, steet virun enger Erausfuerderung déi déi meescht Awunner kennen: e besonnesch kalkhaltegt Waasser. Dësen Artikel bitt Iech e komplett Iwwerbléck iwwer d'Situatioun vun der Waasserhäert an eisem Land, hir geologesch Originen, hir Auswierkungen op Ären Alldag, a wierksam Léisunge fir d'Situatioun ze verbesseren.

## Wat ass Waasserhäert?

D'Waasserhäert ass eng Mooss vun der Konzentration vu Mineraler, haaptsächlech Kalzium a Magnesium. Si gëtt normalerweis a franséischen Graden (°fH) oder däitschen Graden (°dH) ausgedréckt. E Waasser gëtt als weech ugesinn ënner 15°fH, mëttel haart tëschent 15 an 30°fH, an haart iwwer 30°fH.

Zu Lëtzebuerg läit d'Duerchschnëtts-Waasserhäert tëschent 20 an 35°fH jee no Regioun, wat eist Waasser an d'Kategorie "haart bis ganz haart" klasséiert. Dës Charakteristik ass net ouni Konsequenzen fir d'Stéit an d'Betriber am Land.

## D'geografesch Situatioun zu Lëtzebuerg

### Déi meescht betraffe Regioune

D'Waasserhäert variéiert beträchtlech vun enger Gemeng zur anerer zu Lëtzebuerg. Hei ass en Iwwerbléck vun den Haaptzonnen:

**Stad Lëtzebuerg an Ëmgéigend**: D'Haaptstad huet e besonnesch kalkhaltegt Waasser, mat Wäerter déi tëschent 25 an 32°fH schwanken. D'Quartieren Bouneweg, Gaasperech a Kierchbierg si besonnesch betraff.

**De Süden vum Land (Minette)**: D'Gemengen Esch-Uelzecht, Diddeleng, Déifferdeng a Beetebuerg weisen héich Kalkniveauen op, dacks iwwer 28°fH. Dës Situatioun erkläert sech duerch d'geologesch Natur vum Buedem, räich un Kalkformatiounen.

**D'Mëtt**: Stroossen, Bartréng, Hesper a Sandweiler hunn och e haardt Waasser, mat Duerchschnëttswäerter vun 25 bis 30°fH.

**Den Norden (Éislek)**: Paradoxerweis profitéiert den Norden vum Land normalerweis vun engem liicht méi weechem Waasser, mat Wäerter tëschent 18 an 25°fH, dank verschiddene geologesche Formatiounen.

### Geologesch Urspronk vun der Häert

Lëtzebuerg läit haaptsächlech op geologesche Formatioune vum Trias an dem Jura. D'Kalk- an Dolomitschichten am Ënnergrond léisen de Kalzium an de Magnesium natierlech am Grondwaasser op. Et ass dësen natierleche Phänomen deen déi besonnesch Häert vun eisem Waasser erkläert.

D'Grondwaasserschichten déi e groussen Deel vun eisem Drénkwaassernetz belieferen, duerchquéieren dës Kalkformatiounen a beräicheren sech dobäi mat Mineraler. Wann dëse Prozess ganz natierlech ass a keng Gefor fir d'Gesondheet duerstellt, stellt en awer beträchtlech praktesch Problemer.

## Déi konkret Auswierkungen op Ären Alldag

### Op Är Haushaltsapparater

De Kalk ass de Feind Nummer eent vun Ären Haushaltsapparater. D'Kalkoflaagerungen sammele sech progressiv:

- **D'Waasserwärmer**: De Kalk formt eng isoléierend Schicht déi d'Hëtzt-Effizienz reduzéiert an Äre Stroumverbrauch ëm 15 bis 25% erhéicht.
- **D'Wäschmaschinn**: D'Resistenzen verkalleken, wat d'Liewensdauer vum Apparat ëm verschidde Joeren reduzéiert.
- **D'Ofwäschmaschinn**: D'Wäscharm verstopfen, d'Glieser kommen gefleckt an onduerchsichteg eraus.
- **D'Téikachen a Kaffimaschinn**: Dës Apparater sammelen séier wäiss Oflaagerungen déi de Goût vun den Gedrénks beaflossen.

Et gëtt geschat datt e Lëtzebuerger Stot am Duerchschnëtt 400 bis 650 Euro am Joer wéinst dem Kalk verléiert, tëschent Iwwerverbrauch vun Energie, Entkalkungsprodukter an fréizäiteger Ersatz vun Apparater.

### Op d'Sanitärinstallatiounen

D'Waarmaasserleitunge si besonnesch vulnerabel. Mat der Zäit reduzéiert sech den Duerchschnëtt vun de Réier duerch Kalkoflaagerungen, wat de Waasserfloss vermindert an den néidege Drock erhéicht. An extreme Fäll kënne Réier komplett verstoppt ginn, wat deier Aarbechte brauch.

D'Krunn an d'Duschkäpp verléieren och hir Effizienz. Déi kleng Lächer verstopfen a kreéieren onregelméisseg an onangenehm Stréim.

### Op Äre perséinleche Komfort

Dat kalkhaltegt Waasser schount och Äre Kierper net:

- **D'Haut**: Dat haardt Waasser dréckt d'Haut aus a kann dermatologesch Problemer wéi Ekzem oder Psoriasis verschlechtert.
- **D'Hoer**: Si ginn trëb, brëcheg a schwéier ze kämen.
- **D'Wäsch**: Kleedungsstécker déi an haardem Waasser gewäsch ginn, verléieren hir Wächheet an d'Faarwe verschwannen méi séier.

### Op d'Haushaltsënnerhalt

D'Botze gëtt méi schwéier mat kalkhaltegem Waasser. Déi wäiss Spueren op de Duschwänn, Krunn an Geschir erfuerderen d'Benotzung vun aggressive Entkalkungsprodukter an zousätzlech Effort. D'Buedzëmmeren a Kiche brauchen eng méi dacks Ënnerhalt.

## D'Regelung an déi offiziell Analysen

De Waassersyndikat SEBES an déi verschidde Lëtzebuerger Gemengen maachen regelméisseg Analysen vun der Waasserqualitéit. Dës Rapporten, déi fir de Public zougänglech sinn, bestätegen Joer fir Joer déi héich Kalkniveauen an eisem Waasser.

Et ass wichteg ze notéieren datt d'Waasserhäert net als Qualitéitsparameter fir d'Gesondheet reglementéiert ass. Dat kalkhaltegt Waasser bleift perfekt drénkbar a geféierlech. Awer seng negativ Effekter op d'Installatiounen an den deegleche Komfort si ganz real.

## Déi effektiv Léisunge géint de Kalk

### De Waasserenthäerter: déi komplett Léisung

D'Installatioun vun engem Waasserenthäerter stellt déi effektivst a laangliewegst Léisung duer fir de Kalkproblem ze behandelen. Dës Apparater funktionéieren duerch Ionebewiesslung: d'Kalzium- an Magnesium-Ionen déi verantwortlech fir d'Häert sinn, gi duerch Natrium-Ionen ersat.

D'Virdeeler vun engem Enthäerter si vill:
- Total Schutz vun all Ären Installatiounen
- Beträchtlech Erspuernisser op laang Siicht
- Verbesserte Komfort fir d'Haut an d'Hoer
- Méi weech a méi faarweg Wäsch
- Méi einfach Botzen

### Firwat Purefy wielen?

Bei Purefy si mir Spezialisten am Waassertraitement zu Lëtzebuerg zënter ville Joeren. Mir bidden Enthäerter un déi fir all Gréisste vu Stéit a fir all Bedürfnisser ugepasst sinn, vu Privatpersounen bis zu Entreprisen an Industrien.

Eis Approche beinhalt:
- Eng gratis Analyse vun der Qualitéit vun Ärem Waasser
- Eng prezis Dimensionéierung no Ärem Verbrauch
- Eng professionell Installatioun duerch eis zertifiéiert Techniker
- Eng lieweg Garantie op all eis Equipementer
- E preventive Ënnerhalt-Service

## Conclusioun: elo handelen fir Äre Komfort

D'Waasserhäert zu Lëtzebuerg ass eng Realitéit mat där mir mussen eens ginn. Awer wäit dervun eng Fatalitéit ze sinn, huet dëse Problem haut bewiert an zougänglech Léisungen. An e Waasserenthäertungssystem investéieren, heescht Är Wunneng ze schützen, dauerhaft Erspuernisser ze maachen an Är Liewensqualitéit am Alldag bedeitend ze verbesseren.

Waart net bis de Kalk Är Apparater oder Är Sanitärinstallatioun beschiedegt. [Kontaktéiert eis haut](mailto:contact@purefy.lu) fir eng gratis Evaluatioun vun Ärer Situatioun an entdeckt wéi Purefy d'Qualitéit vun Ärem Waasser kann transforméieren.`,
      category: "Tipps an Tricken géint de Kalk",
      author: "Mégane vun Purefy",
      readTime: "8 Minutten",
      date: "28. November 2025",
      image: waterHardnessImage,
    },
    "virdeeler-osmosewaasser-auto-waschen": {
      title: "D'Virdeeler vum Osmosewaasser fir Ären Auto ze wäschen",
      content: `Wann Dir en Autobesëtzer sidd, deem säin Ausgesinn wichteg ass, wësst Dir wéi wichteg et ass, en regelméisseg ze wäschen. Awer hutt Dir scho mol drun geduecht, Osmosewaasser fir Ären Auto ze benotzen?

## Wat ass Osmosewaasser?

Osmosewaasser ass Waasser dat duerch en Ëmkéier-Osmose-Prozess geréinegt gëtt, deen d'Minerale, Onreinheeten an aner Kontaminanten ewechmécht. D'Resultat ass rent Waasser, ouni Kalk oder Réckstänn.

## D'Virdeeler fir d'Autowäsch

### 1. Keng Kalkspueren

Osmosewaasser hannerléisst keng wäiss Spuere op der Karosserie vun Ärem Gefier no der Tréchnung. Dir kritt e perfekt Resultat ouni ofzedrécken.

### 2. Schutz vun der Faarf

Ouni aggressiv Minerale ass d'Osmosewaasser méi sanft fir d'Faarf vun Ärem Auto. Et hëlleft de Glanz an d'Brillanz vun der Karosserie ze erhalen.

### 3. Produktspuerung

Dir braucht manner Wäsch- a Tréchenprodukter, well d'Osmosewaasser besser spullt an keng intensiv Tréchnung brauch.

## Wéi benotzt een Osmosewaasser fir säin Auto ze wäschen?

1. Fänkt un mam Spulle vun Ärem Gefier mat Osmosewaasser
2. Applizéiert Ären üblechen Auto-Schampoo
3. Spullt gründlech mat Osmosewaasser
4. Loosst natierlech trécken oder benotzt e Mikrofaserduch

## Conclusioun

Osmosewaasser ass eng exzellent Wiel fir Autopassionéiert déi professionell Resultater wëllen. Wann Dir schonn e Purefy Waasserenthäerter-System hutt, sidd Dir scho um richtege Wee!`,
      category: "Tipps an Tricken géint de Kalk",
      author: "Mégane vun Purefy",
      readTime: "3 Minutten",
      date: "14. Oktober 2025",
      image: blogImage,
    },
    "tipps-krunn-waasser-goût-verbesseren": {
      title: "Eis Tipps fir de Goût vum Krunn-Waasser ze verbesseren",
      content: `D'Krunn-Waasser kann heiansdo en onangenehme Goût hunn deen den deegleche Konsum stéiert. Dëst kann un enger Rei vu Faktoren leien wéi d'Waasserqualitéit, d'Bläiréier, d'Onreinheeten, oder einfach ze vill Chlor.

## Firwat schmacht d'Krunn-Waasser schlecht?

De Goût vum Krunn-Waasser kann duerch verschidde Faktoren beaflosst ginn: de Chlor deen fir d'Desinfektioun benotzt gëtt, d'Minerale déi natierlech am Waasser sinn, oder d'Onreinheeten déi sech an de Leitunge sammelen.

## Léisunge fir de Goût ze verbesseren

### 1. En Waasserenthäerter installéieren

En Waasserenthäerter ewechmécht de Kalk an d'Minerale déi dem Waasser e schlechte Goût ginn. Et ass déi komplettest a langliewegst Léisung.

### 2. E Aktivkuelfilter benotzen

Aktivkuelfiltere kënnen de Chlor an verschidden Onreinheeten ewechméchen, an esou de Goût vum Waasser verbesseren.

### 3. D'Waasser lëften loossen

Einfach d'Waasser e puer Stonnen an enger Karaff stoe loossen kann de Chlor verdampéieren.

### 4. Zitroun derbäiginn

Eng Schäif Zitroun kann déi onangenehm Goûten verstoppen a gläichzäiteg eng erfrëschend Note derbäiginn.

## D'Purefy Léisung

Mat engem Purefy Waasserenthäerter-System genéisst Dir rent a gutt schmeckend Waasser direkt aus Ärem Krunn. Dir braucht keng Waasser a Fläschen méi ze kafen!`,
      category: "Tipps an Tricken géint de Kalk",
      author: "Mégane vun Purefy",
      readTime: "2 Minutten",
      date: "5. September 2025",
      image: tapWaterImage,
    },
    "kachen-mat-enthaertem-waasser": {
      title: "Wat Dir wësse musst ier Dir mat enthäertem Waasser kacht",
      content: `Vill Leit zécken, enthäert Waasser an der Kichen ze benotzen. Awer kann ee wierklech mat enthäertem Waasser kachen?

## Ass enthäert Waasser sécher fir ze kachen?

Jo, enthäert Waasser ass perfekt sécher fir ze kachen an ze drénken. Den Enthäertungsprozess ersetzt einfach de Kalzium an de Magnesium duerch Natrium, a ganz klenge Quantitéiten.

## D'Virdeeler vum Kachen mat enthäertem Waasser

### 1. Bessere Goût vun den Iessen

Enthäert Waasser kann de Goût vun Ären Platen verbesseren andeems et d'Minerale ewechmécht déi de Geschmaach verännere kënnen.

### 2. Bessere Qualitéit vum Téi a Kaffi

Ären Téi an Äre Kaffi wäert méi rent schmachen ouni d'Minerale vum haarde Waasser.

### 3. Schutz vun Ären Ustensilen

Enthäert Waasser hannerléisst keng Kalkoflaagerungen op Äre Kasserollen, Téikachen a Kaffimaschinen.

## Considératiounen ze berücksichtegen

### Natriumgehalt

Fir Leit déi hiren Natriumkonsum iwwerwaache mussen, ass et gutt ze wëssen datt enthäert Waasser eng kleng Quantitéit extra Natrium enthält.

### Krunn mat net enthäertem Waasser

Verschidde Purefy Installatiounen kënnen e separate Krunn mat net enthäertem Waasser fir d'Kichen abegraff, wann Dir dat wënscht.

## Conclusioun

Mat enthäertem Waasser ze kachen ass net nëmme sécher, awer bitt och verschidde Virdeeler. Mat Purefy genéisst Dir Qualitéitswaasser fir all Är Hausbedürfnisser.`,
      category: "Tipps an Tricken géint de Kalk",
      author: "Mégane vun Purefy",
      readTime: "3 Minutten",
      date: "22. August 2025",
      image: cookingWaterImage,
    },
  },
};

const uiContent: Record<Language, {
  notFoundTitle: string;
  notFoundDescription: string;
  backToBlog: string;
  ctaTitle: string;
  ctaDescription: string;
  ctaButton: string;
}> = {
  fr: {
    notFoundTitle: "Article non trouvé",
    notFoundDescription: "L'article que vous recherchez n'existe pas ou a été déplacé.",
    backToBlog: "Retour au blog",
    ctaTitle: "Intéressé par nos solutions d'adoucissement d'eau ?",
    ctaDescription: "Découvrez comment Purefy peut améliorer la qualité de votre eau au quotidien.",
    ctaButton: "Demander un devis gratuit",
  },
  pt: {
    notFoundTitle: "Artigo não encontrado",
    notFoundDescription: "O artigo que procura não existe ou foi movido.",
    backToBlog: "Voltar ao blog",
    ctaTitle: "Interessado nas nossas soluções de amaciamento de água?",
    ctaDescription: "Descubra como a Purefy pode melhorar a qualidade da sua água no dia a dia.",
    ctaButton: "Pedir orçamento gratuito",
  },
  lb: {
    notFoundTitle: "Artikel net fonnt",
    notFoundDescription: "Den Artikel deen Dir sicht existéiert net oder gouf geréckelt.",
    backToBlog: "Zréck zum Blog",
    ctaTitle: "Interesséiert un eise Waasserenthäerter-Léisungen?",
    ctaDescription: "Entdeckt wéi Purefy d'Qualitéit vun Ärem Waasser am Alldag verbessere kann.",
    ctaButton: "Gratis Devis froen",
  },
};

export default function BlogArticle() {
  const { language } = useTranslation();
  const [, params] = useRoute("/blog/:id");
  const [, ptParams] = useRoute("/pt/blog/:id");
  const [, luParams] = useRoute("/lu/blog/:id");
  const articleId = (params?.id || ptParams?.id || luParams?.id || "") as ArticleId;
  const articlesByLanguage = articles[language];
  const article = articlesByLanguage[articleId];
  const ui = uiContent[language];

  if (!article) {
    return (
      <div className="min-h-screen flex flex-col">
        <Navigation />
        <main className="flex-1 flex items-center justify-center py-20">
          <div className="text-center">
            <h1 className="text-4xl font-bold mb-4">{ui.notFoundTitle}</h1>
            <p className="text-muted-foreground mb-8">
              {ui.notFoundDescription}
            </p>
            <Link href={buildLocalizedPath("/blog", language)}>
              <button className="text-primary font-semibold hover-elevate px-4 py-2 rounded-md">
                ← {ui.backToBlog}
              </button>
            </Link>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />
      <main className="flex-1">
        <article className="py-12 md:py-20">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <Reveal variants={fadeInUp}>
              <Link href={buildLocalizedPath("/blog", language)}>
              <button className="flex items-center gap-2 text-muted-foreground hover-elevate px-2 py-1 rounded-md mb-8">
                <ArrowLeft className="w-4 h-4" />
                {ui.backToBlog}
              </button>
              </Link>
            </Reveal>

            <Reveal delay={0.1} variants={fadeInUp}>
              <div className="mb-8">
              <Badge variant="secondary" className="mb-4">
                {article.category}
              </Badge>
              <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
                {article.title}
              </h1>
              <div className="flex items-center gap-4 text-sm text-muted-foreground">
                <span>{article.author}</span>
                <span>•</span>
                <span>{article.date}</span>
                <span>•</span>
                <span className="flex items-center gap-1">
                  <Clock className="w-4 h-4" />
                  {article.readTime}
                </span>
              </div>
              </div>
            </Reveal>

            {article.image && (
              <Reveal delay={0.2} variants={fadeInUp}>
                <div className="mb-12 rounded-xl overflow-hidden">
                <img 
                  src={article.image} 
                  alt={article.title}
                  className="w-full h-auto"
                />
                </div>
              </Reveal>
            )}

            <Reveal delay={0.3} variants={fadeInUp}>
              <div 
              className="prose prose-lg max-w-none"
              dangerouslySetInnerHTML={{ 
                __html: article.content
                  .split('\n\n')
                  .map(paragraph => {
                    const parseMarkdownLinks = (text: string) => {
                      return text.replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2" class="text-primary hover:underline font-semibold" data-testid="link-cta-contact">$1</a>');
                    };
                    const parseBold = (text: string) => {
                      return text.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
                    };
                    const parseMarkdown = (text: string) => parseBold(parseMarkdownLinks(text));
                    
                    if (paragraph.startsWith('## ')) {
                      return `<h2 class="text-2xl font-bold mt-12 mb-4">${parseMarkdown(paragraph.replace('## ', ''))}</h2>`;
                    }
                    if (paragraph.startsWith('### ')) {
                      return `<h3 class="text-xl font-semibold mt-8 mb-3">${parseMarkdown(paragraph.replace('### ', ''))}</h3>`;
                    }
                    if (paragraph.startsWith('- ')) {
                      const items = paragraph.split('\n').filter(line => line.startsWith('- '));
                      return `<ul class="list-disc list-inside text-muted-foreground leading-relaxed mb-6 space-y-2">${items.map(item => `<li>${parseMarkdown(item.replace('- ', ''))}</li>`).join('')}</ul>`;
                    }
                    if (paragraph.match(/^\d+\./)) {
                      return `<p class="text-muted-foreground leading-relaxed mb-4">${parseMarkdown(paragraph)}</p>`;
                    }
                    return `<p class="text-muted-foreground leading-relaxed mb-6">${parseMarkdown(paragraph)}</p>`;
                  })
                  .join('')
              }}
              />
            </Reveal>

            <Reveal delay={0.4} variants={fadeInUp}>
              <div className="mt-16 p-8 bg-primary/5 rounded-xl">
              <h3 className="text-2xl font-bold mb-4">
                {ui.ctaTitle}
              </h3>
              <p className="text-muted-foreground mb-6">
                {ui.ctaDescription}
              </p>
              <Link href={buildLocalizedPath("/contact", language)}>
                <button className="bg-primary text-primary-foreground px-6 py-3 rounded-md font-semibold hover-elevate active-elevate-2">
                  {ui.ctaButton}
                </button>
              </Link>
              </div>
            </Reveal>
          </div>
        </article>
      </main>
      <Footer />
    </div>
  );
}
