import { useState, useEffect } from "react";
import { X, MessageCircle, Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/contexts/LanguageContext";

const SpanishPromoPopup = () => {
  const { language } = useLanguage();
  const [isDiscordVisible, setIsDiscordVisible] = useState(false);
  const [isWorkVisible, setIsWorkVisible] = useState(false);

  useEffect(() => {
    // Show Discord popup after 2 seconds
    const discordTimer = setTimeout(() => {
      setIsDiscordVisible(true);
    }, 2000);

    // Show Work popup after 3.5 seconds
    const workTimer = setTimeout(() => {
      setIsWorkVisible(true);
    }, 3500);

    return () => {
      clearTimeout(discordTimer);
      clearTimeout(workTimer);
    };
  }, []);

  // Hide popups when user scrolls down, show when scrolls back up
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 100) {
        setIsDiscordVisible(false);
        setIsWorkVisible(false);
      } else {
        setIsDiscordVisible(true);
        setIsWorkVisible(true);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleCloseDiscord = () => {
    setIsDiscordVisible(false);
  };

  const handleCloseWork = () => {
    setIsWorkVisible(false);
  };

  const handleDiscordCTA = () => {
    setIsDiscordVisible(false);
    window.open('https://discord.gg/6zSTzr5K', '_blank');
  };

  const handleWorkCTA = () => {
    setIsWorkVisible(false);
    const element = document.querySelector("#our-work");
    if (element) {
      element.scrollIntoView({
        behavior: "smooth",
        block: "start"
      });
    }
  };

  return (
    <>
      {/* Discord Popup - Bottom Left */}
      {isDiscordVisible && (
        <div className="fixed bottom-4 left-4 z-50 w-80 animate-slide-in-left">
          <div className="relative bg-card/95 backdrop-blur-sm rounded-xl border border-primary/30 p-4 shadow-lg shadow-primary/10">
            <button
              onClick={handleCloseDiscord}
              className="absolute top-2 right-2 text-muted-foreground hover:text-foreground transition-colors"
              aria-label={language === 'es' ? 'Cerrar' : 'Close'}
            >
              <X className="h-4 w-4" />
            </button>

            <div className="flex items-start gap-3">
              <div className="bg-[#5865F2]/20 rounded-full p-2 shrink-0">
                <MessageCircle className="h-4 w-4 text-[#5865F2]" />
              </div>
              
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-[#5865F2] mb-1">
                  {language === 'es' ? '¡Canal gratuito temporalmente!' : 'Temporarily Free Channel!'}
                </p>
                <p className="text-xs text-muted-foreground mb-3">
                  {language === 'es' 
                    ? 'Únete ya y recibe un descuento vitalicio cuando el plan sea de pago' 
                    : 'Join now and get a lifetime discount when the plan becomes paid'}
                </p>
                
                <Button 
                  onClick={handleDiscordCTA}
                  size="sm" 
                  className="w-full bg-[#5865F2] hover:bg-[#4752C4] text-white text-xs font-semibold"
                >
                  {language === 'es' ? '¡Únete al Discord!' : 'Join Discord!'}
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Work Popup - Bottom Right */}
      {isWorkVisible && (
        <div className="fixed bottom-4 right-4 z-50 w-72 animate-slide-in-right">
          <div className="relative bg-card/95 backdrop-blur-sm rounded-xl border border-primary/30 p-4 shadow-lg shadow-primary/10">
            <button
              onClick={handleCloseWork}
              className="absolute top-2 right-2 text-muted-foreground hover:text-foreground transition-colors"
              aria-label={language === 'es' ? 'Cerrar' : 'Close'}
            >
              <X className="h-4 w-4" />
            </button>

            <div className="flex items-start gap-3">
              <div className="bg-primary/20 rounded-full p-2 shrink-0">
                <Play className="h-4 w-4 text-primary" />
              </div>
              
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-foreground mb-2">
                  {language === 'es' ? '¿Quieres ver cómo operamos?' : 'Want to see how we trade?'}
                </p>
                
                <Button 
                  onClick={handleWorkCTA}
                  size="sm" 
                  className="w-full bg-primary hover:bg-primary/90 text-primary-foreground text-xs font-semibold"
                >
                  {language === 'es' ? '¡Míralo Ya!' : 'Watch Now!'}
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default SpanishPromoPopup;
