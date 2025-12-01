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
import { useTranslation } from "@/lib/i18n";
import { buildLocalizedPath } from "@/lib/languageRouting";

const articles: Record<string, {
  title: string;
  content: string;
  category: string;
  author: string;
  readTime: string;
  date: string;
  image?: string;
}> = {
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
};

export default function BlogArticle() {
  const { language } = useTranslation();
  const [, params] = useRoute("/blog/:id");
  const [, ptParams] = useRoute("/pt/blog/:id");
  const [, luParams] = useRoute("/lu/blog/:id");
  const articleId = params?.id || ptParams?.id || luParams?.id || "";
  const article = articles[articleId];

  if (!article) {
    return (
      <div className="min-h-screen flex flex-col">
        <Navigation />
        <main className="flex-1 flex items-center justify-center py-20">
          <div className="text-center">
            <h1 className="text-4xl font-bold mb-4">Article non trouvé</h1>
            <p className="text-muted-foreground mb-8">
              L'article que vous recherchez n'existe pas ou a été déplacé.
            </p>
            <Link href={buildLocalizedPath("/blog", language)}>
              <button className="text-primary font-semibold hover-elevate px-4 py-2 rounded-md">
                ← Retour au blog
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
                Retour au blog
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
                Intéressé par nos solutions d'adoucissement d'eau ?
              </h3>
              <p className="text-muted-foreground mb-6">
                Découvrez comment Purefy peut améliorer la qualité de votre eau au quotidien.
              </p>
              <Link href={buildLocalizedPath("/contact", language)}>
                <button className="bg-primary text-primary-foreground px-6 py-3 rounded-md font-semibold hover-elevate active-elevate-2">
                  Demander un devis gratuit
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
