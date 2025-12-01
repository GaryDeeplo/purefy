import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Clock } from "lucide-react";
import { Link } from "wouter";
import blogImage from "@assets/generated_images/Car_washing_blog_article_3e23ba62.webp";
import Reveal from "@/components/Reveal";
import { useTranslation, type Language } from "@/lib/i18n";
import { buildLocalizedPath } from "@/lib/languageRouting";

const content: Record<Language, {
  eyebrow: string;
  title: string;
  excerpt: string;
  readTime: string;
  button: string;
}> = {
  fr: {
    eyebrow: "Article à la une",
    title: "Utiliser les bienfaits de l'eau osmosée pour laver sa voiture",
    excerpt: "Si vous êtes un propriétaire de voiture soucieux de son apparence, vous savez à quel point il est important de la laver régulièrement. Mais avez-vous déjà envisagé d'utiliser de l'eau osmosée pour laver votre voiture ?",
    readTime: "3 minutes",
    button: "Lire l'article",
  },
  pt: {
    eyebrow: "Artigo em destaque",
    title: "Utilizar os benefícios da água osmótica para lavar o carro",
    excerpt: "Se é proprietário de um carro e se preocupa com a sua aparência, sabe o quão importante é lavá-lo regularmente. Mas já considerou utilizar água osmótica para lavar o seu carro?",
    readTime: "3 minutos",
    button: "Ler artigo",
  },
  lb: {
    eyebrow: "Haaptartikel",
    title: "D'Virdeeler vun Osmosewaasser fir Ären Auto ze wäschen",
    excerpt: "Wann Dir en Autosbesëtzer sidd, deen sech ëm säin Aussoe këmmert, wësst Dir wéi wichteg et ass en regelméisseg ze wäschen. Ma hutt Dir schonn dru geduecht Osmosewaasser ze benotzen fir Ären Auto ze wäschen?",
    readTime: "3 Minutten",
    button: "Artikel liesen",
  },
};

export default function FeaturedArticle() {
  const { language } = useTranslation();
  const c = content[language];
  
  return (
    <Reveal>
      <section className="py-20 md:py-32 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <p className="text-sm font-semibold uppercase tracking-wide text-primary mb-4" data-testid="text-featured-eyebrow">
            {c.eyebrow}
          </p>
        </div>

        <Card className="overflow-hidden hover-elevate transition-all duration-300" data-testid="card-featured-article">
          <div className="grid md:grid-cols-2 gap-0">
            <div className="relative h-64 md:h-auto">
              <img 
                src={blogImage} 
                alt={c.title}
                className="w-full h-full object-cover"
                data-testid="img-featured-article"
              />
            </div>
            <div className="p-8 md:p-12 flex flex-col justify-center">
              <h3 className="text-2xl md:text-3xl font-bold mb-4" data-testid="text-featured-article-title">
                {c.title}
              </h3>
              <p className="text-muted-foreground mb-6 leading-relaxed" data-testid="text-featured-article-excerpt">
                {c.excerpt}
              </p>
              <div className="flex items-center gap-4 mb-6 text-sm text-muted-foreground">
                <span data-testid="text-featured-article-author">Mégane de Purefy</span>
                <span className="flex items-center gap-1">
                  <Clock className="w-4 h-4" />
                  <span data-testid="text-featured-article-readtime">{c.readTime}</span>
                </span>
              </div>
              <Button asChild data-testid="button-featured-article-read">
                <Link href={buildLocalizedPath("/blog/utiliser-les-bienfaits-de-leau-osmosee-pour-laver-sa-voiture", language)}>
                  {c.button}
                </Link>
              </Button>
            </div>
          </div>
        </Card>
      </div>
      </section>
    </Reveal>
  );
}
