import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import ExpertiseCards from "@/components/ExpertiseCards";
import ValuesGrid from "@/components/ValuesGrid";
import FeaturedArticle from "@/components/FeaturedArticle";
import Testimonial from "@/components/Testimonial";
import PartnersLogos from "@/components/PartnersLogos";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { ArrowRight } from "lucide-react";
import Reveal from "@/components/Reveal";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />
      <main className="flex-1">
        <Hero />
        <ExpertiseCards />
        <ValuesGrid />
        <PartnersLogos 
          title="Ils nous font confiance"
          subtitle="De nombreuses entreprises de renom au Luxembourg et en Belgique font confiance à Purefy pour leur traitement de l'eau"
        />
        <FeaturedArticle />
        <Testimonial />
        
        <Reveal>
          <section className="py-20 md:py-32 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-primary/5 to-accent/5">
            <div className="max-w-4xl mx-auto text-center">
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                Prêt à améliorer la qualité de votre eau ?
              </h2>
              <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                Contactez nos experts Purefy Luxembourg pour une analyse gratuite de votre eau et un devis 
                personnalisé sans engagement. Notre équipe vous accompagne à chaque étape de votre projet.
              </p>
              <Button size="lg" asChild data-testid="button-cta-contact">
                <Link href="/contact">
                  Obtenir mon devis gratuit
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
