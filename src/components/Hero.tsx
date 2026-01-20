import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import CandlestickBackground from "./CandlestickBackground";

const Hero = () => {
  const { t } = useLanguage();
  
  const scrollToServices = () => {
    const element = document.querySelector("#services");
    if (element) {
      element.scrollIntoView({
        behavior: "smooth",
        block: "start"
      });
    }
  };
  
  return <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <CandlestickBackground />
      
      <div className="relative z-10 container mx-auto px-6 text-center">
        <div className="max-w-4xl mx-auto space-y-4 animate-fade-in-up">
          <h1 className="text-3xl md:text-5xl font-serif font-bold text-foreground leading-tight">
            {t('hero.title')}
          </h1>
          
          <h2 className="text-xl md:text-2xl font-semibold text-foreground">
            {t('hero.subtitle')}
          </h2>
          
          <p className="text-base md:text-lg text-muted-foreground max-w-2xl leading-relaxed mx-auto my-4">
            {t('hero.description')}
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-4">
            <Button onClick={scrollToServices} size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground px-6 py-4 text-base group shadow-glow animate-glow">
              {t('hero.cta')}
              <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
            </Button>
          </div>
        </div>
      </div>

      {/* Gradient Overlay */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent z-10" />
    </section>;
};

export default Hero;
