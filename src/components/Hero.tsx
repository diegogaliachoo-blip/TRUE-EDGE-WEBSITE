import { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { useNavigate } from "react-router-dom";
import CandlestickBackground from "./CandlestickBackground";
import logo from "@/assets/te-logo-white.png";

const Hero = () => {
  const { t, language } = useLanguage();
  const navigate = useNavigate();
  const [titleNumber, setTitleNumber] = useState(0);

  const titles = useMemo(
    () =>
      language === "es"
        ? ["Opciones", "Futuros", "Análisis Institucional"]
        : ["Options", "Futures", "Institutional Analysis"],
    [language]
  );

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      setTitleNumber((prev) => (prev === titles.length - 1 ? 0 : prev + 1));
    }, 2000);
    return () => clearTimeout(timeoutId);
  }, [titleNumber, titles]);

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      <CandlestickBackground />

      {/* Dark overlay */}
      <div
        className="absolute inset-0 z-[1]"
        style={{
          background:
            "linear-gradient(180deg, hsla(0, 0%, 2%, 0.7) 0%, hsla(0, 0%, 4%, 0.8) 50%, hsla(0, 0%, 4%, 0.95) 100%)",
        }}
      />

      <div className="relative z-10 container mx-auto px-6 text-center">
        <div className="max-w-4xl mx-auto animate-hero-scale-in">
          {/* Logo */}
          <img
            src={logo}
            alt="True Edge Academy"
            className="h-20 md:h-28 w-auto mx-auto mb-6 brightness-0 invert opacity-90"
          />

          {/* Gold divider */}
          <div className="gold-rule mb-6" />

          {/* Wordmark */}
          <h1 className="text-2xl md:text-5xl lg:text-6xl font-display font-semibold text-foreground leading-none mb-4 tracking-[0.18em] uppercase">
            True Edge Academy
          </h1>

          {/* Tagline */}
          <p className="text-sm md:text-base text-muted-foreground font-sans font-light max-w-2xl mx-auto leading-relaxed mb-6">
            {language === "es"
              ? "Especialízate en opciones, futuros y derivados con disciplina institucional. Aprende a generar rentabilidad en cualquier condición de mercado — con estructura, no especulación."
              : "Specialize in options, futures, and derivatives with institutional discipline. Learn to profit in any market condition — with structure, not speculation."}
          </p>

          {/* Gold rule */}
          <div className="gold-rule mb-4" />

          {/* Rotating subtitle */}
          <div className="h-8 md:h-10 relative flex items-center justify-center overflow-hidden mb-8">
            <AnimatePresence mode="wait">
              <motion.span
                key={titleNumber}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.4, ease: "easeInOut" }}
                className="absolute text-xs md:text-sm tracking-[0.3em] uppercase font-sans text-primary/70"
              >
                {titles[titleNumber]}
              </motion.span>
            </AnimatePresence>
          </div>

          {/* Established */}
          <p className="text-xs tracking-[0.2em] uppercase text-muted-foreground/50 font-sans mb-10">
            Established MMXXIV
          </p>

          {/* Stats */}
          <div className="flex items-center justify-center gap-6 md:gap-10 mb-12">
            <div className="text-center">
              <span className="block text-lg md:text-2xl font-display font-semibold text-foreground">12+</span>
              <span className="text-[10px] md:text-xs text-muted-foreground tracking-[0.1em] uppercase">
                {language === "es" ? "Años de Investigación" : "Years of Research"}
              </span>
            </div>
            <div className="w-px h-8 bg-primary/20" />
            <div className="text-center">
              <span className="block text-lg md:text-2xl font-display font-semibold text-foreground">
                {language === "es" ? "Opciones" : "Options"}
              </span>
              <span className="text-[10px] md:text-xs text-muted-foreground tracking-[0.1em] uppercase">
                {language === "es" ? "& Futuros" : "& Futures Focus"}
              </span>
            </div>
            <div className="w-px h-8 bg-primary/20" />
            <div className="text-center">
              <span className="block text-lg md:text-2xl font-display font-semibold text-foreground">5,000+</span>
              <span className="text-[10px] md:text-xs text-muted-foreground tracking-[0.1em] uppercase">
                {language === "es" ? "Miembros Activos" : "Active Members"}
              </span>
            </div>
          </div>

          {/* CTA */}
          <Button
            variant="cool"
            size="lg"
            onClick={() => navigate("/services")}
            className="px-10 py-5 text-sm tracking-[0.15em] uppercase font-sans font-medium"
          >
            {t("hero.cta")} <ArrowRight className="ml-2" />
          </Button>
        </div>
      </div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent z-10" />
    </section>
  );
};

export default Hero;
