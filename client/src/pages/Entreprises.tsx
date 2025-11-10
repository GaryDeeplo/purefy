import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Building2, TrendingUp, Wrench, Shield, Users, Award } from "lucide-react";

export default function Entreprises() {
  const scrollToQuote = () => {
    window.location.href = "/#devis";
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />
      <main className="flex-1">
        <div className="relative min-h-[500px] flex items-center bg-gradient-to-br from-primary/10 to-accent/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
            <div className="max-w-2xl">
              <p className="text-primary text-sm font-semibold uppercase tracking-wide mb-4">
                Entreprises
              </p>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6">
                Augmentez votre rentabilité
              </h1>
              <p className="text-lg md:text-xl text-muted-foreground leading-relaxed mb-8">
                Gérant d'entreprise ? Restaurateur ? Responsable de car-wash ? 
                Améliorez la rentabilité de votre entreprise en réduisant les coûts de réparation 
                et de maintenance tout en améliorant la qualité de vos produits ou services.
              </p>
              <Button size="lg" onClick={scrollToQuote}>
                Demander un devis professionnel
              </Button>
            </div>
          </div>
        </div>

        <section className="py-20 md:py-32 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Solutions adaptées à votre secteur d'activité
              </h2>
              <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
                Que l'eau serve à la consommation ou au nettoyage, elle sera pure et sans calcaire.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              <Card className="p-8">
                <div className="w-14 h-14 rounded-lg bg-primary/10 flex items-center justify-center mb-6">
                  <Building2 className="w-7 h-7 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-4">Hôtellerie & Restauration</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Améliorez l'expérience de vos clients avec une eau de qualité supérieure. 
                  Protégez vos équipements professionnels coûteux.
                </p>
              </Card>

              <Card className="p-8">
                <div className="w-14 h-14 rounded-lg bg-primary/10 flex items-center justify-center mb-6">
                  <TrendingUp className="w-7 h-7 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-4">Stations de lavage</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Obtenez des résultats de lavage impeccables sans traces. 
                  Réduisez la consommation de produits chimiques et augmentez la satisfaction client.
                </p>
              </Card>

              <Card className="p-8">
                <div className="w-14 h-14 rounded-lg bg-primary/10 flex items-center justify-center mb-6">
                  <Wrench className="w-7 h-7 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-4">Maintenance réduite</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Diminuez considérablement les coûts de maintenance et de réparation. 
                  Prolongez la durée de vie de vos installations.
                </p>
              </Card>

              <Card className="p-8">
                <div className="w-14 h-14 rounded-lg bg-primary/10 flex items-center justify-center mb-6">
                  <Shield className="w-7 h-7 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-4">Conformité sanitaire</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Respectez les normes sanitaires les plus strictes. 
                  Garantissez une eau de qualité irréprochable pour vos clients.
                </p>
              </Card>

              <Card className="p-8">
                <div className="w-14 h-14 rounded-lg bg-primary/10 flex items-center justify-center mb-6">
                  <Users className="w-7 h-7 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-4">Service personnalisé</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Bénéficiez d'un accompagnement sur mesure adapté à votre activité. 
                  Notre équipe technique intervient rapidement.
                </p>
              </Card>

              <Card className="p-8 bg-primary text-primary-foreground">
                <div className="w-14 h-14 rounded-lg bg-white/20 flex items-center justify-center mb-6">
                  <Award className="w-7 h-7" />
                </div>
                <h3 className="text-xl font-semibold mb-4">Garantie professionnelle</h3>
                <p className="leading-relaxed opacity-90">
                  Contrat de maintenance avec garantie à vie. 
                  Tranquillité d'esprit pour votre activité.
                </p>
              </Card>
            </div>
          </div>
        </section>

        <section className="py-20 md:py-32 px-4 sm:px-6 lg:px-8 bg-muted/30">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Optimisez votre activité professionnelle
            </h2>
            <p className="text-lg text-muted-foreground mb-8">
              Demandez une étude personnalisée gratuite pour votre entreprise. 
              Nos experts analyseront vos besoins spécifiques.
            </p>
            <Button size="lg" onClick={scrollToQuote}>
              Obtenir mon étude gratuite
            </Button>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
