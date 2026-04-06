import { useCallback, useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Play, X, Target, TrendingUp, Shield, Zap, BarChart3, Layers } from "lucide-react";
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

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.2 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: "easeOut" as const } },
};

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

  return (
    <section id="our-work" className="bg-background overflow-hidden">
      {/* Header */}
      <div className="text-center pt-14 md:pt-20 pb-4 px-4">
        <h2 className="text-2xl md:text-4xl font-bold text-foreground mb-2 md:mb-3">{t('ourwork.title')}</h2>
        <p className="text-muted-foreground text-sm md:text-base max-w-3xl mx-auto">{t('ourwork.subtitle')}</p>
      </div>

      {/* Section 1: Nuestra Comunidad */}
      <div className="relative py-16 md:py-24">
        <div className="container max-w-6xl w-full px-6 md:px-10 relative z-10 mx-auto">
          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-8 w-full items-center"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
          >
            {/* Text */}
            <motion.div className="flex flex-col items-start gap-4 max-w-[546px] mx-auto md:mx-0" variants={itemVariants}>
              <h3 className="text-foreground text-2xl md:text-[40px] font-display font-semibold leading-tight md:leading-[53px]">
                {isEs ? "Nuestra Comunidad" : "Our Community"}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {isEs
                  ? "En True Edge operamos en tiempo real junto a nuestra comunidad, compartiendo estrategias profesionales y setups con enfoque institucional."
                  : "At True Edge we trade in real time alongside our community, sharing professional strategies and setups with an institutional approach."}
              </p>
              <ul className="space-y-2.5">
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
              <p className="text-muted-foreground text-xs leading-relaxed">
                {isEs
                  ? "Todas estas estrategias pueden verse y seguirse dentro de nuestro canal de Discord, donde compartimos análisis en tiempo real y educación práctica."
                  : "All these strategies can be followed inside our Discord channel, where we share real-time analysis and practical education."}
              </p>
              <p className="text-primary font-semibold text-sm">
                {isEs ? "Acceso gratuito por tiempo limitado." : "Free access for a limited time."}
              </p>
              <a href={DISCORD_LINK} target="_blank" rel="noopener noreferrer">
                <Button variant="cool" size="lg" className="px-8 py-4 tracking-wider uppercase font-sans">
                  {isEs ? "Únete al Discord" : "Join Discord"}
                </Button>
              </a>
            </motion.div>

            {/* Mockup: Discord carousel */}
            <motion.div className="relative mx-auto w-full max-w-[300px] md:max-w-[471px]" variants={itemVariants}>
              <motion.div
                className="absolute w-[300px] h-[317px] md:w-[472px] md:h-[500px] rounded-[32px] z-0"
                style={{
                  background: "hsl(var(--card))",
                  top: "10%",
                  left: "-20%",
                  filter: "blur(2px)",
                }}
                initial={{ y: 0 }}
                whileInView={{ y: -30 }}
                transition={{ duration: 1.2, ease: "easeOut" }}
                viewport={{ once: true, amount: 0.5 }}
              />

              <motion.div
                className="relative w-full h-[405px] md:h-[637px] rounded-[32px] backdrop-blur-[15px] border border-border/30 z-10 overflow-hidden"
                style={{ background: "hsl(var(--card) / 0.6)" }}
                initial={{ y: 0 }}
                whileInView={{ y: 30 }}
                transition={{ duration: 1.2, ease: "easeOut", delay: 0.1 }}
                viewport={{ once: true, amount: 0.5 }}
              >
                <div className="h-full flex flex-col">
                  {/* Carousel inside mockup */}
                  <div className="relative flex-1">
                    <div className="overflow-hidden h-full rounded-t-[32px]" ref={emblaRef}>
                      <div className="flex h-full">
                        {discordImages.map((img) => (
                          <div key={img.id} className="flex-[0_0_100%] min-w-0 flex items-center justify-center p-4">
                            <img
                              src={img.src}
                              alt={img.alt}
                              className="max-w-full max-h-full object-contain cursor-pointer hover:scale-105 transition-transform duration-300"
                              onClick={() => setLightboxSrc(img.src)}
                              loading="lazy"
                            />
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
                  <div className="flex justify-center gap-1.5 py-3">
                    {discordImages.map((_, i) => (
                      <button key={i} onClick={() => emblaApi?.scrollTo(i)} className={`h-1.5 rounded-full transition-all ${i === selectedIndex ? 'w-5 bg-primary' : 'w-1.5 bg-muted-foreground/30'}`} />
                    ))}
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
        <div className="absolute w-full h-px bottom-0 left-0" style={{ background: "radial-gradient(50% 50% at 50% 50%, hsl(var(--primary) / 0.24) 0%, transparent 100%)" }} />
      </div>

      {/* Section 2: Trades Destacados (reversed) */}
      <div className="relative py-16 md:py-24">
        <div className="container max-w-6xl w-full px-6 md:px-10 relative z-10 mx-auto">
          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 md:grid-flow-col-dense gap-12 md:gap-8 w-full items-center"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
          >
            {/* Text (right on desktop) */}
            <motion.div className="flex flex-col items-start gap-4 max-w-[546px] mx-auto md:mx-0 md:col-start-2" variants={itemVariants}>
              <h3 className="text-foreground text-2xl md:text-[40px] font-display font-semibold leading-tight md:leading-[53px]">
                {t('ourwork.tradeBreakdown')}
              </h3>
              {trades.map((trade, index) => (
                <div key={index} className={`space-y-2 ${index > 0 ? 'pt-4 border-t border-primary/10' : ''}`}>
                  <h4 className="text-base font-semibold text-foreground flex items-start gap-2">
                    <span className="shrink-0">💥</span>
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
              {isEs && (
                <Link to="/video-analisis">
                  <Button variant="cool" size="lg" className="px-6 py-3 tracking-wider uppercase font-sans mt-2">
                    <Play className="h-4 w-4" />
                    {t('ourwork.videoButton')}
                  </Button>
                </Link>
              )}
            </motion.div>

            {/* Mockup: Trade ticker carousel (left on desktop) */}
            <motion.div className="relative mx-auto w-full max-w-[300px] md:max-w-[471px] md:col-start-1" variants={itemVariants}>
              <motion.div
                className="absolute w-[300px] h-[317px] md:w-[472px] md:h-[500px] rounded-[32px] z-0"
                style={{
                  background: "hsl(var(--card))",
                  bottom: "10%",
                  right: "-20%",
                  filter: "blur(2px)",
                }}
                initial={{ y: 0 }}
                whileInView={{ y: -20 }}
                transition={{ duration: 1.2, ease: "easeOut" }}
                viewport={{ once: true, amount: 0.5 }}
              />

              <motion.div
                className="relative w-full h-[405px] md:h-[637px] rounded-[32px] backdrop-blur-[15px] border border-border/30 z-10 overflow-hidden"
                style={{ background: "hsl(var(--card) / 0.6)" }}
                initial={{ y: 0 }}
                whileInView={{ y: 20 }}
                transition={{ duration: 1.2, ease: "easeOut", delay: 0.1 }}
                viewport={{ once: true, amount: 0.5 }}
              >
                <div className="h-full flex flex-col">
                  <div className="relative flex-1">
                    <div className="overflow-hidden h-full rounded-t-[32px]" ref={tradeEmblaRef}>
                      <div className="flex h-full">
                        {trades.map((trade, index) => (
                          <div key={index} className="flex-[0_0_100%] min-w-0 flex items-center justify-center p-6">
                            <img
                              src={trade.tickerImg}
                              alt={trade.tickerAlt}
                              className="max-w-full max-h-full object-contain cursor-pointer hover:scale-105 transition-transform duration-300"
                              onClick={() => setLightboxSrc(trade.tickerImg)}
                              loading="lazy"
                            />
                          </div>
                        ))}
                      </div>
                    </div>
                    <Button variant="outline" size="icon" onClick={tradeScrollPrev} className="absolute left-2 top-1/2 -translate-y-1/2 bg-background/80 backdrop-blur-sm hover:bg-background/90 border-primary/20 h-8 w-8">
                      <ChevronLeft className="h-4 w-4" />
                    </Button>
                    <Button variant="outline" size="icon" onClick={tradeScrollNext} className="absolute right-2 top-1/2 -translate-y-1/2 bg-background/80 backdrop-blur-sm hover:bg-background/90 border-primary/20 h-8 w-8">
                      <ChevronRight className="h-4 w-4" />
                    </Button>
                  </div>
                  <div className="flex justify-center gap-1.5 py-3">
                    {trades.map((_, i) => (
                      <button key={i} onClick={() => tradeEmblaApi?.scrollTo(i)} className={`h-1.5 rounded-full transition-all ${i === tradeIndex ? 'w-5 bg-primary' : 'w-1.5 bg-muted-foreground/30'}`} />
                    ))}
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
        <div className="absolute w-full h-px bottom-0 left-0" style={{ background: "radial-gradient(50% 50% at 50% 50%, hsl(var(--primary) / 0.24) 0%, transparent 100%)" }} />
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
