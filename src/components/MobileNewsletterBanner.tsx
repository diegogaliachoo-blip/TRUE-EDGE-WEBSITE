import { useState, useCallback } from "react";
import { X, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useLanguage } from "@/contexts/LanguageContext";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";

const STORAGE_KEY = "newsletter_popup_dismissed";
const DISMISS_DAYS = 7;

const MobileNewsletterBanner = () => {
  const { language } = useLanguage();
  const { toast } = useToast();
  const [email, setEmail] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isDismissed, setIsDismissed] = useState(() => {
    const dismissed = localStorage.getItem(STORAGE_KEY);
    if (!dismissed) return false;
    const daysSince = (Date.now() - parseInt(dismissed, 10)) / (1000 * 60 * 60 * 24);
    return daysSince < DISMISS_DAYS;
  });

  const dismiss = useCallback(() => {
    setIsDismissed(true);
    localStorage.setItem(STORAGE_KEY, Date.now().toString());
  }, []);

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
        description: language === "es" ? "Error al suscribirse." : "Failed to subscribe.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isDismissed) return null;

  return (
    <div className="block md:hidden mx-4 mb-6">
      <div className="relative bg-primary/90 backdrop-blur-sm rounded-xl p-4 shadow-lg border border-primary/30">
        <button
          onClick={dismiss}
          className="absolute top-2 right-2 text-primary-foreground/70 hover:text-primary-foreground"
          aria-label="Close"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="flex items-center gap-2 mb-2">
          <Mail className="h-4 w-4 text-primary-foreground" />
          <span className="text-xs font-semibold tracking-wide uppercase text-primary-foreground">
            {language === "es" ? "Newsletter Semanal" : "Weekly Newsletter"}
          </span>
        </div>

        <p className="text-xs text-primary-foreground/90 mb-3 leading-relaxed pr-4">
          {language === "es"
            ? "Suscríbete a nuestro newsletter semanal con análisis institucional y perspectiva de mercado."
            : "Subscribe to our weekly newsletter with institutional analysis and market outlook."}
        </p>

        <form onSubmit={handleSubmit} className="flex gap-2">
          <Input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Email"
            className="h-9 text-xs bg-white/20 border-white/30 text-primary-foreground placeholder:text-primary-foreground/60 focus:border-white"
            required
          />
          <Button
            type="submit"
            disabled={isSubmitting}
            className="h-9 px-4 text-xs bg-white/20 hover:bg-white/30 text-primary-foreground border border-white/30 shrink-0"
          >
            {isSubmitting ? "..." : language === "es" ? "Unirme" : "Join"}
          </Button>
        </form>
      </div>
    </div>
  );
};

export default MobileNewsletterBanner;
