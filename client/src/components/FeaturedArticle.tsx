import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Clock } from "lucide-react";
import { Link } from "wouter";
import blogImage from "@assets/generated_images/Car_washing_blog_article_3e23ba62.webp";
import Reveal from "@/components/Reveal";

export default function FeaturedArticle() {
  return (
    <Reveal>
      <section className="py-20 md:py-32 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <p className="text-sm font-semibold uppercase tracking-wide text-primary mb-4" data-testid="text-featured-eyebrow">
            Article à la une
          </p>
        </div>

        <Card className="overflow-hidden hover-elevate transition-all duration-300" data-testid="card-featured-article">
          <div className="grid md:grid-cols-2 gap-0">
            <div className="relative h-64 md:h-auto">
              <img 
                src={blogImage} 
                alt="Utiliser les bienfaits de l'eau osmosée pour laver sa voiture" 
                className="w-full h-full object-cover"
                data-testid="img-featured-article"
              />
            </div>
            <div className="p-8 md:p-12 flex flex-col justify-center">
              <h3 className="text-2xl md:text-3xl font-bold mb-4" data-testid="text-featured-article-title">
                Utiliser les bienfaits de l'eau osmosée pour laver sa voiture
              </h3>
              <p className="text-muted-foreground mb-6 leading-relaxed" data-testid="text-featured-article-excerpt">
                Si vous êtes un propriétaire de voiture soucieux de son apparence, vous savez à quel point 
                il est important de la laver régulièrement. Mais avez-vous déjà envisagé d'utiliser de 
                l'eau osmosée pour laver votre voiture ?
              </p>
              <div className="flex items-center gap-4 mb-6 text-sm text-muted-foreground">
                <span data-testid="text-featured-article-author">Mégane de Purefy</span>
                <span className="flex items-center gap-1">
                  <Clock className="w-4 h-4" />
                  <span data-testid="text-featured-article-readtime">3 minutes</span>
                </span>
              </div>
              <Button asChild data-testid="button-featured-article-read">
                <Link href="/blog/utiliser-les-bienfaits-de-leau-osmosee-pour-laver-sa-voiture">
                  Lire l'article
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
