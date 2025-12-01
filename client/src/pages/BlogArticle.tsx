import { useRoute } from "wouter";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Badge } from "@/components/ui/badge";
import { Clock, ArrowLeft } from "lucide-react";
import { Link } from "wouter";
import blogImage from "@assets/generated_images/Car_washing_blog_article_3e23ba62.webp";
import tapWaterImage from "@assets/stock_images/clean_glass_of_fresh_3b693c0d.webp";
import cookingWaterImage from "@assets/stock_images/cooking_with_water_i_a6c0cb79.webp";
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

type ArticleId = "utiliser-les-bienfaits-de-leau-osmosee-pour-laver-sa-voiture" | "comment-ameliorer-le-gout-de-leau-du-robinet" | "peut-on-cuisiner-avec-de-leau-adoucie";

const articles: Record<Language, Record<ArticleId, ArticleData>> = {
  fr: {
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
    "utiliser-les-bienfaits-de-leau-osmosee-pour-laver-sa-voiture": {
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
    "comment-ameliorer-le-gout-de-leau-du-robinet": {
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
    "peut-on-cuisiner-avec-de-leau-adoucie": {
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
    "utiliser-les-bienfaits-de-leau-osmosee-pour-laver-sa-voiture": {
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
    "comment-ameliorer-le-gout-de-leau-du-robinet": {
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
    "peut-on-cuisiner-avec-de-leau-adoucie": {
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
                    if (paragraph.startsWith('## ')) {
                      return `<h2 class="text-2xl font-bold mt-12 mb-4">${paragraph.replace('## ', '')}</h2>`;
                    }
                    if (paragraph.startsWith('### ')) {
                      return `<h3 class="text-xl font-semibold mt-8 mb-3">${paragraph.replace('### ', '')}</h3>`;
                    }
                    if (paragraph.match(/^\d+\./)) {
                      return `<p class="text-muted-foreground leading-relaxed mb-4">${paragraph}</p>`;
                    }
                    return `<p class="text-muted-foreground leading-relaxed mb-6">${paragraph}</p>`;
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
