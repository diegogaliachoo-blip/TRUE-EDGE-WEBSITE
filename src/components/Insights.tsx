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
  const { t } = useLanguage();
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
      title: t('insights.article1.title'),
      excerpt: t('insights.article1.description'),
      image: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=800&h=400&fit=crop",
    },
    {
      id: 2,
      title: t('insights.article2.title'),
      excerpt: t('insights.article2.description'),
      image: article2Image,
    },
    {
      id: 3,
      title: t('insights.article3.title'),
      excerpt: t('insights.article3.description'),
      image: article3Image,
    },
    {
      id: 4,
      title: t('insights.article4.title'),
      excerpt: t('insights.article4.description'),
      image: "https://images.unsplash.com/photo-1590283603385-17ffb3a7f29f?w=800&h=400&fit=crop",
    },
  ];
  
  return (
    <section id="insights-full" className="pt-4 pb-12 bg-gradient-to-b from-background to-card/30 hidden md:block">
      <div className="container mx-auto px-6">
        <div className="text-center mb-8 mt-16 animate-fade-in">
          <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-3">
            {t('insights.title')}
          </h2>
          <p className="text-base text-muted-foreground max-w-2xl mx-auto">
            {t('insights.subtitle')}
          </p>
        </div>

        {/* Carousel Container */}
        <div className="relative">
          {/* Navigation Arrows */}
          <button
            onClick={scrollPrev}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 z-20 bg-card/80 hover:bg-card border border-primary/20 hover:border-primary/50 rounded-full p-2 md:p-3 transition-all duration-300 shadow-lg hover:shadow-primary/20 hidden md:flex"
            aria-label="Previous"
          >
            <ChevronLeft className="h-5 w-5 md:h-6 md:w-6 text-foreground" />
          </button>

          <button
            onClick={scrollNext}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 z-20 bg-card/80 hover:bg-card border border-primary/20 hover:border-primary/50 rounded-full p-2 md:p-3 transition-all duration-300 shadow-lg hover:shadow-primary/20 hidden md:flex"
            aria-label="Next"
          >
            <ChevronRight className="h-5 w-5 md:h-6 md:w-6 text-foreground" />
          </button>

          {/* Carousel */}
          <div className="overflow-hidden" ref={emblaRef}>
            <div className="flex gap-6">
              {insights.map((insight, index) => (
                <div 
                  key={insight.id} 
                  className="flex-[0_0_100%] md:flex-[0_0_calc(33.333%-16px)] min-w-0"
                >
                  <Card
                    onClick={() => navigate(`/article/${insight.id}`)}
                    className="bg-card border-border hover:border-primary/50 transition-all duration-300 hover:shadow-glow group overflow-hidden cursor-pointer h-full"
                    style={{ animationDelay: `${index * 0.1}s` }}
                  >
                    <CardHeader className="p-0">
                      <div className="relative overflow-hidden h-48">
                        <img
                          src={insight.image}
                          alt={insight.title}
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                          loading="lazy"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-card to-transparent opacity-60" />
                      </div>
                    </CardHeader>
                    
                    <CardContent className="p-6">
                      <h3 className="text-xl font-display font-semibold text-foreground mb-3 group-hover:text-primary transition-colors">
                        {insight.title}
                      </h3>
                      
                      <p className="text-muted-foreground leading-relaxed line-clamp-3">
                        {insight.excerpt}
                      </p>
                    </CardContent>
                    
                    <CardFooter className="px-6 pb-6">
                      <Button
                        variant="ghost"
                        onClick={(e) => {
                          e.stopPropagation();
                          navigate(`/article/${insight.id}`);
                        }}
                        className="text-primary hover:text-primary/80 hover:bg-primary/10 p-0 group/btn"
                      >
                        {t('insights.readMore')}
                        <ArrowRight className="ml-2 h-4 w-4 group-hover/btn:translate-x-1 transition-transform" />
                      </Button>
                    </CardFooter>
                  </Card>
                </div>
              ))}
            </div>
          </div>

          {/* Mobile Navigation */}
          <div className="flex justify-center gap-4 mt-6 md:hidden">
            <button
              onClick={scrollPrev}
              className="bg-card/80 hover:bg-card border border-primary/20 hover:border-primary/50 rounded-full p-3 transition-all duration-300"
              aria-label="Previous"
            >
              <ChevronLeft className="h-5 w-5 text-foreground" />
            </button>
            <button
              onClick={scrollNext}
              className="bg-card/80 hover:bg-card border border-primary/20 hover:border-primary/50 rounded-full p-3 transition-all duration-300"
              aria-label="Next"
            >
              <ChevronRight className="h-5 w-5 text-foreground" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Insights;
