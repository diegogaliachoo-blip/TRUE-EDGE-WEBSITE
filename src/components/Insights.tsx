import { useState, useCallback } from "react";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useLanguage } from "@/contexts/LanguageContext";
import useEmblaCarousel from "embla-carousel-react";
import article2Image from "@/assets/article-2-greeks.png";
import article3Image from "@/assets/article-3-strategies.png";

const Insights = () => {
  const navigate = useNavigate();
  const { t, language } = useLanguage();
  const [emblaRef, emblaApi] = useEmblaCarousel({
    loop: false,
    align: 'start',
    slidesToScroll: 1,
  });

  const scrollPrev = useCallback(() => {
    if (emblaApi) emblaApi.scrollPrev();
  }, [emblaApi]);

  const scrollNext = useCallback(() => {
    if (emblaApi) emblaApi.scrollNext();
  }, [emblaApi]);

  const insights = [
    {
      id: 1,
      category: language === 'es' ? 'Fundamentos' : 'Foundations',
      title: t('insights.article1.title'),
      excerpt: t('insights.article1.description'),
      image: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=800&h=400&fit=crop",
    },
    {
      id: 2,
      category: language === 'es' ? 'Greeks' : 'Greeks',
      title: t('insights.article2.title'),
      excerpt: t('insights.article2.description'),
      image: article2Image,
    },
    {
      id: 3,
      category: language === 'es' ? 'Estrategias' : 'Strategies',
      title: t('insights.article3.title'),
      excerpt: t('insights.article3.description'),
      image: article3Image,
    },
    {
      id: 4,
      category: language === 'es' ? 'Plataforma' : 'Platform',
      title: t('insights.article4.title'),
      excerpt: t('insights.article4.description'),
      image: "https://images.unsplash.com/photo-1590283603385-17ffb3a7f29f?w=800&h=400&fit=crop",
    },
  ];

  return (
    <section id="insights" className="py-16 md:py-24 bg-background hidden md:block">
      <div className="container mx-auto px-6">
        {/* Section header */}
        <div className="text-center mb-12">
          <span className="section-label">
            {language === 'es' ? 'Investigación & Análisis' : 'Research & Analysis'}
          </span>
          <h2 className="text-3xl md:text-4xl font-display font-semibold text-foreground mt-3 mb-2">
            {t('insights.title')}
          </h2>
          <div className="gold-rule" />
          <p className="text-sm text-muted-foreground max-w-2xl mx-auto mt-4">
            {t('insights.subtitle')}
          </p>
        </div>

        {/* Carousel */}
        <div className="relative">
          <button
            onClick={scrollPrev}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 z-20 bg-card border border-border hover:border-primary/30 rounded-full p-2.5 transition-all hidden md:flex"
            aria-label="Previous"
          >
            <ChevronLeft className="h-5 w-5 text-foreground" />
          </button>

          <button
            onClick={scrollNext}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 z-20 bg-card border border-border hover:border-primary/30 rounded-full p-2.5 transition-all hidden md:flex"
            aria-label="Next"
          >
            <ChevronRight className="h-5 w-5 text-foreground" />
          </button>

          <div className="overflow-hidden" ref={emblaRef}>
            <div className="flex gap-6">
              {insights.map((insight, index) => (
                <div
                  key={insight.id}
                  className="flex-[0_0_100%] md:flex-[0_0_calc(33.333%-16px)] min-w-0"
                >
                  <Card
                    onClick={() => navigate(`/article/${insight.id}`)}
                    className="bg-card border-border/50 hover:border-primary/30 transition-all duration-300 group overflow-hidden cursor-pointer h-full"
                  >
                    <CardHeader className="p-0">
                      <div className="relative overflow-hidden h-48">
                        <img
                          src={insight.image}
                          alt={insight.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                          loading="lazy"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-card to-transparent opacity-60" />
                        <span className="absolute top-3 left-3 text-[10px] tracking-[0.15em] uppercase font-sans text-primary bg-background/80 px-2.5 py-1 rounded">
                          {insight.category}
                        </span>
                      </div>
                    </CardHeader>

                    <CardContent className="p-5">
                      <h3 className="text-base font-display font-semibold text-foreground mb-2 group-hover:text-primary transition-colors leading-snug">
                        {insight.title}
                      </h3>
                      <p className="text-xs text-muted-foreground leading-relaxed line-clamp-3">
                        {insight.excerpt}
                      </p>
                    </CardContent>

                    <CardFooter className="px-5 pb-5 pt-0">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          navigate(`/article/${insight.id}`);
                        }}
                        className="text-xs text-primary hover:text-primary/80 tracking-[0.1em] uppercase font-sans flex items-center gap-1.5 group/btn"
                      >
                        {t('insights.readMore')}
                        <ArrowRight className="h-3 w-3 group-hover/btn:translate-x-1 transition-transform" />
                      </button>
                    </CardFooter>
                  </Card>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Insights;
