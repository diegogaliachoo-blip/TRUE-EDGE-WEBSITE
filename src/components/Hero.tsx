import { Button } from "@/components/ui/button";
import { ArrowRight, Play } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { useNavigate } from "react-router-dom";
import CandlestickBackground from "./CandlestickBackground";

const Hero = () => {
  const { t, language } = useLanguage();
  const navigate = useNavigate();
  
  const goToServices = () => {
    navigate('/services');
  };
  
  return (
    <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden">
      <CandlestickBackground />
      
      {/* Dark overlay for readability */}
      <div className="absolute inset-0 bg-gradient-to-b from-background/70 via-background/50 to-background z-[1]" />
      
      <div className="relative z-10 container mx-auto px-6 text-center">
        <div className="max-w-4xl mx-auto animate-hero-scale-in flex flex-col items-center">
          {/* Overline */}
          <div className="flex items-center gap-3 mb-8">
            <span className="h-px w-10 bg-primary/60" />
            <span className="text-xs md:text-sm tracking-[0.35em] uppercase text-primary font-medium">
              {language === 'es' ? 'Opciones · Derivados · Institucional' : 'Options · Derivatives · Institutional'}
            </span>
            <span className="h-px w-10 bg-primary/60" />
          </div>

          {/* Title */}
          <h1 className="text-4xl md:text-7xl lg:text-8xl font-serif font-bold text-foreground leading-[1.05] tracking-[0.06em] mb-6">
            TRUE EDGE
            <br />
            <span className="text-primary">ACADEMY</span>
          </h1>
          
          {/* Subtitle */}
          <p className="text-base md:text-xl text-muted-foreground max-w-xl leading-relaxed font-light tracking-wide mb-10">
            {language === 'es'
              ? 'Análisis institucional de opciones y derivados. Posicionamiento basado en datos, volumen y probabilidad.'
              : 'Institutional options & derivatives analysis. Data-driven positioning, volume & probability.'}
          </p>

          {/* Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button
              onClick={goToServices}
              size="lg"
              className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-5 text-sm tracking-widest uppercase font-medium group shadow-glow animate-glow rounded-sm"
            >
              {t('hero.cta')}
              <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Button>
            {language === 'es' && (
              <Button
                onClick={() => {
                  const element = document.querySelector("#our-work");
                  if (element) {
                    element.scrollIntoView({ behavior: "smooth", block: "start" });
                  }
                }}
                size="lg"
                variant="outline"
                className="border-primary/30 text-foreground hover:bg-primary/10 px-8 py-5 text-sm tracking-widest uppercase font-medium group rounded-sm"
              >
                Nuestro Trabajo
                <Play className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Button>
            )}
          </div>
        </div>
      </div>

      {/* Bottom gradient */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent z-10" />
    </section>
  );
};

export default Hero;
