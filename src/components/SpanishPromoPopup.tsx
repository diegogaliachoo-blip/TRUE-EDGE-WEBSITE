import { useState, useEffect } from "react";
import { X, Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/contexts/LanguageContext";

const SpanishPromoPopup = () => {
  const { language } = useLanguage();
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Only show in Spanish
    if (language !== 'es') {
      setIsVisible(false);
      return;
    }

    // Check if already dismissed in this session
    const dismissed = sessionStorage.getItem('promo-popup-dismissed');
    if (dismissed) {
      return;
    }

    // Show popup after 2 seconds
    const timer = setTimeout(() => {
      setIsVisible(true);
    }, 2000);

    return () => clearTimeout(timer);
  }, [language]);

  const handleClose = () => {
    setIsVisible(false);
    sessionStorage.setItem('promo-popup-dismissed', 'true');
  };

  const handleCTA = () => {
    setIsVisible(false);
    sessionStorage.setItem('promo-popup-dismissed', 'true');
    
    const element = document.querySelector("#ourwork");
    if (element) {
      element.scrollIntoView({
        behavior: "smooth",
        block: "start"
      });
    }
  };

  if (!isVisible || language !== 'es') return null;

  return (
    <>
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 animate-fade-in"
        onClick={handleClose}
      />
      
      {/* Popup */}
      <div className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-50 w-[90%] max-w-md animate-scale-in">
        <div className="relative bg-gradient-to-br from-card via-card to-primary/10 rounded-2xl border border-primary/30 p-6 md:p-8 shadow-2xl shadow-primary/20">
          {/* Close Button */}
          <button
            onClick={handleClose}
            className="absolute top-3 right-3 text-muted-foreground hover:text-foreground transition-colors"
            aria-label="Cerrar"
          >
            <X className="h-5 w-5" />
          </button>

          {/* Content */}
          <div className="text-center">
            <div className="flex justify-center mb-4">
              <div className="bg-primary/20 rounded-full p-4">
                <Play className="h-8 w-8 text-primary" />
              </div>
            </div>
            
            <h3 className="text-xl md:text-2xl font-bold text-foreground mb-3">
              ¿Quieres ver cómo operamos?
            </h3>
            
            <p className="text-muted-foreground mb-6">
              Descubre ejemplos reales de nuestras operaciones y análisis de mercado compartidos con la comunidad.
            </p>
            
            <Button 
              onClick={handleCTA}
              size="lg" 
              className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold shadow-glow animate-glow"
            >
              ¡Míralo Ya!
            </Button>
          </div>
        </div>
      </div>
    </>
  );
};

export default SpanishPromoPopup;
