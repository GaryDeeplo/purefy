import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import PartnersLogos from "@/components/PartnersLogos";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Building2, Car, Briefcase, Droplets, CheckCircle2, Award, TrendingDown, Clock, Shield } from "lucide-react";
import technicianSoftenerImage from "@assets/image_1762780518812.webp";
import technicianKitchenImage from "@assets/470001293_1066496768607609_4070253107100969544_n_1762780861995.webp";
import purefyVanImage from "@assets/150935037_182362957020999_7742851986644368259_n_1762780862050.webp";
import carWashImage from "@assets/pexels-pixabay-372810_1762787255082.webp";
import officeWaterImage from "@assets/pexels-cottonbro-4098232_1762787255068.webp";
import Reveal from "@/components/Reveal";
import { fadeInUp } from "@/lib/animations";

import { Link } from "wouter";

export default function Entreprises() {

  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />
      <main className="flex-1">
        <Reveal>
          <div className="relative min-h-[600px] flex items-center overflow-hidden">
          <div 
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url(${technicianSoftenerImage})` }}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-background/95 via-background/85 to-background/40" />
          
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32">
            <div className="max-w-2xl">
              <Badge className="mb-4 text-xs uppercase tracking-wide">
                Entreprises
              </Badge>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6" data-testid="text-hero-title">
                Adoucisseurs d'eau pour entreprises
              </h1>
              <p className="text-lg md:text-xl text-muted-foreground leading-relaxed mb-8" data-testid="text-hero-subtitle">
                Gérant d'entreprise ? Restaurateur ? Responsable de car-wash ? Améliorez la rentabilité de 
                votre entreprise en réduisant les coûts de réparation et de maintenance tout en améliorant 
                la qualité de vos produits ou services avec nos solutions sur mesure.
              </p>
              <p className="text-lg text-muted-foreground mb-8">
                Que l'eau serve à la consommation ou au nettoyage, elle sera pure et sans calcaire.
              </p>
              <Button size="lg" asChild data-testid="button-hero-quote">
                <Link href="/contact">Demandez votre devis gratuit</Link>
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
                  Aux petits soins
                </p>
                <h2 className="text-3xl md:text-4xl font-bold mb-6">
                  Un osmoseur pour une eau plus pure
                </h2>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  Un osmoseur vous fournira une meilleure qualité d'eau. Avec une eau plus pure et au meilleur goût, 
                  c'est toute votre entreprise qui bénéficiera d'une solution écologique et économique. Que l'eau 
                  serve à la consommation ou au nettoyage, elle sera pure et sans calcaire.
                </p>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  L'osmoseur de Purefy est fabriqué en interne. Nous centralisons toute la chaîne : de la production 
                  à la mise en service en passant par la livraison et l'installation, mais également l'entretien de 
                  la machine.
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  Nous proposons aux clients des alternatives et possibilités afin de répondre au mieux à leurs 
                  attentes et de mettre en exergue la solution optimale. Le tout, jusqu'à -25% d'économies par 
                  rapport aux concurrents sur le marché, pour la même gamme de produits.
                </p>
                </div>
              </Reveal>

              <div className="grid grid-cols-2 gap-6">
                <Reveal delay={0.1} variants={fadeInUp}>
                  <Card className="p-6 bg-primary text-primary-foreground">
                  <div className="text-4xl font-bold mb-2">300+</div>
                  <p className="text-sm opacity-90">installations</p>
                  <p className="text-xs mt-2 opacity-75">
                    au Luxembourg
                  </p>
                </Card>
                </Reveal>
                <Reveal delay={0.2} variants={fadeInUp}>
                  <Card className="p-6">
                  <div className="text-4xl font-bold text-primary mb-2">+1.2M</div>
                  <p className="text-sm text-muted-foreground">litres d'eau adoucie</p>
                  <p className="text-xs mt-2 text-muted-foreground">
                    chaque mois
                  </p>
                </Card>
                </Reveal>
                <Reveal delay={0.3} variants={fadeInUp}>
                  <Card className="p-6">
                  <div className="text-4xl font-bold text-primary mb-2">25%</div>
                  <p className="text-sm text-muted-foreground">d'économies</p>
                  <p className="text-xs mt-2 text-muted-foreground">
                    vs. la concurrence
                  </p>
                </Card>
                </Reveal>
                <Reveal delay={0.4} variants={fadeInUp}>
                  <Card className="p-6 bg-accent/30">
                  <div className="text-4xl font-bold text-primary mb-2">24/7</div>
                  <p className="text-sm text-muted-foreground">support client</p>
                  <p className="text-xs mt-2 text-muted-foreground">
                    Service réactif
                  </p>
                </Card>
                </Reveal>
              </div>
            </div>

            <Reveal delay={0.1} variants={fadeInUp}>
              <div className="mt-16 p-8 bg-muted/30 rounded-lg">
              <div className="grid md:grid-cols-2 gap-8">
                <div className="flex gap-4">
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                      <Shield className="w-6 h-6 text-primary" />
                    </div>
                  </div>
                  <div>
                    <h3 className="font-semibold mb-2">Protection de vos équipements</h3>
                    <p className="text-sm text-muted-foreground">
                      Si vous êtes propriétaire d'un hôtel, d'un restaurant, d'un bureau, d'un magasin ou d'un 
                      centre de lavage de voitures, il est important de veiller à ce que votre entreprise dispose 
                      de l'adoucisseur d'eau qu'elle mérite.
                    </p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                      <TrendingDown className="w-6 h-6 text-primary" />
                    </div>
                  </div>
                  <div>
                    <h3 className="font-semibold mb-2">Économies à long terme</h3>
                    <p className="text-sm text-muted-foreground">
                      Saviez-vous que les problèmes d'eau dure peuvent également affecter vos chaudières, 
                      machines à laver et même votre piscine ? Nos solutions innovantes protègent vos équipements 
                      contre le dépôt de calcaire.
                    </p>
                  </div>
                </div>
              </div>
              </div>
            </Reveal>
          </div>
        </section>

        <section className="py-20 md:py-32 px-4 sm:px-6 lg:px-8 bg-muted/30">
          <div className="max-w-7xl mx-auto">
            <Reveal variants={fadeInUp}>
              <div className="text-center mb-16">
                <h2 className="text-3xl md:text-4xl font-bold mb-6">
                  Vos problèmes, nos solutions
                </h2>
                <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
                  Des solutions adaptées à chaque secteur d'activité au Luxembourg
                </p>
              </div>
            </Reveal>

            <div className="grid lg:grid-cols-3 gap-8 mb-16">
              <Reveal delay={0.1} variants={fadeInUp}>
                <Card className="p-10 hover-elevate">
                <div className="mb-6">
                  <div className="w-16 h-16 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                    <Building2 className="w-8 h-8 text-primary" />
                  </div>
                  <h3 className="text-2xl font-bold mb-4">HoReCa</h3>
                </div>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  Dans le secteur de l'HORECA au Luxembourg, l'eau dure peut causer de nombreux problèmes 
                  qui peuvent avoir un impact sur la qualité de votre service et la satisfaction de vos clients.
                </p>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  Les taches difficiles à enlever sur la vaisselle et les verres peuvent être un véritable 
                  problème pour votre image de marque, tandis que les appareils ménagers endommagés peuvent 
                  entraîner des coûts de réparation importants et une perte de productivité.
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  De plus, l'eau dure peut affecter la qualité de vos boissons et de vos aliments, ce qui 
                  peut déplaire à vos clients.
                </p>
              </Card>
              </Reveal>

              <Reveal delay={0.2} variants={fadeInUp}>
                <Card className="p-10 hover-elevate">
                <div className="mb-6">
                  <div className="w-16 h-16 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                    <Car className="w-8 h-8 text-primary" />
                  </div>
                  <h3 className="text-2xl font-bold mb-4">Car-Wash</h3>
                </div>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  Les centres de lavage de voitures utilisent de l'eau osmosée traitée pour éliminer 
                  les résidus de calcaire et de minéraux avant de laver les voitures.
                </p>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  Les taches difficiles à enlever, les appareils ménagers endommagés et les problèmes 
                  de peau et de cheveux peuvent tous causer des problèmes dans votre activité. 
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  Purefy propose une solution "zéro traces", spécifiquement adaptée au secteur du 
                  lavage de voiture et du car-washing.
                </p>
              </Card>
              </Reveal>

              <Reveal delay={0.3} variants={fadeInUp}>
                <Card className="p-10 hover-elevate">
                <div className="mb-6">
                  <div className="w-16 h-16 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                    <Briefcase className="w-8 h-8 text-primary" />
                  </div>
                  <h3 className="text-2xl font-bold mb-4">Bureaux</h3>
                </div>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  Que vous soyez team café, thé, ou eau minérale, votre espace de travail à Luxembourg-Ville, 
                  Kirchberg ou ailleurs au Grand-Duché doit disposer d'une eau pure, claire, et limpide pour 
                  vous et vos employés.
                </p>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  En plus de prolonger la durée de vie des appareils utilisant de l'eau dans votre bureau, 
                  un adoucisseur d'eau peut également vous faire économiser du temps et de l'argent en 
                  facilitant le nettoyage.
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  Chez Purefy, nous comprenons plus que quiconque l'importance de disposer d'une eau de 
                  qualité dans les espaces de travail.
                </p>
              </Card>
              </Reveal>
            </div>

            <div className="mt-16 grid lg:grid-cols-2 gap-8">
              <Reveal delay={0.1} variants={fadeInUp}>
                <div className="rounded-lg overflow-hidden shadow-lg">
                <img 
                  src={carWashImage} 
                  alt="Station de lavage automobile utilisant l'eau adoucie Purefy"
                  className="w-full h-[400px] object-cover"
                  loading="lazy"
                />
                </div>
              </Reveal>
              <Reveal delay={0.2} variants={fadeInUp}>
                <div className="rounded-lg overflow-hidden shadow-lg">
                <img 
                  src={officeWaterImage} 
                  alt="Espace de travail professionnel avec eau pure Purefy"
                  className="w-full h-[400px] object-cover"
                  loading="lazy"
                />
                </div>
              </Reveal>
            </div>

            <Reveal delay={0.3} variants={fadeInUp}>
              <div className="mt-8 rounded-lg overflow-hidden shadow-lg">
              <img 
                src={technicianKitchenImage} 
                alt="Technicien Purefy intervenant dans une cuisine professionnelle au Luxembourg"
                className="w-full h-auto object-cover"
              />
              </div>
            </Reveal>
          </div>
        </section>

        <section className="py-20 md:py-32 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <Reveal variants={fadeInUp}>
                <div className="rounded-lg overflow-hidden shadow-lg">
                <img 
                  src={purefyVanImage} 
                  alt="Véhicule de service Purefy Luxembourg - intervention rapide"
                  className="w-full h-full object-cover"
                />
                </div>
              </Reveal>

              <Reveal delay={0.1} variants={fadeInUp}>
                <div>
                <p className="text-primary text-sm font-semibold uppercase tracking-wide mb-4">
                  Service professionnel
                </p>
                <h2 className="text-3xl md:text-4xl font-bold mb-6">
                  Une équipe dédiée à votre service au Luxembourg
                </h2>
                <p className="text-muted-foreground leading-relaxed mb-8">
                  Notre équipe technique intervient rapidement partout au Grand-Duché pour installer, 
                  maintenir et entretenir vos systèmes d'adoucissement et d'osmose inverse.
                </p>

                <div className="space-y-6">
                  <div className="flex gap-4">
                    <div className="flex-shrink-0">
                      <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                        <Clock className="w-6 h-6 text-primary" />
                      </div>
                    </div>
                    <div>
                      <h3 className="font-semibold mb-2">Intervention rapide</h3>
                      <p className="text-muted-foreground">
                        Support technique disponible et intervention sous 24h au Luxembourg
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <div className="flex-shrink-0">
                      <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                        <CheckCircle2 className="w-6 h-6 text-primary" />
                      </div>
                    </div>
                    <div>
                      <h3 className="font-semibold mb-2">Installation professionnelle</h3>
                      <p className="text-muted-foreground">
                        Techniciens certifiés avec expertise dans tous types d'installations commerciales
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <div className="flex-shrink-0">
                      <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                        <Award className="w-6 h-6 text-primary" />
                      </div>
                    </div>
                    <div>
                      <h3 className="font-semibold mb-2">Garantie à vie</h3>
                      <p className="text-muted-foreground">
                        Contrat de maintenance avec garantie à vie sur tous nos équipements professionnels
                      </p>
                    </div>
                  </div>
                </div>
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        <section className="py-20 md:py-32 px-4 sm:px-6 lg:px-8 bg-muted/30">
          <div className="max-w-7xl mx-auto">
            <Reveal variants={fadeInUp}>
              <div className="text-center mb-16">
              <p className="text-primary text-sm font-semibold uppercase tracking-wide mb-4">
                Nos références
              </p>
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                La confiance des entreprises luxembourgeoises
              </h2>
              <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
                Purefy participe au traitement et à l'adoucissement de l'eau de nombreuses entreprises 
                au Luxembourg
              </p>
              </div>
            </Reveal>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              <Reveal delay={0.1} variants={fadeInUp}>
                <Card className="p-8 text-center">
                <div className="text-4xl font-bold text-primary mb-2">300+</div>
                <p className="text-sm text-muted-foreground">installations au Luxembourg</p>
              </Card>
              </Reveal>
              <Reveal delay={0.2} variants={fadeInUp}>
                <Card className="p-8 text-center">
                <div className="text-4xl font-bold text-primary mb-2">50+</div>
                <p className="text-sm text-muted-foreground">restaurants équipés</p>
              </Card>
              </Reveal>
              <Reveal delay={0.3} variants={fadeInUp}>
                <Card className="p-8 text-center">
                <div className="text-4xl font-bold text-primary mb-2">30+</div>
                <p className="text-sm text-muted-foreground">stations de lavage</p>
              </Card>
              </Reveal>
              <Reveal delay={0.4} variants={fadeInUp}>
                <Card className="p-8 text-center">
                <div className="text-4xl font-bold text-primary mb-2">100%</div>
                <p className="text-sm text-muted-foreground">satisfaction client</p>
              </Card>
              </Reveal>
            </div>
          </div>
        </section>

        <PartnersLogos 
          title="Nos partenaires de confiance"
          subtitle="Purefy accompagne de nombreuses entreprises au Luxembourg et en Belgique"
        />

        <section className="py-20 md:py-32 px-4 sm:px-6 lg:px-8">
          <Reveal variants={fadeInUp}>
            <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Besoin d'une analyse d'eau ou d'un devis personnalisé ?
            </h2>
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              Contactez nos experts Purefy Luxembourg pour une analyse gratuite de votre eau et un devis 
              personnalisé sans engagement. Notre équipe vous accompagne à chaque étape de votre projet 
              professionnel.
            </p>
            <Button size="lg" asChild data-testid="button-cta-quote">
              <Link href="/contact">Obtenir mon devis gratuit</Link>
            </Button>
            </div>
          </Reveal>
        </section>
      </main>
      <Footer />
    </div>
  );
}
