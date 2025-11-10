import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Target, Users, Award, Heart } from "lucide-react";

export default function Entreprise() {
  const scrollToQuote = () => {
    window.location.href = "/#devis";
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />
      <main className="flex-1">
        <div className="bg-gradient-to-br from-primary/10 to-accent/10 py-20 md:py-32">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mx-auto text-center">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
                À propos de Purefy Luxembourg
              </h1>
              <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
                Experts en traitement de l'eau au Luxembourg, nous proposons des solutions 
                d'adoucissement adaptées aux particuliers, entreprises et industries.
              </p>
            </div>
          </div>
        </div>

        <section className="py-20 md:py-32 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <div className="grid md:grid-cols-2 gap-12 items-center mb-20">
              <div>
                <h2 className="text-3xl md:text-4xl font-bold mb-6">
                  Notre mission
                </h2>
                <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                  Depuis notre création, Purefy s'engage à rendre l'adoucissement de l'eau 
                  accessible à tous au Luxembourg, tout en respectant une charte de qualité rigoureuse.
                </p>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  Notre équipe professionnelle étudie et propose des solutions sur mesure pour 
                  assurer une qualité de l'eau optimale dans votre foyer ou votre entreprise.
                </p>
              </div>
              <div className="grid grid-cols-2 gap-6">
                <Card className="p-6 text-center">
                  <div className="text-4xl font-bold text-primary mb-2">30+</div>
                  <p className="text-sm text-muted-foreground">Années d'expérience</p>
                </Card>
                <Card className="p-6 text-center">
                  <div className="text-4xl font-bold text-primary mb-2">100%</div>
                  <p className="text-sm text-muted-foreground">Satisfaction client</p>
                </Card>
                <Card className="p-6 text-center">
                  <div className="text-4xl font-bold text-primary mb-2">À vie</div>
                  <p className="text-sm text-muted-foreground">Garantie produits</p>
                </Card>
                <Card className="p-6 text-center">
                  <div className="text-4xl font-bold text-primary mb-2">24h</div>
                  <p className="text-sm text-muted-foreground">Délai de réponse</p>
                </Card>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              <Card className="p-8 text-center">
                <div className="w-14 h-14 rounded-lg bg-primary/10 flex items-center justify-center mx-auto mb-6">
                  <Target className="w-7 h-7 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-4">Excellence</h3>
                <p className="text-muted-foreground">
                  Nous visons l'excellence dans chaque installation et service client.
                </p>
              </Card>

              <Card className="p-8 text-center">
                <div className="w-14 h-14 rounded-lg bg-primary/10 flex items-center justify-center mx-auto mb-6">
                  <Users className="w-7 h-7 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-4">Proximité</h3>
                <p className="text-muted-foreground">
                  Une équipe locale à votre écoute pour un service personnalisé.
                </p>
              </Card>

              <Card className="p-8 text-center">
                <div className="w-14 h-14 rounded-lg bg-primary/10 flex items-center justify-center mx-auto mb-6">
                  <Award className="w-7 h-7 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-4">Qualité</h3>
                <p className="text-muted-foreground">
                  Des produits certifiés et une garantie à vie sur nos installations.
                </p>
              </Card>

              <Card className="p-8 text-center">
                <div className="w-14 h-14 rounded-lg bg-primary/10 flex items-center justify-center mx-auto mb-6">
                  <Heart className="w-7 h-7 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-4">Engagement</h3>
                <p className="text-muted-foreground">
                  Nous nous engageons pour votre satisfaction et votre bien-être.
                </p>
              </Card>
            </div>
          </div>
        </section>

        <section className="py-20 md:py-32 px-4 sm:px-6 lg:px-8 bg-muted/30">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Prêt à découvrir nos solutions ?
            </h2>
            <p className="text-lg text-muted-foreground mb-8">
              Contactez-nous dès aujourd'hui pour un devis personnalisé et sans engagement.
            </p>
            <Button size="lg" onClick={scrollToQuote}>
              Demander un devis gratuit
            </Button>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
