import { useCallback, useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { ChevronLeft, ChevronRight, Play, X, Target, TrendingUp, Shield, Zap, BarChart3, Layers } from "lucide-react";
import { Button, LiquidButton } from "./ui/button";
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
import inbxTicker from "@/assets/inbx-ticker.png";
import crmlTicker from "@/assets/crml-ticker.png";

const DISCORD_LINK = "https://discord.gg/gBEMzChrAa";

const strategies = [
  { icon: Target, labelEs: "SPY 0DTE Options (Cero Días a Expiración)", labelEn: "SPY 0DTE Options (Zero Days to Expiration)" },
  { icon: TrendingUp, labelEs: "Señales en Movimientos Estructurales del Mercado", labelEn: "Structural Market Movement Signals" },
  { icon: Shield, labelEs: "Estrategias con Track Record Previo", labelEn: "Strategies with Proven Track Record" },
  { icon: Zap, labelEs: "Setups Especializados en Biofarma", labelEn: "Specialized Biopharma Setups" },
  { icon: BarChart3, labelEs: "Operativas de Alto Riesgo y Alto Retorno", labelEn: "High Risk / High Return Strategies" },
  { icon: Layers, labelEs: "Estrategias Multi-Leg: Iron Condor, Butterfly, Straddle", labelEn: "Multi-Leg Strategies: Iron Condor, Butterfly, Straddle" },
];

const discordImages = [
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
  const [lightboxSrc, setLightboxSrc] = useState<string | null>(null);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [tradeIndex, setTradeIndex] = useState(0);
  const isEs = language === "es";

  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true });
  const [tradeEmblaRef, tradeEmblaApi] = useEmblaCarousel({ loop: true });

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);
  const tradeScrollPrev = useCallback(() => tradeEmblaApi?.scrollPrev(), [tradeEmblaApi]);
  const tradeScrollNext = useCallback(() => tradeEmblaApi?.scrollNext(), [tradeEmblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    const onSelect = () => setSelectedIndex(emblaApi.selectedScrollSnap());
    emblaApi.on("select", onSelect);
    onSelect();
    const autoplay = setInterval(() => emblaApi.scrollNext(), 4500);
    return () => { clearInterval(autoplay); emblaApi.off("select", onSelect); };
  }, [emblaApi]);

  useEffect(() => {
    if (!tradeEmblaApi) return;
    const onSelect = () => setTradeIndex(tradeEmblaApi.selectedScrollSnap());
    tradeEmblaApi.on("select", onSelect);
    onSelect();
    return () => { tradeEmblaApi.off("select", onSelect); };
  }, [tradeEmblaApi]);

  const trades = [
    { tickerImg: inbxTicker, tickerAlt: "INBX Inhibrx Biosciences", titleKey: 'ourwork.trade1.title', subtitleKey: 'ourwork.trade1.subtitle', flowKey: 'ourwork.trade1.flow', outcomeKey: 'ourwork.trade1.outcome', lessonKey: 'ourwork.trade1.lesson' },
    { tickerImg: crmlTicker, tickerAlt: "CRML Critical Metals", titleKey: 'ourwork.trade2.title', subtitleKey: 'ourwork.trade2.subtitle', flowKey: 'ourwork.trade2.flow', outcomeKey: 'ourwork.trade2.outcome', lessonKey: 'ourwork.trade2.lesson' },
  ];

  const cardClass = "bg-card/50 backdrop-blur-sm rounded-xl border border-primary/10 shadow-xl";

  return (
    <section id="our-work" className="py-10 md:py-12 bg-background">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-6 md:mb-8">
          <h2 className="text-2xl md:text-4xl font-bold text-foreground mb-2 md:mb-3">{t('ourwork.title')}</h2>
          <p className="text-muted-foreground text-sm md:text-base max-w-3xl mx-auto">{t('ourwork.subtitle')}</p>
        </div>

        {/* Two equal cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 max-w-7xl mx-auto">

          {/* LEFT: Nuestra Comunidad — carousel + strategies + CTA */}
          <div className={`${cardClass} p-5 md:p-6`}>
            <h3 className="text-xl md:text-2xl font-bold text-foreground mb-4">
              {isEs ? "Nuestra Comunidad" : "Our Community"}
            </h3>

            {/* Carousel */}
            <div className="relative mb-4">
              <div className="overflow-hidden rounded-lg" ref={emblaRef}>
                <div className="flex">
                  {discordImages.map((img) => (
                    <div key={img.id} className="flex-[0_0_100%] min-w-0">
                      <div
                        className="relative group overflow-hidden rounded-lg border border-primary/5 cursor-pointer flex items-center justify-center bg-card/30"
                        onClick={() => setLightboxSrc(img.src)}
                      >
                        <img src={img.src} alt={img.alt} className="w-full h-[240px] md:h-[300px] object-contain transition-all duration-500 group-hover:scale-105 group-hover:brightness-110" />
                        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                          <span className="text-xs text-foreground/70 bg-background/80 backdrop-blur-sm px-3 py-1.5 rounded-full">
                            {isEs ? "Click para ampliar" : "Click to enlarge"}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <Button variant="outline" size="icon" onClick={scrollPrev} className="absolute left-2 top-1/2 -translate-y-1/2 bg-background/80 backdrop-blur-sm hover:bg-background/90 border-primary/20 h-8 w-8">
                <ChevronLeft className="h-4 w-4" />
              </Button>
              <Button variant="outline" size="icon" onClick={scrollNext} className="absolute right-2 top-1/2 -translate-y-1/2 bg-background/80 backdrop-blur-sm hover:bg-background/90 border-primary/20 h-8 w-8">
                <ChevronRight className="h-4 w-4" />
              </Button>
            </div>

            {/* Dots */}
            <div className="flex justify-center gap-1.5 mb-4">
              {discordImages.map((_, i) => (
                <button key={i} onClick={() => emblaApi?.scrollTo(i)} className={`h-1.5 rounded-full transition-all ${i === selectedIndex ? 'w-5 bg-primary' : 'w-1.5 bg-muted-foreground/30'}`} />
              ))}
            </div>

            {/* Intro text */}
            <p className="text-muted-foreground text-sm leading-relaxed mb-4">
              {isEs
                ? "En True Edge operamos en tiempo real junto a nuestra comunidad, compartiendo estrategias profesionales y setups con enfoque institucional."
                : "At True Edge we trade in real time alongside our community, sharing professional strategies and setups with an institutional approach."}
            </p>

            {/* Strategy list */}
            <ul className="space-y-2.5 mb-4">
              {strategies.map((s, i) => {
                const Icon = s.icon;
                return (
                  <li key={i} className="flex items-start gap-2.5 text-sm text-muted-foreground">
                    <Icon className="h-4 w-4 mt-0.5 text-primary shrink-0" />
                    <span>{isEs ? s.labelEs : s.labelEn}</span>
                  </li>
                );
              })}
            </ul>

            <p className="text-muted-foreground text-xs leading-relaxed mb-3">
              {isEs
                ? "Todas estas estrategias pueden verse y seguirse dentro de nuestro canal de Discord, donde compartimos análisis en tiempo real y educación práctica."
                : "All these strategies can be followed inside our Discord channel, where we share real-time analysis and practical education."}
            </p>

            <p className="text-primary font-semibold text-sm mb-4">
              {isEs ? "Acceso gratuito por tiempo limitado." : "Free access for a limited time."}
            </p>

            <a href={DISCORD_LINK} target="_blank" rel="noopener noreferrer">
              <Button className="w-full bg-[#1e9bf0] hover:bg-[#1a8ad8] text-white rounded-lg px-6 py-3 text-sm font-semibold">
                {isEs ? "Únete al Discord" : "Join Discord"}
              </Button>
            </a>
          </div>

          {/* RIGHT: Trades Destacados */}
          <div className={`${cardClass} p-5 md:p-6`}>
            <h3 className="text-xl md:text-2xl font-bold text-foreground mb-6">{t('ourwork.tradeBreakdown')}</h3>

            {/* Desktop: stacked */}
            <div className="hidden md:block space-y-6">
              {trades.map((trade, index) => (
                <div key={index} className={`space-y-3 ${index > 0 ? 'pt-5 border-t border-primary/10' : ''}`}>
                  <div className="bg-background/50 rounded-lg p-3 w-full">
                    <img src={trade.tickerImg} alt={trade.tickerAlt} className="w-full h-auto object-cover rounded" />
                  </div>
                  <h4 className="text-base font-semibold text-foreground flex items-start gap-2">
                    <span className="text-yellow-500 shrink-0">💥</span>
                    <span className="font-mono text-sm">{t(trade.titleKey)}</span>
                  </h4>
                  <p className="text-primary font-semibold text-sm">{t(trade.subtitleKey)}</p>
                  <div className="text-muted-foreground space-y-1.5 leading-relaxed text-xs">
                    <p>{t(trade.flowKey)}</p>
                    <p>{t(trade.outcomeKey)}</p>
                    <p className="italic text-foreground">{t(trade.lessonKey)}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Mobile: carousel */}
            <div className="md:hidden relative">
              <div className="overflow-hidden rounded-lg" ref={tradeEmblaRef}>
                <div className="flex">
                  {trades.map((trade, index) => (
                    <div key={index} className="flex-[0_0_100%] min-w-0 px-1">
                      <div className="space-y-3">
                        <div className="bg-background/50 rounded-lg p-3 w-full">
                          <img src={trade.tickerImg} alt={trade.tickerAlt} className="w-full h-auto object-cover rounded" />
                        </div>
                        <h4 className="text-base font-semibold text-foreground flex items-start gap-2">
                          <span className="text-yellow-500 shrink-0">💥</span>
                          <span className="font-mono text-sm">{t(trade.titleKey)}</span>
                        </h4>
                        <p className="text-primary font-semibold text-sm">{t(trade.subtitleKey)}</p>
                        <div className="text-muted-foreground space-y-1.5 leading-relaxed text-xs">
                          <p>{t(trade.flowKey)}</p>
                          <p>{t(trade.outcomeKey)}</p>
                          <p className="italic text-foreground">{t(trade.lessonKey)}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <Button variant="outline" size="icon" onClick={tradeScrollPrev} className="absolute left-1 top-1/2 -translate-y-1/2 bg-background/80 backdrop-blur-sm hover:bg-background/90 border-primary/20 h-8 w-8">
                <ChevronLeft className="h-4 w-4" />
              </Button>
              <Button variant="outline" size="icon" onClick={tradeScrollNext} className="absolute right-1 top-1/2 -translate-y-1/2 bg-background/80 backdrop-blur-sm hover:bg-background/90 border-primary/20 h-8 w-8">
                <ChevronRight className="h-4 w-4" />
              </Button>
              <div className="flex justify-center gap-1.5 mt-3">
                {trades.map((_, i) => (
                  <button key={i} onClick={() => tradeEmblaApi?.scrollTo(i)} className={`h-1.5 rounded-full transition-all ${i === tradeIndex ? 'w-5 bg-primary' : 'w-1.5 bg-muted-foreground/30'}`} />
                ))}
              </div>
            </div>

            {/* Video Button inside trades card */}
            {isEs && (
              <div className="flex justify-center mt-6 pt-5 border-t border-primary/10">
                <Link to="/video-analisis">
                  <Button className="bg-[#1e9bf0] hover:bg-[#1a8ad8] text-white rounded-lg px-6 py-3 text-sm font-semibold flex items-center gap-2">
                    <Play className="h-4 w-4" />
                    {t('ourwork.videoButton')}
                  </Button>
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Lightbox */}
      {lightboxSrc && (
        <div className="fixed inset-0 z-50 bg-background/90 backdrop-blur-sm flex items-center justify-center p-4" onClick={() => setLightboxSrc(null)}>
          <button className="absolute top-4 right-4 text-foreground/70 hover:text-foreground transition-colors" onClick={() => setLightboxSrc(null)}>
            <X className="h-8 w-8" />
          </button>
          <img src={lightboxSrc} alt="Enlarged screenshot" className="max-w-full max-h-[90vh] object-contain rounded-xl shadow-2xl" onClick={(e) => e.stopPropagation()} />
        </div>
      )}
    </section>
  );
};

export default OurWork;
