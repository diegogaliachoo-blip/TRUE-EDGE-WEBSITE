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
  
  return <section id="home" className="relative min-h-screen flex items-center md:items-end justify-center overflow-hidden pb-12 md:pb-24 pt-20 md:pt-0">
      <CandlestickBackground />
      
      <div className="relative z-10 container mx-auto px-6 text-center">
        <div className="max-w-4xl mx-auto animate-fade-in-up">
          <h1 className="text-3xl md:text-6xl font-serif font-bold text-foreground leading-tight mb-6 md:mb-10">
            {t('hero.title')}
          </h1>
          
          <h2 className="text-lg md:text-3xl font-semibold text-foreground">
            {t('hero.subtitle')}
          </h2>
          
          <p className="text-sm md:text-lg text-muted-foreground max-w-2xl leading-relaxed mx-auto my-4">
            {t('hero.description')}
          </p>

          <div className="flex flex-col gap-3 justify-center items-center pt-4">
            <Button onClick={goToServices} size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground px-6 py-4 text-base group shadow-glow animate-glow">
              {t('hero.cta')}
              <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
            </Button>
            {language === 'es' && (
              <Button onClick={() => {
                const element = document.querySelector("#our-work");
                if (element) {
                  element.scrollIntoView({ behavior: "smooth", block: "start" });
                }
              }} size="lg" className="bg-[#1e9bf0] hover:bg-[#3aa8f3] text-white px-6 py-4 text-base group shadow-lg hover:shadow-xl transition-all duration-300 rounded-lg">
                Mira Cómo Operamos
                <Play className="ml-2 group-hover:translate-x-1 transition-transform" />
              </Button>
            )}
          </div>
        </div>
      </div>

      {/* Gradient Overlay */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent z-10" />
    </section>;
};

export default Hero;
