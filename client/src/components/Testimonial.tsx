import Reveal from "@/components/Reveal";

export default function Testimonial() {
  return (
    <Reveal>
      <section className="py-20 md:py-32 px-4 sm:px-6 lg:px-8 bg-muted/30">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12" data-testid="text-testimonial-title">
          La vérité sort de la bouche des clients
        </h2>
        
        <div className="relative rounded-xl overflow-hidden shadow-lg" style={{ paddingBottom: "56.25%" }} data-testid="video-testimonial">
          <iframe
            className="absolute top-0 left-0 w-full h-full"
            src="https://www.youtube.com/embed/0HTU8yG7ekY"
            title="Témoignage client Purefy Belgique - Adoucisseur d'eau"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </div>
      </div>
      </section>
    </Reveal>
  );
}
