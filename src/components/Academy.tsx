import { useState, useCallback } from "react";
import { Mail } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { TrendingUp, Target, BookOpen, Users, ArrowRight, Play, ChevronLeft, ChevronRight } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { useNavigate } from "react-router-dom";
import useEmblaCarousel from "embla-carousel-react";

const features = [{
  icon: TrendingUp,
  titleKey: "academy.feature1.title",
  descriptionKey: "academy.feature1.description"
}, {
  icon: Target,
  titleKey: "academy.feature2.title",
  descriptionKey: "academy.feature2.description"
}, {
  icon: BookOpen,
  titleKey: "academy.feature3.title",
  descriptionKey: "academy.feature3.description"
}, {
  icon: Users,
  titleKey: "academy.feature4.title",
  descriptionKey: "academy.feature4.description"
}];

const Academy = () => {
  const { t, language } = useLanguage();
  const navigate = useNavigate();
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, align: 'center' });

  const scrollPrev = useCallback(() => { emblaApi?.scrollPrev(); }, [emblaApi]);
  const scrollNext = useCallback(() => { emblaApi?.scrollNext(); }, [emblaApi]);
  
  return <section id="academy" className="relative py-10 md:py-16 bg-gradient-to-b from-card/30 to-background">
      {/* Mini newsletter badge */}
      <a
        href="#contact"
        className="absolute top-3 left-3 md:top-4 md:left-6 z-10 flex items-center gap-1.5 bg-primary/90 hover:bg-primary text-primary-foreground px-3 py-1.5 rounded-full shadow-lg transition-all duration-300 hover:scale-105 cursor-pointer group"
      >
        <Mail className="h-3 w-3" />
        <span className="text-[10px] md:text-xs font-medium tracking-wide">
          {language === 'es' ? 'Suscríbete al Newsletter' : 'Subscribe to Newsletter'}
        </span>
      </a>
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-6 md:mb-8 animate-fade-in">
          <h2 className="text-2xl md:text-4xl font-display font-bold text-foreground mb-2 md:mb-3">
            {t('academy.section.title')}
          </h2>
          <p className="text-sm md:text-base text-muted-foreground max-w-2xl leading-relaxed mx-auto">
            {t('academy.section.subtitle')}
          </p>
        </div>

        {/* Intro card - hidden on mobile for cleaner look */}
        <div className="hidden md:block max-w-4xl mx-auto mb-8">
          <Card className="bg-gradient-card border-primary/30 shadow-glow">
            <CardContent className="p-6 md:p-8">
              <p className="text-sm text-foreground/90 leading-relaxed">
                {t('academy.intro.p1')}
              </p>
              <p className="text-sm text-foreground/90 leading-relaxed mt-3">
                {t('academy.intro.p2')}
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Mobile: Carousel */}
        <div className="md:hidden relative">
          <div className="overflow-hidden" ref={emblaRef}>
            <div className="flex">
              {features.map((feature, index) => (
                <div key={index} className="flex-[0_0_85%] min-w-0 px-2">
                  <Card className="bg-card border-border transition-all duration-300 group h-full">
                    <CardContent className="p-5">
                      <div className="flex items-start space-x-3">
                        <div className="flex-shrink-0">
                          <div className="p-2 bg-primary/10 rounded-lg">
                            <feature.icon className="h-5 w-5 text-primary" />
                          </div>
                        </div>
                        <div className="flex-1">
                          <h3 className="text-sm font-display font-semibold text-foreground mb-1.5">
                            {t(feature.titleKey)}
                          </h3>
                          <p className="text-xs text-muted-foreground leading-relaxed">
                            {t(feature.descriptionKey)}
                          </p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              ))}
            </div>
          </div>
          <div className="flex justify-center gap-4 mt-4">
            <button onClick={scrollPrev} className="bg-card/80 border border-primary/20 rounded-full p-2 transition-all">
              <ChevronLeft className="h-4 w-4 text-foreground" />
            </button>
            <button onClick={scrollNext} className="bg-card/80 border border-primary/20 rounded-full p-2 transition-all">
              <ChevronRight className="h-4 w-4 text-foreground" />
            </button>
          </div>
        </div>

        {/* Desktop: Grid */}
        <div className="hidden md:grid grid-cols-2 gap-6">
          {features.map((feature, index) => <Card key={index} className="bg-card border-border hover:border-primary/50 transition-all duration-300 hover:shadow-glow group" style={{
          animationDelay: `${index * 0.1}s`
        }}>
              <CardContent className="p-6">
                <div className="flex items-start space-x-3">
                  <div className="flex-shrink-0">
                    <div className="p-2 bg-primary/10 rounded-lg group-hover:bg-primary/20 transition-colors">
                      <feature.icon className="h-6 w-6 text-primary" />
                    </div>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-base font-display font-semibold text-foreground mb-2">
                      {t(feature.titleKey)}
                    </h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {t(feature.descriptionKey)}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>)}
        </div>

        <div className="flex flex-col gap-3 justify-center items-center pt-6 md:pt-8">
          <Button onClick={() => navigate('/services')} size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground px-6 py-4 text-base group shadow-glow transition-all duration-300 rounded-lg tracking-wider uppercase font-sans">
            {language === 'es' ? 'Únete Ya' : 'Join Now'}
            <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
          </Button>
          <Button onClick={() => {
            const element = document.querySelector("#our-work");
            if (element) {
              element.scrollIntoView({ behavior: "smooth", block: "start" });
            }
          }} size="lg" className="bg-primary/20 hover:bg-primary/30 text-white border border-primary/30 px-6 py-4 text-base group shadow-lg hover:shadow-xl transition-all duration-300 rounded-lg tracking-wider uppercase font-sans">
            {language === 'es' ? 'Mira Cómo Operamos' : 'See How We Trade'}
            <Play className="ml-2 group-hover:translate-x-1 transition-transform" />
          </Button>
        </div>
      </div>
    </section>;
};
export default Academy;
