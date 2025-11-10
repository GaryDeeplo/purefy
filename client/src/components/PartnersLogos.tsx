const partners = [
  {
    name: "Royal Standard de Liège",
    logo: "https://cdn.prod.website-files.com/62780296b1c98b6e69a1a3c1/6290da9b9a21b2eb7eb4b17a_Royal_Standard_de_Liege.svg.png"
  },
  {
    name: "Deckers",
    logo: "https://cdn.prod.website-files.com/62780296b1c98b6e69a1a3c1/63b57b6cef59604267438c69_Deckers_Outdoor_Corporation_201x_logo.svg"
  },
  {
    name: "Keolis",
    logo: "https://cdn.prod.website-files.com/62780296b1c98b6e69a1a3c1/6290da1d598c97179138ec1e_Keolis-removebg-preview.png"
  },
  {
    name: "Novotel",
    logo: "https://cdn.prod.website-files.com/62780296b1c98b6e69a1a3c1/6290d95a8aba4a1abd359c84_Novotel.jpg"
  },
  {
    name: "Ibis Budget",
    logo: "https://cdn.prod.website-files.com/62780296b1c98b6e69a1a3c1/6290d95a4f89147adca35775_Ibis%20budget.png"
  },
  {
    name: "ISoSL",
    logo: "https://cdn.prod.website-files.com/62780296b1c98b6e69a1a3c1/63b57d308e3bf1cf4b93b1be_Logo_ISoSL_256px.png"
  },
  {
    name: "Saffraanberg",
    logo: "https://cdn.prod.website-files.com/62780296b1c98b6e69a1a3c1/63b57dcd8f521e57d9f367e1_logo-saffraanberg.jpg"
  },
  {
    name: "Liège Airport",
    logo: "https://cdn.prod.website-files.com/62780296b1c98b6e69a1a3c1/63b57e4ad4aad8611f4ddecf_lgg-logo-edcb0a05ab.svg"
  },
  {
    name: "SNCB",
    logo: "https://cdn.prod.website-files.com/62780296b1c98b6e69a1a3c1/63b57e686afec62c56e9ff07_logo-sncb.jpg"
  },
  {
    name: "American Express",
    logo: "https://cdn.prod.website-files.com/62780296b1c98b6e69a1a3c1/63b57f648bb820bf2304bb5e_png-transparent-amex-card-credit-logo-logos-logos-and-brands-icon.png"
  },
  {
    name: "Dell",
    logo: "https://cdn.prod.website-files.com/62780296b1c98b6e69a1a3c1/63b57ffb1b38e6160ae062a4_dell-logo.jpg"
  },
  {
    name: "ING",
    logo: "https://cdn.prod.website-files.com/62780296b1c98b6e69a1a3c1/63b580436afec616e6ea20a7_ING_Group_N.V._Logo.svg.png"
  },
  {
    name: "TPF",
    logo: "https://cdn.prod.website-files.com/62780296b1c98b6e69a1a3c1/63b58082ceade918b9cb9669_tpf-logo-redux.png"
  },
  {
    name: "Equans",
    logo: "https://cdn.prod.website-files.com/62780296b1c98b6e69a1a3c1/63b580dd11e7169d92954ba4_Equans-.png"
  },
  {
    name: "SPIE",
    logo: "https://cdn.prod.website-files.com/62780296b1c98b6e69a1a3c1/63b5814c6afec6f6a7ea3a98_spie-vector-logo.png"
  },
  {
    name: "Accor",
    logo: "https://cdn.prod.website-files.com/62780296b1c98b6e69a1a3c1/63b581fd8f521ed8b3f3d1d2_Accor_Logo.png"
  },
];

interface PartnersLogosProps {
  title?: string;
  subtitle?: string;
  variant?: "light" | "dark";
}

export default function PartnersLogos({ 
  title = "Nos références", 
  subtitle = "Purefy accompagne de nombreuses entreprises de renom dans leur gestion de l'eau",
  variant = "light"
}: PartnersLogosProps) {
  return (
    <section className={`py-20 md:py-32 px-4 sm:px-6 lg:px-8 ${variant === "dark" ? "bg-muted/30" : ""}`}>
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-primary text-sm font-semibold uppercase tracking-wide mb-4">
            Nos partenaires
          </p>
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            {title}
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            {subtitle}
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 md:gap-12">
          {partners.map((partner, index) => (
            <div 
              key={index}
              className="flex items-center justify-center p-6 bg-card rounded-lg hover-elevate transition-all duration-300 grayscale hover:grayscale-0"
              data-testid={`logo-partner-${index}`}
            >
              <img 
                src={partner.logo} 
                alt={`Logo ${partner.name}`}
                className="max-w-full max-h-16 w-auto h-auto object-contain"
                loading="lazy"
              />
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <p className="text-muted-foreground">
            Et bien d'autres entreprises nous font confiance pour leurs installations d'adoucissement d'eau
          </p>
        </div>
      </div>
    </section>
  );
}
