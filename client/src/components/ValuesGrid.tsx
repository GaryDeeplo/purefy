import { Package, Banknote, Shield, DollarSign, Leaf, Heart } from "lucide-react";
import { Card } from "@/components/ui/card";
import technicianSoftenerImage from "@assets/image_1762780518812.png";

const values = [
  {
    id: "durabilite",
    icon: Package,
    title: "Durabilité long-terme",
    description: "Un adoucisseur d'eau Purefy protège vos canalisations, votre linge, votre foyer au grand complet. En plus de sa durée de vie jusqu'à 30 ans, il est garanti à vie tant qu'un de nos experts s'en occupe.",
  },
  {
    id: "transparence",
    icon: Banknote,
    title: "Transparence des prix",
    description: "L'eau adoucie en calcaire n'a que des bénéfices. Vous économisez sur votre facture d'énergie, vos produits nettoyants, vos électroménagers, ... soit une économie estimée de 650€ par an !",
  },
  {
    id: "garantie",
    icon: Shield,
    title: "Garantie à vie",
    description: "Avec Purefy, vous savez ce que vous payez sur toute la durée. Pas de surprise sur la facture, que des économies au long-terme.",
  },
  {
    id: "accessibilite",
    icon: DollarSign,
    title: "Accessibilité",
    description: "Tant dans les prix que dans les pièces, nos produits sont abordables et faciles à entretenir. Nous vous proposons divers modèles d'adoucisseurs, adaptés à vos besoins et à votre budget.",
  },
  {
    id: "ecologie",
    icon: Leaf,
    title: "Écologie",
    description: "Tous nos adoucisseurs éliminent le chlore, les pesticides, les herbicides, les résidus de médicaments, les sédiments, les métaux lourds et ... le calcaire. De plus, l'eau adoucie réduira votre consommation de produits nettoyants.",
  },
  {
    id: "sante",
    icon: Heart,
    title: "Santé",
    description: "Une douche avec de l'eau calcaire peut abimer votre peau et vos cheveux. Votre peau picote, votre cuir chevelu devient rêche, ... Bénéficiez d'une eau limpide pour toute la famille.",
  },
];

export default function ValuesGrid() {
  return (
    <section className="py-20 md:py-32 px-4 sm:px-6 lg:px-8 bg-muted/30">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-sm font-semibold uppercase tracking-wide text-primary mb-4" data-testid="text-values-eyebrow">
            Nos valeurs
          </p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4" data-testid="text-values-title">
            Une expertise du traitement de l'eau, à votre service
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto" data-testid="text-values-subtitle">
            Nous nous engageons à rendre l'adoucissement de l'eau accessible à tous, 
            tout en respectant une charte de qualité rigoureuse.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {values.map((value) => {
              const Icon = value.icon;
              return (
                <Card 
                  key={value.id} 
                  className="p-8 hover-elevate transition-all duration-300"
                  data-testid={`card-value-${value.id}`}
                >
                  <div className="mb-6">
                    <div className="w-14 h-14 rounded-lg bg-primary/10 flex items-center justify-center">
                      <Icon className="w-7 h-7 text-primary" />
                    </div>
                  </div>
                  <h3 className="text-xl md:text-2xl font-semibold mb-4" data-testid={`text-value-${value.id}-title`}>
                    {value.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed" data-testid={`text-value-${value.id}-description`}>
                    {value.description}
                  </p>
                </Card>
              );
            })}
          </div>

          <div className="rounded-lg overflow-hidden shadow-lg h-full">
            <img 
              src={technicianSoftenerImage} 
              alt="Technicien Purefy installant un adoucisseur d'eau de qualité supérieure"
              className="w-full h-full object-cover min-h-[500px]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
