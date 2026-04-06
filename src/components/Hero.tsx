import { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button, MetalButton } from "@/components/ui/button";
import { ArrowRight, Play } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { useNavigate } from "react-router-dom";
import CandlestickBackground from "./CandlestickBackground";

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

  const goToServices = () => {
    navigate("/services");
  };

  const descriptionEs =
    "True Edge Academy se centra en el análisis del volumen inusual en opciones, la lectura del posicionamiento institucional dentro de las cadenas y la construcción de estrategias adaptables a distintos regímenes de mercado, con un enfoque profesional y basado en probabilidad.";
  const descriptionEn =
    "Specialize in options trading with True Edge Academy. Learn to profit in bullish, bearish, and stagnant markets through advanced strategies. Understand how to read unusual options flow, detect institutional volume, and trade with data-driven confidence.";

  return (
    <section
      id="home"
      className="relative h-screen flex items-center justify-center overflow-hidden"
    >
      <CandlestickBackground />

      {/* Navy/blue institutional overlay */}
      <div
        className="absolute inset-0 z-[1]"
        style={{
          background:
            "linear-gradient(180deg, hsla(210, 50%, 10%, 0.55) 0%, hsla(215, 45%, 14%, 0.65) 50%, hsla(210, 50%, 12%, 0.8) 100%)",
        }}
      />

      <div className="relative z-10 container mx-auto px-6 text-center">
        <div className="max-w-5xl mx-auto animate-hero-scale-in">
          {/* Title with rotating word */}
          <h1 className="text-3xl md:text-6xl lg:text-[4.75rem] font-display font-semibold text-white leading-none mb-5 md:mb-7 tracking-[0.14em] uppercase">
            TRUE EDGE ACADEMY
          </h1>

          {/* Gradient separator */}
          <div className="flex items-center justify-center gap-3 mb-5 md:mb-7">
            <div className="w-14 h-px bg-gradient-to-r from-transparent via-white/30 to-transparent" />
            <div className="w-1 h-1 rounded-full bg-primary/40" />
            <div className="w-14 h-px bg-gradient-to-r from-transparent via-white/30 to-transparent" />
          </div>

          {/* Rotating subtitle */}
          <div className="text-xs md:text-base lg:text-lg text-white/75 tracking-[0.25em] uppercase font-sans font-light max-w-3xl mx-auto leading-relaxed mb-8 md:mb-10 h-8 md:h-10 relative flex items-center justify-center overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.span
                key={titleNumber}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.4, ease: "easeInOut" }}
                className="absolute"
              >
                {titles[titleNumber]}
              </motion.span>
            </AnimatePresence>
          </div>

          {/* Long description */}
          <p className="text-xs md:text-sm text-white/45 font-sans font-light max-w-3xl mx-auto leading-relaxed mb-10 md:mb-14">
            {language === "es" ? descriptionEs : descriptionEn}
          </p>

          {/* Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button variant="cool" size="lg" onClick={goToServices} className="px-10 py-4 text-sm tracking-[0.15em] uppercase font-sans font-medium">
              {t("hero.cta")} <ArrowRight className="ml-2" />
            </Button>
            {language === "es" && (
              <Button
                onClick={() => {
                  const element = document.querySelector("#our-work");
                  if (element) {
                    element.scrollIntoView({
                      behavior: "smooth",
                      block: "start",
                    });
                  }
                }}
                size="lg"
                variant="outline"
                className="border-white/25 hover:border-white/40 text-white/80 hover:text-white bg-transparent hover:bg-white/5 px-10 py-4 text-sm group transition-all duration-300 tracking-[0.15em] uppercase font-sans font-medium"
              >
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
