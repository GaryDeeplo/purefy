import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import PartnersLogos from "@/components/PartnersLogos";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Factory, Zap, Settings, BarChart, Clock, Shield } from "lucide-react";
import industrialImage from "@assets/generated_images/Industrial_water_treatment_eb6ae880.webp";
import medicalWaterImage from "@assets/pexels-shvets-production-8413097_1762787377030.webp";
import foodIndustryImage from "@assets/MjAyMzA3ZDkyODY1MjgxMGM2NDNlZDIxMGZlMDg3NGE4OTQwNTc_1762789511735.webp";
import Reveal from "@/components/Reveal";
import { fadeInUp } from "@/lib/animations";

import { Link } from "wouter";

export default function Industries() {

  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />
      <main className="flex-1">
        <Reveal>
          <div className="relative min-h-[500px] flex items-center overflow-hidden">
          <div 
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url(${industrialImage})` }}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-background/95 via-background/80 to-transparent" />
          
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
            <div className="max-w-2xl">
              <p className="text-primary text-sm font-semibold uppercase tracking-wide mb-4">
                Industries
              </p>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6">
                Combattez la baisse de production
              </h1>
              <p className="text-lg md:text-xl text-muted-foreground leading-relaxed mb-8">
                Réduisez les minéraux indésirables qui peuvent entraîner une usure prématurée des équipements. 
                Contribuez à l'amélioration des performances de votre secteur (hôtellerie, agroalimentaire, intercommunales, ...).
              </p>
              <Button size="lg" asChild>
                <Link href="/contact">Demander une solution industrielle</Link>
              </Button>
            </div>
          </div>
          </div>
        </Reveal>

        <section className="py-20 md:py-32 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <Reveal variants={fadeInUp}>
              <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Votre partenaire unique pour vos systèmes d'eau
              </h2>
              <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
                Simplifiez votre gestion en choisissant un seul intermédiaire et sous-traitant pour vos systèmes d'eau.
              </p>
              </div>
            </Reveal>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              <Reveal delay={0.1} variants={fadeInUp}>
                <Card className="p-8">
                <div className="w-14 h-14 rounded-lg bg-primary/10 flex items-center justify-center mb-6">
                  <Factory className="w-7 h-7 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-4">Secteurs industriels</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Hôpitaux, casernes militaires, de police et de pompiers, groupes agroalimentaires, 
                  intercommunales et autres grands sites industriels.
                </p>
              </Card>
              </Reveal>

              <Reveal delay={0.2} variants={fadeInUp}>
                <Card className="p-8">
                <div className="w-14 h-14 rounded-lg bg-primary/10 flex items-center justify-center mb-6">
                  <Zap className="w-7 h-7 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-4">Performance optimale</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Améliorez l'efficacité énergétique de vos installations. 
                  Réduisez la consommation et les coûts opérationnels.
                </p>
              </Card>
              </Reveal>

              <Reveal delay={0.3} variants={fadeInUp}>
                <Card className="p-8">
                <div className="w-14 h-14 rounded-lg bg-primary/10 flex items-center justify-center mb-6">
                  <Settings className="w-7 h-7 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-4">Maintenance préventive</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Évitez les arrêts de production coûteux grâce à un entretien régulier. 
                  Prolongez la durée de vie de vos équipements.
                </p>
              </Card>
              </Reveal>

              <Reveal delay={0.4} variants={fadeInUp}>
                <Card className="p-8">
                <div className="w-14 h-14 rounded-lg bg-primary/10 flex items-center justify-center mb-6">
                  <BarChart className="w-7 h-7 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-4">Suivi et reporting</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Bénéficiez d'un suivi détaillé de vos installations avec rapports réguliers. 
                  Optimisez vos processus industriels.
                </p>
              </Card>
              </Reveal>

              <Reveal delay={0.5} variants={fadeInUp}>
                <Card className="p-8">
                <div className="w-14 h-14 rounded-lg bg-primary/10 flex items-center justify-center mb-6">
                  <Clock className="w-7 h-7 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-4">Intervention rapide</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Notre équipe technique intervient rapidement en cas de besoin. 
                  Minimisez les temps d'arrêt de production.
                </p>
              </Card>
              </Reveal>

              <Reveal delay={0.6} variants={fadeInUp}>
                <Card className="p-8 bg-primary text-primary-foreground">
                <div className="w-14 h-14 rounded-lg bg-white/20 flex items-center justify-center mb-6">
                  <Shield className="w-7 h-7" />
                </div>
                <h3 className="text-xl font-semibold mb-4">Partenariat à long terme</h3>
                <p className="leading-relaxed opacity-90">
                  Garantie industrielle avec contrat de maintenance sur mesure. 
                  Un seul partenaire pour tous vos besoins.
                </p>
              </Card>
              </Reveal>
            </div>

            <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-8">
              <Reveal delay={0.1} variants={fadeInUp}>
                <div className="rounded-lg overflow-hidden shadow-lg">
                <img 
                  src={medicalWaterImage} 
                  alt="Hygiène médicale - Eau pure pour secteur hospitalier et soins de santé"
                  className="w-full h-[400px] object-cover"
                  loading="lazy"
                />
                </div>
              </Reveal>
              <Reveal delay={0.2} variants={fadeInUp}>
                <div className="rounded-lg overflow-hidden shadow-lg">
                <img 
                  src={foodIndustryImage} 
                  alt="Industrie agroalimentaire - Systèmes de traitement d'eau pour production industrielle"
                  className="w-full h-[400px] object-cover"
                  loading="lazy"
                />
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        <section className="py-20 md:py-32 px-4 sm:px-6 lg:px-8 bg-muted/30">
          <Reveal variants={fadeInUp}>
            <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Solutions industrielles sur mesure
            </h2>
            <p className="text-lg text-muted-foreground mb-8">
              Contactez nos experts pour une étude complète de vos installations. 
              Nous proposons des solutions adaptées à votre volume et vos contraintes.
            </p>
            <Button size="lg" asChild>
              <Link href="/contact">Demander une étude technique</Link>
            </Button>
            </div>
          </Reveal>
        </section>

        <PartnersLogos 
          title="Nos partenaires de confiance"
          subtitle="Purefy accompagne de nombreuses entreprises au Luxembourg et en Belgique"
        />
      </main>
      <Footer />
    </div>
  );
}
