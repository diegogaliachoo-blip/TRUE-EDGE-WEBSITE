import { useCallback, useEffect, useState } from "react";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { ArrowRight } from "lucide-react";
import useEmblaCarousel from "embla-carousel-react";

import callPutDiagram from "@/assets/call-put-options-diagram.png";
import strategiesImg from "@/assets/article-3-strategies.png";
import discordImg from "@/assets/mockup-discord-primary.jpg";

type InsightArticle = {
  id: string;
  category: string;
  title: string;
  excerpt: string;
  image: string;
  href?: string;
};

const articles: InsightArticle[] = [
  {
    id: "fundamentos",
    category: "Fundamentos",
    title: "Qué es lo que vas a aprender con True Edge",
    excerpt:
      "Una visión clara de las habilidades, estructuras y mentalidad que desarrollas dentro de True Edge para operar opciones y futuros con criterio.",
    image: callPutDiagram,
  },
  {
    id: "ejecucion",
    category: "Ejecución",
    title: "Cómo vas a poder empezar a generar alpha con lo que te enseñamos",
    excerpt:
      "Cómo pasas de entender conceptos a aplicarlos en mercado real, con gestión de riesgo, contexto y estructura profesional.",
    image: strategiesImg,
  },
  {
    id: "vision",
    category: "Visión",
    title: "Por qué he creado True Edge y en qué nos queremos convertir",
    excerpt:
      "La motivación detrás del proyecto y la visión de construir una comunidad seria basada en datos, disciplina y ejecución real.",
    image: discordImg,
  },
];

const Insights = () => {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    loop: false,
    align: "start",
    slidesToScroll: 1,
    containScroll: "trimSnaps",
  });

  const [selectedIndex, setSelectedIndex] = useState(0);
  const [scrollSnaps, setScrollSnaps] = useState<number[]>([]);

  const scrollTo = useCallback(
    (i: number) => emblaApi?.scrollTo(i),
    [emblaApi],
  );

  useEffect(() => {
    if (!emblaApi) return;
    const onSelect = () => setSelectedIndex(emblaApi.selectedScrollSnap());
    setScrollSnaps(emblaApi.scrollSnapList());
    onSelect();
    emblaApi.on("select", onSelect);
    emblaApi.on("reInit", onSelect);
    return () => {
      emblaApi.off("select", onSelect);
      emblaApi.off("reInit", onSelect);
    };
  }, [emblaApi]);

  const handleArticleClick = (article: InsightArticle) => {
    if (!article.href) return;
    window.location.href = article.href;
  };

  return (
    <section id="insights" className="py-16 md:py-24 bg-background">
      <div className="container mx-auto px-6">
        {/* Section header */}
        <div className="text-center mb-12">
          <span className="section-label">Investigación &amp; Análisis</span>
          <h2 className="text-3xl md:text-4xl font-display font-semibold text-foreground mt-3 mb-2">
            True Edge Insights
          </h2>
          <div className="gold-rule" />
          <p className="text-sm text-muted-foreground max-w-2xl mx-auto mt-4 leading-relaxed">
            Cómo pensamos, cómo operamos y cómo construimos ventaja en opciones y futuros.
          </p>
        </div>

        {/* Carousel */}
        <div className="relative">
          <div className="overflow-hidden" ref={emblaRef}>
            <div className="flex gap-6">
              {articles.map((article) => (
                <div
                  key={article.id}
                  className="flex-[0_0_100%] md:flex-[0_0_calc(33.333%-16px)] min-w-0"
                >
                  <Card
                    onClick={() => handleArticleClick(article)}
                    className="bg-card border-border/50 hover:border-primary/30 transition-colors duration-300 group overflow-hidden cursor-pointer h-full flex flex-col"
                  >
                    <CardHeader className="p-0">
                      <div className="relative overflow-hidden h-48">
                        <img
                          src={article.image}
                          alt={article.title}
                          className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-700 ease-out"
                          loading="lazy"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-card via-card/30 to-transparent opacity-80" />
                        <span className="absolute top-3 left-3 text-[10px] tracking-[0.18em] uppercase font-sans text-primary bg-background/80 px-2.5 py-1 rounded">
                          {article.category}
                        </span>
                      </div>
                    </CardHeader>

                    <CardContent className="p-5 flex-1">
                      <h3 className="text-base font-display font-semibold text-foreground mb-2 group-hover:text-primary transition-colors leading-snug">
                        {article.title}
                      </h3>
                      <p className="text-xs text-muted-foreground leading-relaxed">
                        {article.excerpt}
                      </p>
                    </CardContent>

                    <CardFooter className="px-5 pb-5 pt-0">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleArticleClick(article);
                        }}
                        className="text-[10px] text-primary hover:text-primary/80 tracking-[0.22em] uppercase font-sans flex items-center gap-1.5 group/btn"
                      >
                        Leer artículo
                        <ArrowRight className="h-3 w-3 group-hover/btn:translate-x-1 transition-transform" />
                      </button>
                    </CardFooter>
                  </Card>
                </div>
              ))}
            </div>
          </div>

          {/* Dots */}
          {scrollSnaps.length > 1 && (
            <div className="flex items-center justify-center gap-2 mt-8">
              {scrollSnaps.map((_, i) => (
                <button
                  key={i}
                  onClick={() => scrollTo(i)}
                  aria-label={`Ir al slide ${i + 1}`}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    i === selectedIndex
                      ? "w-6 bg-primary"
                      : "w-1.5 bg-muted-foreground/30 hover:bg-muted-foreground/60"
                  }`}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default Insights;
