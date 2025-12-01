import veoliaLogo from "@assets/veolia-luxembourg_1764587893906.png";
import equansLogo from "@assets/Equans_Logo_1764587893929.png";
import soclairLogo from "@assets/soclair_logo_dark_1764587893930.png";
import parlementEuropeenLogo from "@assets/meta-facebook-fr_1764587893930.jpg";
import villeLuxembourgLogo from "@assets/Ville-de-Luxembourg_1764587893931.png";
import bwtLogo from "@assets/BWT_logo_2020_1764587893932.png";
import { useTranslation, type Language } from "@/lib/i18n";

const partners = [
  {
    name: "Veolia Luxembourg",
    logo: veoliaLogo
  },
  {
    name: "Equans",
    logo: equansLogo
  },
  {
    name: "Soclair Equipements S.A.",
    logo: soclairLogo
  },
  {
    name: "Parlement européen",
    logo: parlementEuropeenLogo
  },
  {
    name: "Ville de Luxembourg",
    logo: villeLuxembourgLogo
  },
  {
    name: "BWT - Best Water Technology",
    logo: bwtLogo
  },
];

const content: Record<Language, {
  sectionLabel: string;
  defaultTitle: string;
  defaultSubtitle: string;
  trustMessage: string;
}> = {
  fr: {
    sectionLabel: "Nos partenaires",
    defaultTitle: "Nos références",
    defaultSubtitle: "Purefy accompagne de nombreuses entreprises de renom dans leur gestion de l'eau",
    trustMessage: "Ces partenaires de confiance nous accompagnent dans notre mission de qualité",
  },
  pt: {
    sectionLabel: "Os nossos parceiros",
    defaultTitle: "As nossas referências",
    defaultSubtitle: "A Purefy acompanha numerosas empresas de renome na sua gestão da água",
    trustMessage: "Estes parceiros de confiança acompanham-nos na nossa missão de qualidade",
  },
  lb: {
    sectionLabel: "Eis Partner",
    defaultTitle: "Eis Referenzen",
    defaultSubtitle: "Purefy begleet vill renomméiert Betriber bei hirer Waassergestioun",
    trustMessage: "Dës vertrauenswürdeg Partner begleeden eis an eiser Qualitéitsmissioun",
  },
};

interface PartnersLogosProps {
  title?: string;
  subtitle?: string;
  variant?: "light" | "dark";
}

export default function PartnersLogos({ 
  title, 
  subtitle,
  variant = "light"
}: PartnersLogosProps) {
  const { language } = useTranslation();
  const c = content[language];
  
  return (
    <section className={`py-20 md:py-32 px-4 sm:px-6 lg:px-8 ${variant === "dark" ? "bg-muted/30" : ""}`}>
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-primary text-sm font-semibold uppercase tracking-wide mb-4">
            {c.sectionLabel}
          </p>
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            {title || c.defaultTitle}
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            {subtitle || c.defaultSubtitle}
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-8 md:gap-12">
          {partners.map((partner, index) => (
            <div 
              key={index}
              className="flex items-center justify-center p-8 bg-card rounded-lg hover-elevate transition-all duration-300"
              data-testid={`logo-partner-${index}`}
            >
              <img 
                src={partner.logo} 
                alt={`Logo ${partner.name}`}
                className="max-w-full max-h-20 w-auto h-auto object-contain"
                loading="lazy"
              />
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <p className="text-muted-foreground">
            {c.trustMessage}
          </p>
        </div>
      </div>
    </section>
  );
}
