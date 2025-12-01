import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Clock } from "lucide-react";
import { Link } from "wouter";
import blogImage from "@assets/generated_images/Car_washing_blog_article_3e23ba62.webp";
import tapWaterImage from "@assets/stock_images/clean_glass_of_fresh_3b693c0d.webp";
import cookingWaterImage from "@assets/stock_images/cooking_with_water_i_a6c0cb79.webp";
import waterHardnessImage from "@assets/stock_images/water_hardness_testi_4a5f2f87.jpg";
import Reveal from "@/components/Reveal";
import { fadeInUp } from "@/lib/animations";
import { useTranslation, type Language } from "@/lib/i18n";
import { buildLocalizedPath } from "@/lib/languageRouting";

const pageContent: Record<Language, {
  title: string;
  subtitle: string;
  readArticle: string;
  category: string;
  minutes: string;
}> = {
  fr: {
    title: "Blog Purefy",
    subtitle: "Nos meilleures ressources pour améliorer votre quotidien et tout savoir sur le traitement de l'eau.",
    readArticle: "Lire l'article →",
    category: "Conseils et astuces contre le calcaire",
    minutes: "minutes",
  },
  pt: {
    title: "Blog Purefy",
    subtitle: "Os nossos melhores recursos para melhorar o seu dia a dia e saber tudo sobre o tratamento de água.",
    readArticle: "Ler artigo →",
    category: "Dicas e truques contra o calcário",
    minutes: "minutos",
  },
  lb: {
    title: "Purefy Blog",
    subtitle: "Eis bescht Ressourcen fir Ären Alldag ze verbesseren an alles iwwer Waasserbehandlung ze wëssen.",
    readArticle: "Artikel liesen →",
    category: "Tipps an Tricken géint de Kalk",
    minutes: "Minutten",
  },
};

const blogPosts: Record<Language, Array<{
  id: string;
  title: string;
  excerpt: string;
  author: string;
  readTime: string;
  date: string;
  image: string;
}>> = {
  fr: [
    {
      id: "etat-des-lieux-durete-eau-luxembourg",
      title: "État des lieux de la dureté de l'eau au Luxembourg",
      excerpt: "Découvrez la situation actuelle de la dureté de l'eau dans les différentes régions du Luxembourg. Analyse complète des niveaux de calcaire, impacts sur votre quotidien et solutions efficaces pour protéger votre maison.",
      author: "Mégane de Purefy",
      readTime: "8 minutes",
      date: "28 novembre 2025",
      image: waterHardnessImage,
    },
    {
      id: "utiliser-les-bienfaits-de-leau-osmosee-pour-laver-sa-voiture",
      title: "Utiliser les bienfaits de l'eau osmosée pour laver sa voiture",
      excerpt: "Si vous êtes un propriétaire de voiture soucieux de son apparence, vous savez à quel point il est important de la laver régulièrement. Mais avez-vous déjà envisagé d'utiliser de l'eau osmosée pour laver votre voiture ?",
      author: "Mégane de Purefy",
      readTime: "3 minutes",
      date: "14 octobre 2025",
      image: blogImage,
    },
    {
      id: "comment-ameliorer-le-gout-de-leau-du-robinet",
      title: "Nos astuces pour améliorer le goût de l'eau du robinet",
      excerpt: "L'eau du robinet peut parfois avoir un goût désagréable qui peut gêner la consommation quotidienne. Découvrez nos solutions pour améliorer la qualité de votre eau.",
      author: "Mégane de Purefy",
      readTime: "2 minutes",
      date: "5 septembre 2025",
      image: tapWaterImage,
    },
    {
      id: "peut-on-cuisiner-avec-de-leau-adoucie",
      title: "Ce qu'il faut savoir avant de cuisiner avec de l'eau adoucie",
      excerpt: "Beaucoup de gens hésitent à utiliser de l'eau adoucie pour leur cuisine. Mais peut-on vraiment cuisiner avec de l'eau adoucie ? Trouvez la réponse à cette question dans notre article dédié.",
      author: "Mégane de Purefy",
      readTime: "3 minutes",
      date: "22 août 2025",
      image: cookingWaterImage,
    },
  ],
  pt: [
    {
      id: "etat-des-lieux-durete-eau-luxembourg",
      title: "Situação da dureza da água no Luxemburgo",
      excerpt: "Descubra a situação atual da dureza da água nas diferentes regiões do Luxemburgo. Análise completa dos níveis de calcário, impactos no seu dia a dia e soluções eficazes para proteger a sua casa.",
      author: "Mégane de Purefy",
      readTime: "8 minutos",
      date: "28 novembro 2025",
      image: waterHardnessImage,
    },
    {
      id: "utiliser-les-bienfaits-de-leau-osmosee-pour-laver-sa-voiture",
      title: "Utilizar os benefícios da água osmótica para lavar o carro",
      excerpt: "Se é proprietário de um carro e se preocupa com a sua aparência, sabe o quão importante é lavá-lo regularmente. Mas já considerou utilizar água osmótica para lavar o seu carro?",
      author: "Mégane de Purefy",
      readTime: "3 minutos",
      date: "14 outubro 2025",
      image: blogImage,
    },
    {
      id: "comment-ameliorer-le-gout-de-leau-du-robinet",
      title: "As nossas dicas para melhorar o sabor da água da torneira",
      excerpt: "A água da torneira pode por vezes ter um sabor desagradável que dificulta o consumo diário. Descubra as nossas soluções para melhorar a qualidade da sua água.",
      author: "Mégane de Purefy",
      readTime: "2 minutos",
      date: "5 setembro 2025",
      image: tapWaterImage,
    },
    {
      id: "peut-on-cuisiner-avec-de-leau-adoucie",
      title: "O que saber antes de cozinhar com água amaciada",
      excerpt: "Muitas pessoas hesitam em utilizar água amaciada na cozinha. Mas pode-se realmente cozinhar com água amaciada? Encontre a resposta a esta pergunta no nosso artigo dedicado.",
      author: "Mégane de Purefy",
      readTime: "3 minutos",
      date: "22 agosto 2025",
      image: cookingWaterImage,
    },
  ],
  lb: [
    {
      id: "etat-des-lieux-durete-eau-luxembourg",
      title: "Standbild vun der Waasserhäert zu Lëtzebuerg",
      excerpt: "Entdeckt déi aktuell Situatioun vun der Waasserhäert an de verschiddene Regioune vu Lëtzebuerg. Komplett Analyse vun de Kalkniveauen, Auswierkungen op Ären Alldag a wierksam Léisunge fir Äert Doheem ze schützen.",
      author: "Mégane vun Purefy",
      readTime: "8 Minutten",
      date: "28. November 2025",
      image: waterHardnessImage,
    },
    {
      id: "utiliser-les-bienfaits-de-leau-osmosee-pour-laver-sa-voiture",
      title: "D'Virdeeler vum Osmosewaasser fir Ären Auto ze wäschen",
      excerpt: "Wann Dir en Autobesëtzer sidd, deem säin Ausgesinn wichteg ass, wësst Dir wéi wichteg et ass, en regelméisseg ze wäschen. Awer hutt Dir scho mol drun geduecht, Osmosewaasser fir Ären Auto ze benotzen?",
      author: "Mégane vun Purefy",
      readTime: "3 Minutten",
      date: "14. Oktober 2025",
      image: blogImage,
    },
    {
      id: "comment-ameliorer-le-gout-de-leau-du-robinet",
      title: "Eis Tipps fir de Goût vum Krunn-Waasser ze verbesseren",
      excerpt: "D'Krunn-Waasser kann heiansdo en onangenehme Goût hunn, deen den deegleche Konsum stéiert. Entdeckt eis Léisunge fir d'Qualitéit vun Ärem Waasser ze verbesseren.",
      author: "Mégane vun Purefy",
      readTime: "2 Minutten",
      date: "5. September 2025",
      image: tapWaterImage,
    },
    {
      id: "peut-on-cuisiner-avec-de-leau-adoucie",
      title: "Wat Dir wësse musst ier Dir mat enthäertem Waasser kacht",
      excerpt: "Vill Leit zécken, enthäert Waasser an der Kichen ze benotzen. Awer kann ee wierklech mat enthäertem Waasser kachen? Fannt d'Äntwert op dës Fro an eisem Artikel.",
      author: "Mégane vun Purefy",
      readTime: "3 Minutten",
      date: "22. August 2025",
      image: cookingWaterImage,
    },
  ],
};

