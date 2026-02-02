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

    // Show popup after 2 seconds
    const timer = setTimeout(() => {
      setIsVisible(true);
    }, 2000);

    return () => clearTimeout(timer);
  }, [language]);

  // Hide popup when user scrolls down, show when scrolls back up
  useEffect(() => {
    if (language !== 'es') return;

    const handleScroll = () => {
      if (window.scrollY > 100) {
        setIsVisible(false);
      } else {
        setIsVisible(true);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [language]);

  const handleClose = () => {
    setIsVisible(false);
  };

  const handleCTA = () => {
    setIsVisible(false);
    
    const element = document.querySelector("#our-work");
    if (element) {
      element.scrollIntoView({
        behavior: "smooth",
        block: "start"
      });
    }
  };

  if (!isVisible || language !== 'es') return null;

  return (
    <div className="fixed bottom-4 left-4 z-50 w-72 animate-slide-in-left">
      <div className="relative bg-card/95 backdrop-blur-sm rounded-xl border border-primary/30 p-4 shadow-lg shadow-primary/10">
        {/* Close Button */}
        <button
          onClick={handleClose}
          className="absolute top-2 right-2 text-muted-foreground hover:text-foreground transition-colors"
          aria-label="Cerrar"
        >
          <X className="h-4 w-4" />
        </button>

        {/* Content */}
        <div className="flex items-start gap-3">
          <div className="bg-primary/20 rounded-full p-2 shrink-0">
            <Play className="h-4 w-4 text-primary" />
          </div>
          
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-foreground mb-2">
              ¿Quieres ver cómo operamos?
            </p>
            
            <Button 
              onClick={handleCTA}
              size="sm" 
              className="w-full bg-primary hover:bg-primary/90 text-primary-foreground text-xs font-semibold"
            >
              ¡Míralo Ya!
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SpanishPromoPopup;
