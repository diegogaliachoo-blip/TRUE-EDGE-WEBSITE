import { useState, useEffect, useCallback } from "react";
import { X, BarChart3, Activity, Building2, Star, TrendingUp, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useLanguage } from "@/contexts/LanguageContext";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";

const STORAGE_KEY = "newsletter_popup_dismissed";
const DISMISS_DAYS = 7;

const NewsletterPopup = () => {
  const { language } = useLanguage();
  const { toast } = useToast();
  const [isVisible, setIsVisible] = useState(false);
  const [email, setEmail] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isClosing, setIsClosing] = useState(false);

  const wasDismissedRecently = useCallback(() => {
    const dismissed = localStorage.getItem(STORAGE_KEY);
    if (!dismissed) return false;
    const dismissedAt = parseInt(dismissed, 10);
    const daysSince = (Date.now() - dismissedAt) / (1000 * 60 * 60 * 24);
    return daysSince < DISMISS_DAYS;
  }, []);

  const dismiss = useCallback(() => {
    setIsClosing(true);
    setTimeout(() => {
      setIsVisible(false);
      setIsClosing(false);
      localStorage.setItem(STORAGE_KEY, Date.now().toString());
    }, 300);
  }, []);

  // Show after 6 seconds
  useEffect(() => {
    if (wasDismissedRecently()) return;
    const timer = setTimeout(() => setIsVisible(true), 6000);
    return () => clearTimeout(timer);
  }, [wasDismissedRecently]);

  // Exit intent
  useEffect(() => {
    if (wasDismissedRecently()) return;
    const handleMouseLeave = (e: MouseEvent) => {
      if (e.clientY <= 0) setIsVisible(true);
    };
    document.addEventListener("mouseleave", handleMouseLeave);
    return () => document.removeEventListener("mouseleave", handleMouseLeave);
  }, [wasDismissedRecently]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;

    setIsSubmitting(true);
    try {
      const { error } = await supabase.functions.invoke("send-newsletter-subscription", {
        body: { email: email.trim() },
      });
      if (error) throw error;
      toast({
        title: language === "es" ? "¡Suscrito!" : "Subscribed!",
        description: language === "es" ? "Te has suscrito al Weekly Brief." : "You've been added to the Weekly Brief.",
      });
      dismiss();
    } catch {
      toast({
        title: "Error",
        description: language === "es" ? "Error al suscribirse. Inténtalo de nuevo." : "Failed to subscribe. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  // Hide on mobile — mobile uses MobileNewsletterBanner instead
  const isMobile = typeof window !== "undefined" && window.innerWidth < 768;
  if (!isVisible || isMobile) return null;

  const benefits = language === "es"
    ? [
        { icon: BarChart3, text: "Recap Semanal de Mercados Globales" },
        { icon: Activity, text: "Volumen Inusual en Opciones y Acciones" },
        { icon: Building2, text: "Posicionamiento Institucional" },
        { icon: Star, text: "Stock Picks de Alta Convicción" },
        { icon: TrendingUp, text: "Perspectiva Macro y de Tipos" },
      ]
    : [
        { icon: BarChart3, text: "Global Markets Weekly Recap" },
        { icon: Activity, text: "Unusual Options & Stock Volume" },
        { icon: Building2, text: "Institutional Positioning" },
        { icon: Star, text: "High-Conviction Stock Picks" },
        { icon: TrendingUp, text: "Macro & Rates Outlook" },
      ];

  return (
    <div
      className={`fixed inset-0 z-[200] flex items-center justify-center p-4 transition-all duration-300 ${
        isClosing ? "opacity-0" : "opacity-100"
      }`}
    >
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={dismiss} />

      {/* Modal */}
      <div
        className={`relative w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-card border border-border/50 rounded-2xl shadow-2xl transition-all duration-300 ${
          isClosing ? "scale-95 opacity-0" : "scale-100 opacity-100"
        }`}
      >
        {/* Close button */}
        <button
          onClick={dismiss}
          className="absolute top-4 right-4 z-10 text-muted-foreground hover:text-foreground transition-colors p-1"
          aria-label="Close"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="p-8 md:p-12">
          {/* Header */}
          <div className="text-center mb-8">
            <div className="inline-flex items-center gap-2 bg-primary/10 border border-primary/20 rounded-full px-4 py-1.5 mb-6">
              <Mail className="h-3.5 w-3.5 text-primary" />
              <span className="text-xs tracking-[0.15em] uppercase font-sans text-primary font-medium">
                {language === "es" ? "Newsletter Semanal" : "Weekly Newsletter"}
              </span>
            </div>

            <h2 className="text-2xl md:text-4xl font-display font-semibold text-foreground tracking-[0.06em] mb-3">
              True Edge Weekly Brief
            </h2>

            <p className="text-sm md:text-base text-muted-foreground font-sans font-light tracking-wide">
              {language === "es"
                ? "Análisis Institucional & Perspectiva de Mercado"
                : "Institutional Market Recap & Forward Outlook"}
            </p>
          </div>

          {/* Separator */}
          <div className="flex items-center justify-center gap-3 mb-8">
            <div className="w-12 h-px bg-gradient-to-r from-transparent via-border to-transparent" />
            <div className="w-1 h-1 rounded-full bg-primary/40" />
            <div className="w-12 h-px bg-gradient-to-r from-transparent via-border to-transparent" />
          </div>

          {/* Description */}
          <p className="text-sm text-muted-foreground font-sans font-light leading-relaxed text-center max-w-lg mx-auto mb-8">
            {language === "es"
              ? "Recibe cada domingo un análisis profesional del mercado global, con foco en Estados Unidos: recap de la semana anterior, previsión de la siguiente, detección de volumen inusual, stock picks seleccionados y análisis macroeconómico."
              : "Every Sunday, receive a professional global market analysis focused on the US: prior week recap, forward outlook, unusual volume detection, curated stock picks, and macroeconomic analysis."}
          </p>

          {/* Benefits */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-10 max-w-lg mx-auto">
            {benefits.map((b, i) => (
              <div key={i} className="flex items-center gap-3">
                <div className="flex-shrink-0 w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
                  <b.icon className="h-4 w-4 text-primary" />
                </div>
                <span className="text-xs md:text-sm text-foreground/80 font-sans">{b.text}</span>
              </div>
            ))}
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="max-w-md mx-auto space-y-3">
            <Input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder={language === "es" ? "Tu email profesional" : "Enter your professional email"}
              className="bg-background border-border focus:border-primary h-12 text-sm font-sans"
              required
            />
            <Button
              type="submit"
              disabled={isSubmitting}
              className="w-full h-12 bg-primary hover:bg-primary/90 text-primary-foreground text-sm tracking-[0.12em] uppercase font-sans font-medium shadow-glow"
            >
              {isSubmitting
                ? "..."
                : language === "es"
                ? "Unirme al Weekly Brief"
                : "Join the Weekly Brief"}
            </Button>
          </form>

          {/* Maybe later */}
          <button
            onClick={dismiss}
            className="block mx-auto mt-4 text-xs text-muted-foreground hover:text-foreground/60 transition-colors font-sans tracking-wide"
          >
            {language === "es" ? "Quizás más tarde" : "Maybe later"}
          </button>

          {/* Trust text */}
          <p className="text-center text-[10px] text-muted-foreground/60 mt-6 font-sans tracking-wide">
            {language === "es"
              ? "Sin spam. Solo insights de grado institucional. Cancela en cualquier momento."
              : "No spam. Only institutional-grade insights. Unsubscribe anytime."}
          </p>
        </div>
      </div>
    </div>
  );
};

export default NewsletterPopup;