export default function Blog() {
  const { language } = useTranslation();
  const c = pageContent[language];
  const posts = blogPosts[language];
  
  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />
      <main className="flex-1">
        <Reveal>
          <div className="bg-gradient-to-br from-primary/10 to-accent/10 py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
              {c.title}
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
              {c.subtitle}
            </p>
          </div>
          </div>
        </Reveal>

        <section className="py-20 md:py-32 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {posts.map((post, index) => (
                <Reveal key={post.id} delay={index * 0.1} variants={fadeInUp} className="h-full">
                  <Card 
                  key={post.id} 
                  className="overflow-hidden h-full flex flex-col hover-elevate transition-all duration-300 group"
                  data-testid={`card-blog-${post.id}`}
                >
                  {post.image && (
                    <div className="relative h-48 overflow-hidden">
                      <img 
                        src={post.image} 
                        alt={post.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                  )}
                  <div className="p-6">
                    <Badge variant="secondary" className="mb-4">
                      {c.category}
                    </Badge>
                    <p className="text-sm text-muted-foreground mb-2">
                      {post.date}
                    </p>
                    <h3 className="text-xl font-semibold mb-3 line-clamp-2">
                      {post.title}
                    </h3>
                    <p className="text-muted-foreground mb-4 line-clamp-3">
                      {post.excerpt}
                    </p>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">{post.author}</span>
                      <span className="flex items-center gap-1 text-sm text-muted-foreground">
                        <Clock className="w-4 h-4" />
                        {post.readTime}
                      </span>
                    </div>
                    <Link href={buildLocalizedPath(`/blog/${post.id}`, language)}>
                      <button className="mt-4 text-primary font-semibold hover-elevate px-2 py-1 rounded-md w-full text-left">
                        {c.readArticle}
                      </button>
                    </Link>
                  </div>
                </Card>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
