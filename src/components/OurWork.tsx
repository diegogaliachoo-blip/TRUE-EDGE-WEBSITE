import { useCallback, useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { ChevronLeft, ChevronRight, Play, X } from "lucide-react";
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

const discordImages = [
  { id: 1, alt: "SPX Iron Condor Setup", src: discordSpx },
  { id: 2, alt: "SPY 0DTE Call Analysis", src: discordSpy },
  { id: 3, alt: "INTC Call +360%", src: discordIntc },
  { id: 4, alt: "PCG Call +464%", src: discordPcg },
];

const OurWork = () => {
  const { t, language } = useLanguage();
  const [isPaused, setIsPaused] = useState(false);
  const [lightboxSrc, setLightboxSrc] = useState<string | null>(null);
  const isEs = language === "es";

  const [inbxRef, inbxApi] = useEmblaCarousel({ loop: true });
  const [crmlRef, crmlApi] = useEmblaCarousel({ loop: true });
  const [tradeRef, tradeApi] = useEmblaCarousel({ loop: true, align: 'center' });
  const [discordRef, discordApi] = useEmblaCarousel({ loop: true });

  const scrollInbxPrev = useCallback(() => inbxApi?.scrollPrev(), [inbxApi]);
  const scrollInbxNext = useCallback(() => inbxApi?.scrollNext(), [inbxApi]);
  const scrollCrmlPrev = useCallback(() => crmlApi?.scrollPrev(), [crmlApi]);
  const scrollCrmlNext = useCallback(() => crmlApi?.scrollNext(), [crmlApi]);
  const scrollTradePrev = useCallback(() => tradeApi?.scrollPrev(), [tradeApi]);
  const scrollTradeNext = useCallback(() => tradeApi?.scrollNext(), [tradeApi]);
  const scrollDiscordPrev = useCallback(() => discordApi?.scrollPrev(), [discordApi]);
  const scrollDiscordNext = useCallback(() => discordApi?.scrollNext(), [discordApi]);

  useEffect(() => {
    if (!inbxApi || !crmlApi || isPaused) return;
    const autoplay = setInterval(() => {
      inbxApi.scrollNext();
      crmlApi.scrollNext();
    }, 4000);
    return () => clearInterval(autoplay);
  }, [inbxApi, crmlApi, isPaused]);

  useEffect(() => {
    if (!discordApi) return;
    const autoplay = setInterval(() => discordApi.scrollNext(), 4500);
    return () => clearInterval(autoplay);
  }, [discordApi]);

  const inbxImages = [
    { id: 1, alt: "INBX Options Flow Analysis", src: inbxOptions },
    { id: 2, alt: "Inhibrx Biosciences Stock Performance", src: inbxStock },
  ];
  const crmlImages = [
    { id: 3, alt: "CRML Options Chart", src: work4 },
    { id: 4, alt: "Critical Metals Stock Performance", src: work5 },
  ];
  const trades = [
    { titleKey: 'ourwork.trade1.title', subtitleKey: 'ourwork.trade1.subtitle', flowKey: 'ourwork.trade1.flow', outcomeKey: 'ourwork.trade1.outcome', lessonKey: 'ourwork.trade1.lesson' },
    { titleKey: 'ourwork.trade2.title', subtitleKey: 'ourwork.trade2.subtitle', flowKey: 'ourwork.trade2.flow', outcomeKey: 'ourwork.trade2.outcome', lessonKey: 'ourwork.trade2.lesson' },
  ];

  const CarouselNav = ({ onPrev, onNext }: { onPrev: () => void; onNext: () => void }) => (
    <>
      <Button variant="outline" size="icon" onClick={onPrev} className="absolute left-2 top-1/2 -translate-y-1/2 bg-background/80 backdrop-blur-sm hover:bg-background/90 border-primary/20 h-8 w-8">
        <ChevronLeft className="h-4 w-4" />
      </Button>
      <Button variant="outline" size="icon" onClick={onNext} className="absolute right-2 top-1/2 -translate-y-1/2 bg-background/80 backdrop-blur-sm hover:bg-background/90 border-primary/20 h-8 w-8">
        <ChevronRight className="h-4 w-4" />
      </Button>
    </>
  );

  return (
    <section id="our-work" className="py-10 md:py-12 bg-background">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-6 md:mb-8">
          <h2 className="text-2xl md:text-4xl font-bold text-foreground mb-2 md:mb-3">{t('ourwork.title')}</h2>
          <p className="text-muted-foreground text-sm md:text-base max-w-3xl mx-auto">{t('ourwork.subtitle')}</p>
        </div>

        {/* ===== Desktop: 3-column layout ===== */}
        <div className="hidden md:grid lg:grid-cols-3 gap-6 max-w-7xl mx-auto items-start">
          {/* Col 1: INBX + CRML Carousels */}
          <div className="space-y-4" onMouseEnter={() => setIsPaused(true)} onMouseLeave={() => setIsPaused(false)}>
            <div className="relative">
              <div className="overflow-hidden rounded-xl" ref={inbxRef}>
                <div className="flex">
                  {inbxImages.map((img) => (
                    <div key={img.id} className="flex-[0_0_100%] min-w-0">
                      <div className="relative group overflow-hidden rounded-xl shadow-2xl">
                        <img src={img.src} alt={img.alt} className="w-full h-[320px] object-contain transition-all duration-500 group-hover:scale-105 group-hover:brightness-110 rounded-xl" />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <CarouselNav onPrev={scrollInbxPrev} onNext={scrollInbxNext} />
            </div>
            <div className="relative">
              <div className="overflow-hidden rounded-xl" ref={crmlRef}>
                <div className="flex">
                  {crmlImages.map((img) => (
                    <div key={img.id} className="flex-[0_0_100%] min-w-0">
                      <div className="relative group overflow-hidden rounded-xl shadow-2xl">
                        <img src={img.src} alt={img.alt} className="w-full h-[320px] object-contain transition-all duration-500 group-hover:scale-105 group-hover:brightness-110 rounded-xl" />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <CarouselNav onPrev={scrollCrmlPrev} onNext={scrollCrmlNext} />
            </div>
          </div>

          {/* Col 2: Trade Breakdown */}
          <div className="bg-card/50 backdrop-blur-sm rounded-xl p-6 border border-primary/10 shadow-xl">
            <h3 className="text-2xl font-bold text-foreground mb-6">{t('ourwork.tradeBreakdown')}</h3>
            <div className="space-y-6">
              {trades.map((trade, index) => (
                <div key={index} className={`space-y-2 ${index > 0 ? 'pt-5 border-t border-primary/10' : ''}`}>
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
          </div>

          {/* Col 3: Discord Screenshots Carousel */}
          <div className="space-y-4">
            <h3 className="text-lg font-bold text-foreground text-center">
              {isEs ? "Capturas del Canal" : "Channel Screenshots"}
            </h3>
            <div className="relative">
              <div className="overflow-hidden rounded-xl" ref={discordRef}>
                <div className="flex">
                  {discordImages.map((img) => (
                    <div key={img.id} className="flex-[0_0_100%] min-w-0">
                      <div
                        className="relative group overflow-hidden rounded-xl shadow-2xl border border-primary/10 cursor-pointer"
                        onClick={() => setLightboxSrc(img.src)}
                      >
                        <img
                          src={img.src}
                          alt={img.alt}
                          className="w-full h-[660px] object-contain bg-card/30 transition-all duration-500 group-hover:scale-105 group-hover:brightness-110 rounded-xl"
                        />
                        <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/5 transition-colors duration-300 rounded-xl flex items-center justify-center">
                          <span className="opacity-0 group-hover:opacity-100 transition-opacity text-xs text-foreground/70 bg-background/80 backdrop-blur-sm px-3 py-1.5 rounded-full">
                            {isEs ? "Click para ampliar" : "Click to enlarge"}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <CarouselNav onPrev={scrollDiscordPrev} onNext={scrollDiscordNext} />
            </div>
          </div>
        </div>

        {/* ===== Mobile ===== */}
        <div className="md:hidden space-y-6">
          {/* CRML carousel */}
          <div className="relative">
            <div className="overflow-hidden rounded-xl" ref={crmlRef}>
              <div className="flex">
                {crmlImages.map((img) => (
                  <div key={img.id} className="flex-[0_0_100%] min-w-0">
                    <div className="relative group overflow-hidden rounded-xl shadow-lg">
                      <img src={img.src} alt={img.alt} className="w-full h-[240px] object-contain rounded-xl" />
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <Button variant="outline" size="icon" onClick={scrollCrmlPrev} className="absolute left-1 top-1/2 -translate-y-1/2 bg-background/80 backdrop-blur-sm border-primary/20 h-7 w-7">
              <ChevronLeft className="h-3 w-3" />
            </Button>
            <Button variant="outline" size="icon" onClick={scrollCrmlNext} className="absolute right-1 top-1/2 -translate-y-1/2 bg-background/80 backdrop-blur-sm border-primary/20 h-7 w-7">
              <ChevronRight className="h-3 w-3" />
            </Button>
          </div>

          {/* Trade Breakdown Carousel */}
          <div className="relative">
            <h3 className="text-lg font-bold text-foreground mb-4 text-center">{t('ourwork.tradeBreakdown')}</h3>
            <div className="overflow-hidden" ref={tradeRef}>
              <div className="flex">
                {trades.map((trade, index) => (
                  <div key={index} className="flex-[0_0_90%] min-w-0 px-2">
                    <div className="bg-card/50 backdrop-blur-sm rounded-xl p-5 border border-primary/10 shadow-lg">
                      <h4 className="text-base font-semibold text-foreground flex items-center gap-2 mb-2">
                        <span className="text-yellow-500">💥</span>
                        <span className="font-mono text-sm">{t(trade.titleKey)}</span>
                      </h4>
                      <p className="text-primary font-semibold text-sm mb-2">{t(trade.subtitleKey)}</p>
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
            <div className="flex justify-center gap-4 mt-3">
              <button onClick={scrollTradePrev} className="bg-card/80 border border-primary/20 rounded-full p-2"><ChevronLeft className="h-4 w-4 text-foreground" /></button>
              <button onClick={scrollTradeNext} className="bg-card/80 border border-primary/20 rounded-full p-2"><ChevronRight className="h-4 w-4 text-foreground" /></button>
            </div>
          </div>

          {/* Discord Screenshots (mobile) */}
          <div className="relative">
            <h3 className="text-base font-bold text-foreground mb-3 text-center">
              {isEs ? "Capturas del Canal" : "Channel Screenshots"}
            </h3>
            <div className="overflow-hidden rounded-xl" ref={discordRef}>
              <div className="flex">
                {discordImages.map((img) => (
                  <div key={img.id} className="flex-[0_0_100%] min-w-0">
                    <div className="rounded-xl shadow-lg border border-primary/10 cursor-pointer" onClick={() => setLightboxSrc(img.src)}>
                      <img src={img.src} alt={img.alt} className="w-full h-[300px] object-contain bg-card/30 rounded-xl" />
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <Button variant="outline" size="icon" onClick={scrollDiscordPrev} className="absolute left-1 top-1/2 -translate-y-1/2 bg-background/80 backdrop-blur-sm border-primary/20 h-7 w-7">
              <ChevronLeft className="h-3 w-3" />
            </Button>
            <Button variant="outline" size="icon" onClick={scrollDiscordNext} className="absolute right-1 top-1/2 -translate-y-1/2 bg-background/80 backdrop-blur-sm border-primary/20 h-7 w-7">
              <ChevronRight className="h-3 w-3" />
            </Button>
          </div>
        </div>

        {/* Video Button - Spanish only */}
        {isEs && (
          <div className="flex justify-center mt-6 md:mt-8">
            <Link to="/video-analisis">
              <Button className="bg-[#1e9bf0] hover:bg-[#1a8ad8] text-white rounded-lg px-6 py-3 text-sm md:text-base font-semibold flex items-center gap-2">
                <Play className="h-4 w-4 md:h-5 md:w-5" />
                {t('ourwork.videoButton')}
              </Button>
            </Link>
          </div>
        )}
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
