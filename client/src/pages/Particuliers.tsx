import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Home, Droplets, Heart, Wallet, Wrench } from "lucide-react";
import residentialImage from "@assets/generated_images/Residential_home_showcase_73693dc2.png";

export default function Particuliers() {
  const scrollToQuote = () => {
    window.location.href = "/#devis";
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />
      <main className="flex-1">
        <div className="relative min-h-[500px] flex items-center overflow-hidden">
          <div 
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url(${residentialImage})` }}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-background/95 via-background/80 to-transparent" />
          
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
            <div className="max-w-2xl">
              <p className="text-primary text-sm font-semibold uppercase tracking-wide mb-4">
                Particuliers
              </p>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6">
                Eau douce et pure à la maison
              </h1>
              <p className="text-lg md:text-xl text-muted-foreground leading-relaxed mb-8">
                Protégez vos appareils ménagers, vos tuyauteries, votre peau, ... votre foyer au grand complet. 
                Votre investissement sera rapidement rentabilisé grâce aux économies réalisées, en plus d'offrir une eau saine.
              </p>
              <Button size="lg" onClick={scrollToQuote}>
                Demander un devis gratuit
              </Button>
            </div>
          </div>
        </div>

        <section className="py-20 md:py-32 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Pourquoi choisir un adoucisseur d'eau pour votre maison ?
              </h2>
              <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
                L'eau calcaire peut causer de nombreux désagréments au quotidien. 
                Un adoucisseur Purefy transforme votre qualité de vie.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              <Card className="p-8">
                <div className="w-14 h-14 rounded-lg bg-primary/10 flex items-center justify-center mb-6">
                  <Home className="w-7 h-7 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-4">Protection de votre maison</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Protégez vos canalisations, chauffe-eau, lave-linge et lave-vaisselle contre le tartre. 
                  Prolongez la durée de vie de vos équipements.
                </p>
              </Card>

              <Card className="p-8">
                <div className="w-14 h-14 rounded-lg bg-primary/10 flex items-center justify-center mb-6">
                  <Heart className="w-7 h-7 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-4">Bien-être pour toute la famille</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Dites adieu aux démangeaisons, à la peau sèche et aux cheveux ternes. 
                  L'eau douce respecte votre peau et vos cheveux.
                </p>
              </Card>

              <Card className="p-8">
                <div className="w-14 h-14 rounded-lg bg-primary/10 flex items-center justify-center mb-6">
                  <Wallet className="w-7 h-7 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-4">Économies significatives</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Réduisez jusqu'à 650€ par an sur l'énergie, les produits d'entretien et la maintenance. 
                  L'investissement est rapidement amorti.
                </p>
              </Card>

              <Card className="p-8">
                <div className="w-14 h-14 rounded-lg bg-primary/10 flex items-center justify-center mb-6">
                  <Droplets className="w-7 h-7 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-4">Linge plus doux</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Vos vêtements et serviettes restent doux et éclatants. 
                  Utilisez moins de lessive et d'adoucissant.
                </p>
              </Card>

              <Card className="p-8">
                <div className="w-14 h-14 rounded-lg bg-primary/10 flex items-center justify-center mb-6">
                  <Wrench className="w-7 h-7 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-4">Installation professionnelle</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Nos techniciens certifiés réalisent l'installation complète. 
                  Garantie à vie avec entretien régulier inclus.
                </p>
              </Card>

              <Card className="p-8 bg-primary text-primary-foreground">
                <div className="w-14 h-14 rounded-lg bg-white/20 flex items-center justify-center mb-6">
                  <Home className="w-7 h-7" />
                </div>
                <h3 className="text-xl font-semibold mb-4">Garantie à vie</h3>
                <p className="leading-relaxed opacity-90">
                  Profitez d'une tranquillité d'esprit totale avec notre garantie à vie 
                  sur tous nos adoucisseurs d'eau.
                </p>
              </Card>
            </div>
          </div>
        </section>

        <section className="py-20 md:py-32 px-4 sm:px-6 lg:px-8 bg-muted/30">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Prêt à améliorer la qualité de votre eau ?
            </h2>
            <p className="text-lg text-muted-foreground mb-8">
              Demandez votre devis personnalisé gratuit et sans engagement. 
              Notre équipe vous contactera dans les 24 heures.
            </p>
            <Button size="lg" onClick={scrollToQuote}>
              Obtenir mon devis gratuit
            </Button>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
