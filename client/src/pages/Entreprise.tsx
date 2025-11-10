import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Shield, Leaf, Eye, Target, Award, Clock, CheckCircle2, Users } from "lucide-react";
import technicianCarImage from "@assets/image_1762780264799.webp";
import technicianSoftenerImage from "@assets/image_1762780518812.webp";
import technicianKitchenImage from "@assets/470001293_1066496768607609_4070253107100969544_n_1762780861995.webp";
import purefyVanImage from "@assets/150935037_182362957020999_7742851986644368259_n_1762780862050.webp";
import { Link } from "wouter";
import Reveal from "@/components/Reveal";
import { fadeInUp } from "@/lib/animations";

export default function Entreprise() {

  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />
      <main className="flex-1">
        <Reveal>
          <div className="relative min-h-[600px] flex items-center overflow-hidden">
            <div 
              className="absolute inset-0 bg-cover bg-center"
              style={{ backgroundImage: `url(${technicianCarImage})` }}
            />
            <div className="absolute inset-0 bg-gradient-to-r from-background/95 via-background/85 to-background/40" />
            
            <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32">
              <div className="max-w-2xl">
                <Badge className="mb-4 text-xs uppercase tracking-wide">
                  Purefy Water Systems Luxembourg
                </Badge>
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6">
                  Votre satisfaction : <span className="text-primary">notre priorité absolue</span>
                </h1>
                <p className="text-lg md:text-xl text-muted-foreground leading-relaxed mb-8">
                  Purefy Water Systems Luxembourg est une entreprise spécialisée dans la purification 
                  de l'eau et l'installation d'adoucisseurs d'eau, bénéficiant d'une renommée nationale 
                  et internationale. Nous avons pour mission de rendre l'eau pure et accessible à tous, 
                  en respectant une charte de qualité rigoureuse.
                </p>
                <Button size="lg" asChild data-testid="button-hero-quote">
                  <Link href="/contact">Découvrez nos adoucisseurs</Link>
                </Button>
              </div>
            </div>
          </div>
        </Reveal>

        <section className="py-20 md:py-32 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <Reveal variants={fadeInUp}>
                <div>
                  <p className="text-primary text-sm font-semibold uppercase tracking-wide mb-4">
                    Notre mission
                  </p>
                  <h2 className="text-3xl md:text-4xl font-bold mb-6">
                    Protéger, équiper et garantir une eau plus saine pour tous.
                  </h2>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  Purefy s'engage à accompagner ses clients dans l'analyse complète et transparente 
                  de la qualité de leur eau. Cela passe notamment par une expertise sur le choix de 
                  l'adoucisseur, la dureté de l'eau au Luxembourg ainsi que les différentes solutions préventives.
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  Nous croyons que l'eau douce est un élément essentiel pour la santé et le bien-être 
                  de tous, et c'est pourquoi nous mettons notre expertise à votre disposition pour vous 
                  aider à améliorer la qualité de l'eau que vous utilisez au quotidien.
                </p>
                </div>
              </Reveal>

              <div className="grid grid-cols-2 gap-6">
                <Reveal delay={0.1} variants={fadeInUp}>
                  <Card className="p-6 bg-primary text-primary-foreground">
                  <div className="text-4xl font-bold mb-2">2013</div>
                  <p className="text-sm opacity-90">année de fondation</p>
                  <p className="text-xs mt-2 opacity-75">
                    au Luxembourg
                  </p>
                  </Card>
                </Reveal>
                <Reveal delay={0.2} variants={fadeInUp}>
                  <Card className="p-6">
                  <div className="text-4xl font-bold text-primary mb-2">15,000+</div>
                  <p className="text-sm text-muted-foreground">clients satisfaits</p>
                  <p className="text-xs mt-2 text-muted-foreground">
                    à travers le Luxembourg
                  </p>
                  </Card>
                </Reveal>
                <Reveal delay={0.3} variants={fadeInUp}>
                  <Card className="p-6">
                  <div className="text-4xl font-bold text-primary mb-2">100%</div>
                  <p className="text-sm text-muted-foreground">satisfaction client</p>
                  <p className="text-xs mt-2 text-muted-foreground">
                    Notre engagement qualité
                  </p>
                  </Card>
                </Reveal>
                <Reveal delay={0.4} variants={fadeInUp}>
                  <Card className="p-6 bg-accent/30">
                    <div className="text-4xl font-bold text-primary mb-2">À vie</div>
                    <p className="text-sm text-muted-foreground">garantie incluse</p>
                    <p className="text-xs mt-2 text-muted-foreground">
                      Sur tous nos adoucisseurs
                    </p>
                  </Card>
                </Reveal>
              </div>
            </div>
          </div>
        </section>

        <section className="py-20 md:py-32 px-4 sm:px-6 lg:px-8 bg-muted/30">
          <div className="max-w-7xl mx-auto">
            <Reveal variants={fadeInUp}>
              <div className="text-center mb-16">
                <p className="text-primary text-sm font-semibold uppercase tracking-wide mb-4">
                  Historique
                </p>
                <h2 className="text-3xl md:text-4xl font-bold mb-6">
                  Une expertise forte d'une décennie dans l'adoucissement d'eau
                </h2>
                <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
                  Depuis plus de 10 ans, Purefy s'impose au Luxembourg avec des solutions clé en main 
                  facilitant la vie de nombreux foyers, d'entreprises et d'industriels.
                </p>
              </div>
            </Reveal>

            <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
              <div className="grid md:grid-cols-2 gap-8">
                <Reveal delay={0.1} variants={fadeInUp}>
                  <Card className="p-8">
                  <div className="w-14 h-14 rounded-lg bg-primary/10 flex items-center justify-center mb-6">
                    <Target className="w-7 h-7 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold mb-4">Impact considérable</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    Enclins à considérablement changer la qualité de vie de nos clients, nos adoucisseurs 
                    ont un impact au niveau écologique, sanitaire et en consommation d'énergie.
                  </p>
                </Card>
                </Reveal>

                <Reveal delay={0.2} variants={fadeInUp}>
                  <Card className="p-8">
                  <div className="w-14 h-14 rounded-lg bg-primary/10 flex items-center justify-center mb-6">
                    <Award className="w-7 h-7 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold mb-4">Matériel de pointe</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    Nous avons investi dans du matériel de pointe et formé notre équipe de professionnels 
                    aux dernières techniques de purification de l'eau.
                  </p>
                </Card>
                </Reveal>

                <Reveal delay={0.3} variants={fadeInUp}>
                  <Card className="p-8 md:col-span-2">
                  <div className="w-14 h-14 rounded-lg bg-primary/10 flex items-center justify-center mb-6">
                    <CheckCircle2 className="w-7 h-7 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold mb-4">Amélioration continue</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    Depuis notre création, nous avons travaillé à l'amélioration continue de la qualité 
                    de l'eau que nous proposons à nos clients.
                  </p>
                </Card>
                </Reveal>
              </div>

              <Reveal delay={0.4} variants={fadeInUp}>
                <div className="rounded-lg overflow-hidden shadow-lg">
                <img 
                  src={purefyVanImage} 
                  alt="Camion Purefy Water Systems Luxembourg"
                  className="w-full h-full object-cover"
                />
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        <section className="py-20 md:py-32 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <Reveal variants={fadeInUp}>
              <div className="text-center mb-16">
                <p className="text-primary text-sm font-semibold uppercase tracking-wide mb-4">
                  Nos valeurs
                </p>
                <h2 className="text-3xl md:text-4xl font-bold mb-6">
                  Les piliers de Purefy Luxembourg
                </h2>
              </div>
            </Reveal>

            <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
              <Reveal delay={0.1} variants={fadeInUp}>
                <div className="rounded-lg overflow-hidden shadow-lg">
                <img 
                  src={technicianSoftenerImage} 
                  alt="Technicien Purefy installant un adoucisseur d'eau"
                  className="w-full h-full object-cover"
                />
                </div>
              </Reveal>

              <div className="space-y-8">
                <Reveal delay={0.2} variants={fadeInUp}>
                  <Card className="p-8">
                  <div className="flex items-start gap-4">
                    <div className="w-14 h-14 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <Shield className="w-7 h-7 text-primary" />
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold mb-3">Garantie à vie</h3>
                      <p className="text-muted-foreground leading-relaxed mb-4">
                        Tant qu'un expert Purefy s'occupe de votre adoucisseur d'eau, il est garanti à vie. 
                        Nous croyons que l'investissement dans une installation d'adoucissement d'eau est un 
                        choix important et nous voulons être sûrs que nos clients sont satisfaits à long terme.
                      </p>
                      <p className="text-muted-foreground leading-relaxed">
                        Nous souhaitons garantir une durabilité à long terme de votre investissement.
                      </p>
                    </div>
                  </div>
                </Card>
                </Reveal>

                <Reveal delay={0.3} variants={fadeInUp}>
                  <Card className="p-8 bg-primary text-primary-foreground">
                  <div className="flex items-start gap-4">
                    <div className="w-14 h-14 rounded-lg bg-white/20 flex items-center justify-center flex-shrink-0">
                      <Leaf className="w-7 h-7" />
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold mb-3">Durabilité long-terme</h3>
                      <p className="leading-relaxed mb-4 opacity-90">
                        Nous avons choisi les meilleurs composants du marché pour construire un produit supérieur. 
                        Nous avons à cœur de proposer des solutions durables. Nos adoucisseurs possèdent jusqu'à 
                        30 ans de durée de vie. Rien que ça.
                      </p>
                      <p className="leading-relaxed opacity-90">
                        Nous croyons que c'est en prenant soin de notre planète que nous pouvons garantir une 
                        qualité de vie à long terme pour tous.
                      </p>
                    </div>
                  </div>
                </Card>
                </Reveal>

                <Reveal delay={0.4} variants={fadeInUp}>
                  <Card className="p-8">
                  <div className="flex items-start gap-4">
                    <div className="w-14 h-14 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <Eye className="w-7 h-7 text-primary" />
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold mb-3">Transparence</h3>
                      <p className="text-muted-foreground leading-relaxed mb-4">
                        Avec Purefy, pas de surprise sur la facture, que des économies au long-terme. 
                        Nous vous proposons toujours un devis clair et détaillé avant de démarrer tout projet, 
                        car la transparence est essentielle pour une relation de confiance avec nos clients.
                      </p>
                      <p className="text-muted-foreground leading-relaxed">
                        Nous sommes toujours à l'écoute de vos besoins et de vos préoccupations.
                      </p>
                    </div>
                  </div>
                </Card>
                </Reveal>
              </div>
            </div>
          </div>
        </section>

        <section className="py-20 md:py-32 px-4 sm:px-6 lg:px-8 bg-muted/30">
          <div className="max-w-7xl mx-auto">
            <Reveal variants={fadeInUp}>
              <div className="text-center mb-16">
                <p className="text-primary text-sm font-semibold uppercase tracking-wide mb-4">
                  L'équipe
                </p>
                <h2 className="text-3xl md:text-4xl font-bold mb-6">
                  Une équipe aux petits soins pour une eau douce à l'infini
                </h2>
                <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
                  Des professionnels passionnés et certifiés à votre service au Luxembourg
                </p>
              </div>
            </Reveal>

            <div className="grid lg:grid-cols-2 gap-12 items-center mb-12">
              <Reveal delay={0.1} variants={fadeInUp}>
                <div className="rounded-lg overflow-hidden shadow-lg">
                <img 
                  src={technicianKitchenImage} 
                  alt="Technicien Purefy au travail dans une cuisine professionnelle"
                  className="w-full h-full object-cover"
                />
                </div>
              </Reveal>

              <div className="grid grid-cols-2 gap-6">
                <Reveal delay={0.2} variants={fadeInUp}>
                  <Card className="p-8 text-center hover-elevate">
                  <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6">
                    <Users className="w-10 h-10 text-primary" />
                  </div>
                  <h3 className="font-semibold text-lg mb-2">Direction</h3>
                  <p className="text-sm text-muted-foreground">Administrateur gérant</p>
                </Card>
                </Reveal>

                <Reveal delay={0.3} variants={fadeInUp}>
                  <Card className="p-8 text-center hover-elevate">
                  <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6">
                    <Users className="w-10 h-10 text-primary" />
                  </div>
                  <h3 className="font-semibold text-lg mb-2">Équipe technique</h3>
                  <p className="text-sm text-muted-foreground">Directeur technique & techniciens</p>
                </Card>
                </Reveal>

                <Reveal delay={0.4} variants={fadeInUp}>
                  <Card className="p-8 text-center hover-elevate">
                  <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6">
                    <Users className="w-10 h-10 text-primary" />
                  </div>
                  <h3 className="font-semibold text-lg mb-2">Équipe commerciale</h3>
                  <p className="text-sm text-muted-foreground">Commercial Luxembourg</p>
                </Card>
                </Reveal>

                <Reveal delay={0.5} variants={fadeInUp}>
                  <Card className="p-8 text-center hover-elevate">
                  <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6">
                    <Users className="w-10 h-10 text-primary" />
                  </div>
                  <h3 className="font-semibold text-lg mb-2">Service administratif</h3>
                  <p className="text-sm text-muted-foreground">Administration & comptabilité</p>
                </Card>
                </Reveal>
              </div>
            </div>
          </div>
        </section>

        <section className="py-20 md:py-32 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <Reveal variants={fadeInUp}>
                <div>
                <h2 className="text-3xl md:text-4xl font-bold mb-6">
                  Pourquoi choisir Purefy Luxembourg ?
                </h2>
                <div className="space-y-6">
                  <div className="flex gap-4">
                    <div className="flex-shrink-0">
                      <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                        <CheckCircle2 className="w-6 h-6 text-primary" />
                      </div>
                    </div>
                    <div>
                      <h3 className="font-semibold mb-2">Installation professionnelle</h3>
                      <p className="text-muted-foreground">
                        Nos techniciens certifiés assurent une installation rapide et soignée
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <div className="flex-shrink-0">
                      <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                        <Clock className="w-6 h-6 text-primary" />
                      </div>
                    </div>
                    <div>
                      <h3 className="font-semibold mb-2">Service réactif</h3>
                      <p className="text-muted-foreground">
                        Intervention rapide et support client disponible pour vous accompagner
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <div className="flex-shrink-0">
                      <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                        <Shield className="w-6 h-6 text-primary" />
                      </div>
                    </div>
                    <div>
                      <h3 className="font-semibold mb-2">Garantie à vie</h3>
                      <p className="text-muted-foreground">
                        Tranquillité d'esprit totale avec notre garantie à vie sur tous nos produits
                      </p>
                    </div>
                  </div>
                </div>
                </div>
              </Reveal>

              <Reveal delay={0.1} variants={fadeInUp}>
                <Card className="p-10 bg-gradient-to-br from-primary/5 to-accent/5">
                <h3 className="text-2xl font-bold mb-6">
                  Besoin d'une analyse d'eau ou d'un devis personnalisé ?
                </h3>
                <p className="text-muted-foreground leading-relaxed mb-8">
                  Contactez nos experts Purefy Luxembourg pour une analyse gratuite de votre eau 
                  et un devis personnalisé sans engagement. Notre équipe vous accompagne à chaque 
                  étape de votre projet.
                </p>
                <Button size="lg" asChild className="w-full" data-testid="button-cta-quote">
                  <Link href="/contact">Obtenir mon devis gratuit</Link>
                </Button>
              </Card>
              </Reveal>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
