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
import { useTranslation, type Language } from "@/lib/i18n";
import { buildLocalizedPath } from "@/lib/languageRouting";

const homeContent: Record<Language, {
  partners: { title: string; subtitle: string };
  cta: { title: string; description: string; button: string };
}> = {
  fr: {
    partners: {
      title: "Ils nous font confiance",
      subtitle: "De nombreuses entreprises de renom au Luxembourg et en Belgique font confiance à Purefy pour leur traitement de l'eau",
    },
    cta: {
      title: "Prêt à améliorer la qualité de votre eau ?",
      description: "Contactez nos experts Purefy Luxembourg pour une analyse gratuite de votre eau et un devis personnalisé sans engagement. Notre équipe vous accompagne à chaque étape de votre projet.",
      button: "Obtenir mon devis gratuit",
    },
  },
  pt: {
    partners: {
      title: "Confiam em nós",
      subtitle: "Muitas empresas de renome no Luxemburgo e na Bélgica confiam na Purefy para o tratamento da sua água",
    },
    cta: {
      title: "Pronto para melhorar a qualidade da sua água?",
      description: "Contacte os nossos especialistas Purefy Luxemburgo para uma análise gratuita da sua água e um orçamento personalizado sem compromisso. A nossa equipa acompanha-o em cada etapa do seu projeto.",
      button: "Obter o meu orçamento gratuito",
    },
  },
  lb: {
    partners: {
      title: "Si vertrauen eis",
      subtitle: "Vill renomméiert Betriber zu Lëtzebuerg a Belsch vertrauen op Purefy fir hir Waasserbehandlung",
    },
    cta: {
      title: "Prett fir d'Qualitéit vun Ärem Waasser ze verbesseren?",
      description: "Kontaktéiert eis Purefy Lëtzebuerg Experten fir eng gratis Analyse vun Ärem Waasser an e personaliséierten Devis ouni Verpflichtung. Eis Equipe begleet Iech op all Etapp vun Ärem Projet.",
      button: "Mäi gratis Devis kréien",
    },
  },
};

export default function Home() {
  const { language } = useTranslation();
  const content = homeContent[language];
  
  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />
      <main className="flex-1">
        <Hero />
        <ExpertiseCards />
        <ValuesGrid />
        <PartnersLogos 
          title={content.partners.title}
          subtitle={content.partners.subtitle}
        />
        <FeaturedArticle />
        <Testimonial />
        
        <Reveal>
          <section className="py-20 md:py-32 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-primary/5 to-accent/5">
            <div className="max-w-4xl mx-auto text-center">
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                {content.cta.title}
              </h2>
              <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                {content.cta.description}
              </p>
              <Button size="lg" asChild data-testid="button-cta-contact">
                <Link href={buildLocalizedPath("/contact", language)}>
                  {content.cta.button}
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
