import { useCallback, useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { ChevronLeft, ChevronRight, Play, Target, TrendingUp, Shield, Zap, BarChart3, Layers } from "lucide-react";
import { Button } from "./ui/button";
import { useLanguage } from "@/contexts/LanguageContext";
import { Link } from "react-router-dom";

import inbxOptions from "@/assets/inbx-options.png";
import inbxStock from "@/assets/inbx-stock.png";
import work4 from "@/assets/work-3.png";
import work5 from "@/assets/work-4.png";
import discordSpx from "@/assets/discord-spx-iron-condor.png";
import discordSpy from "@/assets/discord-spy-call.png";
import discordIntc from "@/assets/discord-intc-call.png";
import discordPcg from "@/assets/discord-pcg-call.png";

const DISCORD_LINK = "https://discord.gg/6zSTzr5K";

const strategies = [
  { icon: Target, labelEs: "SPY 0DTE Options (Cero Días a Expiración)", labelEn: "SPY 0DTE Options (Zero Days to Expiration)" },
  { icon: TrendingUp, labelEs: "Señales en Movimientos Estructurales del Mercado", labelEn: "Structural Market Movement Signals" },
  { icon: Shield, labelEs: "Estrategias con Track Record Previo", labelEn: "Strategies with Proven Track Record" },
  { icon: Zap, labelEs: "Setups Especializados en Biofarma", labelEn: "Specialized Biopharma Setups" },
  { icon: BarChart3, labelEs: "Operativas de Alto Riesgo y Alto Retorno", labelEn: "High Risk / High Return Strategies" },
  { icon: Layers, labelEs: "Estrategias Multi-Leg: Iron Condor, Butterfly, Straddle", labelEn: "Multi-Leg Strategies: Iron Condor, Butterfly, Straddle" },
];

const carouselImages = [
  { id: 1, alt: "SPX Iron Condor Setup", src: discordSpx },
  { id: 2, alt: "SPY 0DTE Call Analysis", src: discordSpy },
  { id: 3, alt: "INTC Call +360%", src: discordIntc },
  { id: 4, alt: "PCG Call +464%", src: discordPcg },
  { id: 5, alt: "INBX Options Flow", src: inbxOptions },
  { id: 6, alt: "INBX Stock Performance", src: inbxStock },
  { id: 7, alt: "CRML Options Chart", src: work4 },
  { id: 8, alt: "CRML Stock Performance", src: work5 },
];

const OurWork = () => {
  const { t, language } = useLanguage();
  const [isPaused, setIsPaused] = useState(false);
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true });

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);

  useEffect(() => {
    if (!emblaApi || isPaused) return;
    const autoplay = setInterval(() => emblaApi.scrollNext(), 4000);
    return () => clearInterval(autoplay);
  }, [emblaApi, isPaused]);

  const isEs = language === "es";

  return (
    <section id="our-work" className="py-10 md:py-16 bg-background">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-8 md:mb-12">
          <h2 className="text-2xl md:text-4xl font-bold text-foreground mb-2 md:mb-3">
            {t("ourwork.title")}
          </h2>
          <p className="text-muted-foreground text-sm md:text-base max-w-3xl mx-auto">
            {t("ourwork.subtitle")}
          </p>
        </div>

        {/* Two-column layout */}
        <div className="flex flex-col lg:grid lg:grid-cols-2 gap-8 max-w-7xl mx-auto items-start">
          {/* Left: Screenshot Carousel */}
          <div
            className="relative w-full"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
          >
            <div className="overflow-hidden rounded-xl" ref={emblaRef}>
              <div className="flex">
                {carouselImages.map((image) => (
                  <div key={image.id} className="flex-[0_0_100%] min-w-0">
                    <div className="relative group overflow-hidden rounded-xl shadow-2xl border border-primary/10">
                      <img
                        src={image.src}
                        alt={image.alt}
                        className="w-full h-[280px] md:h-[420px] object-contain bg-card/30 transition-all duration-500 group-hover:scale-105 group-hover:brightness-110 rounded-xl"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <Button
              variant="outline"
              size="icon"
              onClick={scrollPrev}
              className="absolute left-2 top-1/2 -translate-y-1/2 bg-background/80 backdrop-blur-sm hover:bg-background/90 border-primary/20 h-8 w-8"
            >
              <ChevronLeft className="h-4 w-4" />
            </Button>
            <Button
              variant="outline"
              size="icon"
              onClick={scrollNext}
              className="absolute right-2 top-1/2 -translate-y-1/2 bg-background/80 backdrop-blur-sm hover:bg-background/90 border-primary/20 h-8 w-8"
            >
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>

          {/* Right: Community Card */}
          <div className="bg-card/50 backdrop-blur-sm rounded-xl p-6 md:p-8 border border-primary/10 shadow-xl">
            <h3 className="text-xl md:text-2xl font-bold text-foreground mb-4">
              {isEs ? "Únete a Nuestra Comunidad" : "Join Our Community"}
            </h3>

            <p className="text-muted-foreground text-sm leading-relaxed mb-5">
              {isEs
                ? "En True Edge operamos en tiempo real junto a nuestra comunidad, compartiendo estrategias profesionales y setups con enfoque institucional."
                : "At True Edge we trade in real time alongside our community, sharing professional strategies and setups with an institutional approach."}
            </p>

            {/* Strategy list */}
            <ul className="space-y-3 mb-5">
              {strategies.map((s, i) => {
                const Icon = s.icon;
                return (
                  <li key={i} className="flex items-start gap-3 text-sm text-muted-foreground">
                    <Icon className="h-4 w-4 mt-0.5 text-primary shrink-0" />
                    <span>{isEs ? s.labelEs : s.labelEn}</span>
                  </li>
                );
              })}
            </ul>

            <p className="text-muted-foreground text-xs leading-relaxed mb-4">
              {isEs
                ? "Todas estas estrategias pueden verse y seguirse dentro de nuestro canal de Discord, donde compartimos análisis en tiempo real y educación práctica."
                : "All these strategies can be followed inside our Discord channel, where we share real-time analysis and practical education."}
            </p>

            <p className="text-primary font-semibold text-sm mb-5">
              {isEs ? "Acceso gratuito por tiempo limitado." : "Free access for a limited time."}
            </p>

            <a href={DISCORD_LINK} target="_blank" rel="noopener noreferrer">
              <Button className="w-full bg-[#1e9bf0] hover:bg-[#1a8ad8] text-white rounded-lg px-6 py-3 text-sm md:text-base font-semibold">
                {isEs ? "Únete al Discord" : "Join Discord"}
              </Button>
            </a>
          </div>
        </div>

        {/* Video Button - Only show in Spanish */}
        {isEs && (
          <div className="flex justify-center mt-6 md:mt-8">
            <Link to="/video-analisis">
              <Button className="bg-[#1e9bf0] hover:bg-[#1a8ad8] text-white rounded-lg px-6 py-3 text-sm md:text-base font-semibold flex items-center gap-2">
                <Play className="h-4 w-4 md:h-5 md:w-5" />
                {t("ourwork.videoButton")}
              </Button>
            </Link>
          </div>
        )}
      </div>
    </section>
  );
};

export default OurWork;
