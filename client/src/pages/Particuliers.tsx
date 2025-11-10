import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Home, Droplets, Heart, Wallet, Shield, TrendingDown, Sparkles, Users } from "lucide-react";
import happyFamilyImage from "@assets/pexels-mart-production-7415122_1762777364339.webp";
import waterGlassImage from "@assets/pexels-mikhail-nilov-6933132_1762777364339.webp";
import familyKitchenImage from "@assets/pexels-rdne-5593640_1762777364339.webp";
import handWashingImage from "@assets/pexels-ketut-subiyanto-4474058_1762777364340.webp";
import childFishImage from "@assets/pexels-mart-production-8434582_1762777364340.webp";
import Reveal from "@/components/Reveal";
import { fadeInUp } from "@/lib/animations";

import { Link } from "wouter";

export default function Particuliers() {

  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />
      <main className="flex-1">
        <Reveal>
          <div className="relative min-h-[600px] flex items-center overflow-hidden">
          <div 
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url(${happyFamilyImage})` }}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-background/95 via-background/85 to-background/40" />
          
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32">
            <div className="max-w-2xl">
              <Badge className="mb-4 text-xs uppercase tracking-wide">
                Particuliers
              </Badge>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6">
                Une eau pure à l'infini pour toute la famille
              </h1>
              <p className="text-lg md:text-xl text-muted-foreground leading-relaxed mb-8">
                Au Luxembourg, l'eau dure peut causer divers problèmes dans votre maison et 
                peut également rendre vos cheveux et votre peau rêches et ternes. 
                Protégez vos appareils ménagers, vos tuyauteries, votre peau... votre foyer au grand complet !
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
                  Confiez votre traitement de l'eau à Purefy Luxembourg
                </h2>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  Chez Purefy Luxembourg, nous comprenons que les problèmes liés à l'eau dure 
                  peuvent être sources de stress pour votre maison et le bien-être de votre famille.
                </p>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  C'est pourquoi nous avons développé une gamme d'adoucisseurs d'eau de qualité 
                  supérieure pour vous aider à résoudre ces problèmes de manière efficace et durable.
                </p>
                <p className="text-muted-foreground leading-relaxed mb-8">
                  En choisissant Purefy Luxembourg, vous bénéficiez d'un produit de qualité supérieure, 
                  d'une installation professionnelle et d'un service client dédié pour vous aider à 
                  trouver la solution adaptée aux besoins de votre famille.
                </p>
                <Button asChild data-testid="button-care-quote">
                  <Link href="/contact">Demander un devis gratuit</Link>
                </Button>
                </div>
              </Reveal>

              <div className="grid grid-cols-2 gap-6">
                <Reveal delay={0.1} variants={fadeInUp}>
                  <Card className="p-6 bg-primary text-primary-foreground">
                  <div className="text-4xl font-bold mb-2">+2000</div>
                  <p className="text-sm opacity-90">familles luxembourgeoises</p>
                  <p className="text-xs mt-2 opacity-75">
                    Faites confiance à l'expérience de milliers de familles satisfaites
                  </p>
                </Card>
                </Reveal>
                <Reveal delay={0.2} variants={fadeInUp}>
                  <Card className="p-6">
                  <div className="text-4xl font-bold text-primary mb-2">+3M</div>
                  <p className="text-sm text-muted-foreground">de litres d'eau adoucie</p>
                  <p className="text-xs mt-2 text-muted-foreground">
                    Une eau pure au quotidien pour votre famille
                  </p>
                </Card>
                </Reveal>
                <Reveal delay={0.3} variants={fadeInUp}>
                  <Card className="p-6">
                  <div className="text-4xl font-bold text-primary mb-2">100%</div>
                  <p className="text-sm text-muted-foreground">satisfaction client</p>
                  <p className="text-xs mt-2 text-muted-foreground">
                    Notre priorité : votre bien-être familial
                  </p>
                </Card>
                </Reveal>
                <Reveal delay={0.4} variants={fadeInUp}>
                  <Card className="p-6 bg-accent/30">
                  <div className="text-4xl font-bold text-primary mb-2">À vie</div>
                  <p className="text-sm text-muted-foreground">garantie incluse</p>
                  <p className="text-xs mt-2 text-muted-foreground">
                    Tranquillité d'esprit garantie
                  </p>
                </Card>
                </Reveal>
              </div>
            </div>
          </div>
        </section>

        <section className="py-20 md:py-32 px-4 sm:px-6 lg:px-8 bg-muted/30">
          <div className="max-w-7xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-16 items-center mb-16">
              <Reveal variants={fadeInUp}>
                <div className="order-2 lg:order-1">
                <img 
                  src={waterGlassImage} 
                  alt="Eau pure avec citron" 
                  className="rounded-lg shadow-lg w-full h-auto object-cover"
                />
                </div>
              </Reveal>
              <Reveal delay={0.1} variants={fadeInUp}>
                <div className="order-1 lg:order-2">
                <p className="text-primary text-sm font-semibold uppercase tracking-wide mb-4">
                  Une eau plus saine
                </p>
                <h2 className="text-3xl md:text-4xl font-bold mb-6">
                  Faire disparaître le calcaire grâce à un adoucisseur d'eau
                </h2>
                <p className="text-lg text-muted-foreground mb-6">
                  Au Luxembourg, le calcaire est un problème auquel de nombreuses familles sont confrontées. 
                  Découvrez son impact sur votre quotidien et comment Purefy peut vous aider.
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  Une eau douce et pure pour toute la famille, c'est la garantie d'un quotidien plus sain, 
                  d'économies substantielles et d'un confort incomparable.
                </p>
                </div>
              </Reveal>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              <Reveal delay={0.2} variants={fadeInUp}>
                <Card className="p-8 text-center">
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6">
                  <TrendingDown className="w-8 h-8 text-primary" />
                </div>
                <div className="text-4xl font-bold text-primary mb-2">15%</div>
                <h3 className="font-semibold mb-3">de dépenses énergétiques</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  C'est le pourcentage moyen que consomment vos électroménagers en plus par mois, 
                  à cause du calcaire. L'eau calcaire met plus longtemps à chauffer.
                </p>
              </Card>
              </Reveal>

              <Reveal delay={0.3} variants={fadeInUp}>
                <Card className="p-8 text-center">
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6">
                  <Sparkles className="w-8 h-8 text-primary" />
                </div>
                <div className="text-4xl font-bold text-primary mb-2">3x</div>
                <h3 className="font-semibold mb-3">plus de produits nettoyants</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Pour une même surface lavable, le calcaire vous fera utiliser trois fois plus 
                  de produits ménagers. Avec l'eau douce, vos produits deviennent plus efficaces.
                </p>
              </Card>
              </Reveal>

              <Reveal delay={0.4} variants={fadeInUp}>
                <Card className="p-8 text-center">
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6">
                  <Droplets className="w-8 h-8 text-primary" />
                </div>
                <div className="text-4xl font-bold text-primary mb-2">120</div>
                <h3 className="font-semibold mb-3">bouteilles en plastique</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  C'est le nombre de bouteilles d'eau consommées par personne par an au Luxembourg. 
                  Pour une famille de 4, ça fait 14 kilos de plastique par an !
                </p>
              </Card>
              </Reveal>

              <Reveal delay={0.5} variants={fadeInUp}>
                <Card className="p-8 text-center bg-primary text-primary-foreground">
                <div className="w-16 h-16 rounded-full bg-white/20 flex items-center justify-center mx-auto mb-6">
                  <Home className="w-8 h-8" />
                </div>
                <div className="text-4xl font-bold mb-2">85%</div>
                <h3 className="font-semibold mb-3">des problèmes de machines</h3>
                <p className="text-sm leading-relaxed opacity-90">
                  ...sont causés par le calcaire au Luxembourg. Du lave-vaisselle à la machine à 
                  café, ils subissent tous une durée de vie diminuée.
                </p>
              </Card>
              </Reveal>
            </div>
          </div>
        </section>

        <section className="py-20 md:py-32 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-16 items-center mb-16">
              <Reveal variants={fadeInUp}>
                <div>
                <img 
                  src={familyKitchenImage} 
                  alt="Famille utilisant l'eau du robinet" 
                  className="rounded-lg shadow-lg w-full h-auto object-cover"
                />
                </div>
              </Reveal>
              <Reveal delay={0.1} variants={fadeInUp}>
                <div>
                <h2 className="text-3xl md:text-4xl font-bold mb-6">
                  Une eau pure pour toute la famille, au quotidien
                </h2>
                <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                  De la cuisine à la salle de bain, profitez d'une eau douce et pure dans toute votre maison. 
                  Vos enfants méritent ce qu'il y a de mieux pour leur santé et leur bien-être.
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  Avec Purefy, transformez l'eau de votre robinet en une source de bien-être quotidien 
                  pour toute la famille. Plus besoin d'acheter des bouteilles d'eau en plastique !
                </p>
                </div>
              </Reveal>
            </div>

            <Reveal variants={fadeInUp}>
              <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                Les bénéfices d'un adoucisseur Purefy pour votre famille
              </h2>
              <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
                Améliorez le quotidien de toute votre famille avec une eau douce et pure
              </p>
              </div>
            </Reveal>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
              <Reveal delay={0.1} variants={fadeInUp}>
                <Card className="p-8">
                <div className="w-14 h-14 rounded-lg bg-primary/10 flex items-center justify-center mb-6">
                  <Heart className="w-7 h-7 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-4">Peau et cheveux doux</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Dites adieu aux démangeaisons et à la peau sèche. Vos enfants et toute la famille 
                  profiteront d'une eau douce qui respecte la peau et les cheveux.
                </p>
              </Card>
              </Reveal>

              <Reveal delay={0.2} variants={fadeInUp}>
                <Card className="p-8">
                <div className="w-14 h-14 rounded-lg bg-primary/10 flex items-center justify-center mb-6">
                  <Wallet className="w-7 h-7 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-4">Économies familiales</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Réduisez jusqu'à 650€ par an sur l'énergie, les produits d'entretien et la maintenance. 
                  Un investissement rentable pour votre budget familial.
                </p>
              </Card>
              </Reveal>

              <Reveal delay={0.3} variants={fadeInUp}>
                <Card className="p-8">
                <div className="w-14 h-14 rounded-lg bg-primary/10 flex items-center justify-center mb-6">
                  <Home className="w-7 h-7 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-4">Protection de votre maison</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Protégez vos canalisations, chauffe-eau et tous vos appareils contre le tartre. 
                  Prolongez la durée de vie de votre équipement.
                </p>
              </Card>
              </Reveal>

              <Reveal delay={0.4} variants={fadeInUp}>
                <Card className="p-8">
                <div className="w-14 h-14 rounded-lg bg-primary/10 flex items-center justify-center mb-6">
                  <Sparkles className="w-7 h-7 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-4">Linge éclatant</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Les vêtements de toute la famille restent doux et éclatants. 
                  Utilisez moins de lessive et d'adoucissant.
                </p>
              </Card>
              </Reveal>

              <Reveal delay={0.5} variants={fadeInUp}>
                <Card className="p-8">
                <div className="w-14 h-14 rounded-lg bg-primary/10 flex items-center justify-center mb-6">
                  <Users className="w-7 h-7 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-4">Service local luxembourgeois</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Nos techniciens luxembourgeois certifiés interviennent rapidement. 
                  Un service de proximité pour votre tranquillité d'esprit.
                </p>
              </Card>
              </Reveal>

              <Reveal delay={0.6} variants={fadeInUp}>
                <Card className="p-8 bg-primary text-primary-foreground">
                <div className="w-14 h-14 rounded-lg bg-white/20 flex items-center justify-center mb-6">
                  <Shield className="w-7 h-7" />
                </div>
                <h3 className="text-xl font-semibold mb-4">Garantie à vie</h3>
                <p className="leading-relaxed opacity-90">
                  Profitez d'une tranquillité d'esprit totale avec notre garantie à vie 
                  sur tous nos adoucisseurs d'eau. Pour votre famille, pour longtemps.
                </p>
              </Card>
              </Reveal>
            </div>

            <div className="grid lg:grid-cols-2 gap-8">
              <Reveal delay={0.1} variants={fadeInUp}>
                <div className="relative rounded-lg overflow-hidden shadow-lg h-[400px]">
                <img 
                  src={handWashingImage} 
                  alt="Lavage de mains avec eau douce" 
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/50 to-transparent flex items-end">
                  <div className="p-8">
                    <h3 className="text-2xl font-bold mb-3">Hygiène et douceur</h3>
                    <p className="text-muted-foreground">
                      Une eau douce pour le bien-être de toute la famille au quotidien
                    </p>
                  </div>
                </div>
                </div>
              </Reveal>
              <Reveal delay={0.2} variants={fadeInUp}>
                <div className="relative rounded-lg overflow-hidden shadow-lg h-[400px]">
                <img 
                  src={childFishImage} 
                  alt="Enfant avec eau pure" 
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/50 to-transparent flex items-end">
                  <div className="p-8">
                    <h3 className="text-2xl font-bold mb-3">Eau pure et saine</h3>
                    <p className="text-muted-foreground">
                      Pour le bonheur et la santé de vos enfants
                    </p>
                  </div>
                </div>
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        <section className="py-20 md:py-32 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-primary/5 to-accent/5">
          <Reveal variants={fadeInUp}>
            <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Prêt à offrir une eau pure à votre famille ?
            </h2>
            <p className="text-lg text-muted-foreground mb-4">
              Rejoignez les milliers de familles luxembourgeoises qui ont fait confiance à Purefy.
            </p>
            <p className="text-lg text-muted-foreground mb-8">
              Demandez votre devis personnalisé gratuit et sans engagement. 
              Notre équipe locale vous contactera dans les 24 heures.
            </p>
            <Button size="lg" asChild data-testid="button-final-quote">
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
