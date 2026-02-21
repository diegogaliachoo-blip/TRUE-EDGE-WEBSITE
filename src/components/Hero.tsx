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
  
  return <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden">
      <CandlestickBackground />
      
      {/* Dark overlay for readability */}
      <div className="absolute inset-0 bg-black/45 z-[1]" />
      
      <div className="relative z-10 container mx-auto px-6 text-center">
        <div className="max-w-5xl mx-auto animate-hero-scale-in">
          <h1 className="text-4xl md:text-7xl lg:text-8xl font-serif font-bold text-white leading-none mb-6 md:mb-8 tracking-[0.12em] uppercase">
            TRUE EDGE ACADEMY
          </h1>
          
          {/* Decorative line */}
          <div className="w-24 h-[1px] bg-white/40 mx-auto mb-6 md:mb-8" />
          
          <p className="text-xs md:text-sm lg:text-base text-white/60 tracking-[0.25em] uppercase font-sans font-light max-w-3xl mx-auto leading-relaxed">
            Derivatives&nbsp;&nbsp;|&nbsp;&nbsp;Options&nbsp;&nbsp;|&nbsp;&nbsp;Futures&nbsp;&nbsp;|&nbsp;&nbsp;Institutional Analysis
          </p>
          <p className="text-xs md:text-sm lg:text-base text-white/40 tracking-[0.25em] uppercase font-sans font-light max-w-3xl mx-auto leading-relaxed mt-2">
            Derivados&nbsp;&nbsp;|&nbsp;&nbsp;Opciones&nbsp;&nbsp;|&nbsp;&nbsp;Futuros&nbsp;&nbsp;|&nbsp;&nbsp;Análisis Institucional
          </p>

          <div className="flex flex-col gap-3 justify-center items-center pt-12 md:pt-16">
            <Button onClick={goToServices} size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-4 text-base group shadow-glow animate-glow tracking-wider uppercase">
              {t('hero.cta')}
              <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
            </Button>
            {language === 'es' && (
              <Button onClick={() => {
                const element = document.querySelector("#our-work");
                if (element) {
                  element.scrollIntoView({ behavior: "smooth", block: "start" });
                }
              }} size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-4 text-base group shadow-lg hover:shadow-xl transition-all duration-300 rounded-lg tracking-wider uppercase">
                Mira Cómo Operamos
                <Play className="ml-2 group-hover:translate-x-1 transition-transform" />
              </Button>
            )}
          </div>
        </div>
      </div>

      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent z-10" />
    </section>;
};

export default Hero;
