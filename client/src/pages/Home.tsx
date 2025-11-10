import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import ExpertiseCards from "@/components/ExpertiseCards";
import ValuesGrid from "@/components/ValuesGrid";
import FeaturedArticle from "@/components/FeaturedArticle";
import Testimonial from "@/components/Testimonial";
import PartnersLogos from "@/components/PartnersLogos";
import QuoteForm from "@/components/QuoteForm";
import Footer from "@/components/Footer";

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
        <QuoteForm />
      </main>
      <Footer />
    </div>
  );
}
