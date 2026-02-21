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

  const descriptionEs = "True Edge Academy se centra en el análisis del volumen inusual en opciones, la lectura del posicionamiento institucional dentro de las cadenas y la construcción de estrategias adaptables a distintos regímenes de mercado, con un enfoque profesional y basado en probabilidad.";
  const descriptionEn = "Specialize in options trading with True Edge Academy. Learn to profit in bullish, bearish, and stagnant markets through advanced strategies. Understand how to read unusual options flow, detect institutional volume, and trade with data-driven confidence.";
  
  return (
    <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden">
      <CandlestickBackground />
      
      {/* Navy/blue institutional overlay */}
      <div className="absolute inset-0 z-[1]" style={{
        background: 'linear-gradient(180deg, hsla(210, 50%, 10%, 0.55) 0%, hsla(215, 45%, 14%, 0.65) 50%, hsla(210, 50%, 12%, 0.8) 100%)'
      }} />
      
      <div className="relative z-10 container mx-auto px-6 text-center">
        <div className="max-w-5xl mx-auto animate-hero-scale-in">
          {/* Title with Playfair Display */}
          <h1 className="text-4xl md:text-7xl lg:text-[5.5rem] font-display font-bold text-white leading-none mb-6 md:mb-8 tracking-[0.08em] uppercase">
            TRUE EDGE ACADEMY
          </h1>
          
          {/* Decorative separator */}
          <div className="flex items-center justify-center gap-4 mb-6 md:mb-8">
            <div className="w-16 h-[1px] bg-white/20" />
            <div className="w-2 h-2 rounded-full bg-primary/60" />
            <div className="w-16 h-[1px] bg-white/20" />
          </div>
          
          {/* Bilingual subtitle line */}
          <p className="text-[10px] md:text-xs lg:text-sm text-white/50 tracking-[0.3em] uppercase font-sans font-light max-w-3xl mx-auto leading-relaxed">
            Derivatives&nbsp;&nbsp;·&nbsp;&nbsp;Options&nbsp;&nbsp;·&nbsp;&nbsp;Futures&nbsp;&nbsp;·&nbsp;&nbsp;Institutional Analysis
          </p>
          <p className="text-[10px] md:text-xs lg:text-sm text-white/35 tracking-[0.3em] uppercase font-sans font-light max-w-3xl mx-auto leading-relaxed mt-1.5 mb-8 md:mb-10">
            Derivados&nbsp;&nbsp;·&nbsp;&nbsp;Opciones&nbsp;&nbsp;·&nbsp;&nbsp;Futuros&nbsp;&nbsp;·&nbsp;&nbsp;Análisis Institucional
          </p>

          {/* Long description - language dependent */}
          <p className="text-xs md:text-sm text-white/45 font-sans font-light max-w-2xl mx-auto leading-relaxed mb-10 md:mb-14">
            {language === 'es' ? descriptionEs : descriptionEn}
          </p>

          <div className="flex flex-col sm:flex-row gap-3 justify-center items-center">
            <Button onClick={goToServices} size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-4 text-sm group shadow-glow animate-glow tracking-widest uppercase font-sans">
              {t('hero.cta')}
              <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
            </Button>
            {language === 'es' && (
              <Button onClick={() => {
                const element = document.querySelector("#our-work");
                if (element) {
                  element.scrollIntoView({ behavior: "smooth", block: "start" });
                }
              }} size="lg" className="bg-primary/20 hover:bg-primary/30 text-white border border-primary/30 px-8 py-4 text-sm group shadow-lg hover:shadow-xl transition-all duration-300 rounded-lg tracking-widest uppercase font-sans">
                Mira Cómo Operamos
                <Play className="ml-2 group-hover:translate-x-1 transition-transform" />
              </Button>
            )}
          </div>
        </div>
      </div>

      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent z-10" />
    </section>
  );
};

export default Hero;
