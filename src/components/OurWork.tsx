import { useCallback, useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { ChevronLeft, ChevronRight, Play } from "lucide-react";
import { Button } from "./ui/button";
import { useLanguage } from "@/contexts/LanguageContext";
import { Link } from "react-router-dom";
import inbxOptions from "@/assets/inbx-options.png";
import inbxStock from "@/assets/inbx-stock.png";
import work4 from "@/assets/work-3.png";
import work5 from "@/assets/work-4.png";

const OurWork = () => {
  const { t, language } = useLanguage();
  const [isPaused, setIsPaused] = useState(false);
  
  // INBX Carousel
  const [inbxRef, inbxApi] = useEmblaCarousel({ loop: true });
  // CRML Carousel
  const [crmlRef, crmlApi] = useEmblaCarousel({ loop: true });
  // Mobile trade breakdown carousel
  const [tradeRef, tradeApi] = useEmblaCarousel({ loop: true, align: 'center' });

  const scrollInbxPrev = useCallback(() => {
    if (inbxApi) inbxApi.scrollPrev();
  }, [inbxApi]);

  const scrollInbxNext = useCallback(() => {
    if (inbxApi) inbxApi.scrollNext();
  }, [inbxApi]);

  const scrollCrmlPrev = useCallback(() => {
    if (crmlApi) crmlApi.scrollPrev();
  }, [crmlApi]);

  const scrollCrmlNext = useCallback(() => {
    if (crmlApi) crmlApi.scrollNext();
  }, [crmlApi]);

  const scrollTradePrev = useCallback(() => {
    if (tradeApi) tradeApi.scrollPrev();
  }, [tradeApi]);

  const scrollTradeNext = useCallback(() => {
    if (tradeApi) tradeApi.scrollNext();
  }, [tradeApi]);

  useEffect(() => {
    if (!inbxApi || !crmlApi || isPaused) return;
    const autoplay = setInterval(() => {
      inbxApi.scrollNext();
      crmlApi.scrollNext();
    }, 4000);
    return () => clearInterval(autoplay);
  }, [inbxApi, crmlApi, isPaused]);

  const inbxImages = [
    { id: 1, alt: "INBX Options Flow Analysis", src: inbxOptions },
    { id: 2, alt: "Inhibrx Biosciences Stock Performance", src: inbxStock },
  ];

  const crmlImages = [
    { id: 3, alt: "CRML Options Chart", src: work4 },
    { id: 4, alt: "Critical Metals Stock Performance", src: work5 },
  ];

  const trades = [
    {
      titleKey: 'ourwork.trade1.title',
      subtitleKey: 'ourwork.trade1.subtitle',
      flowKey: 'ourwork.trade1.flow',
      outcomeKey: 'ourwork.trade1.outcome',
      lessonKey: 'ourwork.trade1.lesson',
    },
    {
      titleKey: 'ourwork.trade2.title',
      subtitleKey: 'ourwork.trade2.subtitle',
      flowKey: 'ourwork.trade2.flow',
      outcomeKey: 'ourwork.trade2.outcome',
      lessonKey: 'ourwork.trade2.lesson',
    },
  ];

  return (
    <section id="our-work" className="py-10 md:py-12 bg-background">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-6 md:mb-8">
          <h2 className="text-2xl md:text-4xl font-bold text-white mb-2 md:mb-3">
            {t('ourwork.title')}
          </h2>
          <p className="text-muted-foreground text-sm md:text-base max-w-3xl mx-auto">
            {t('ourwork.subtitle')}
          </p>
        </div>

        {/* Desktop: Two-column Layout */}
        <div className="hidden md:grid lg:grid-cols-2 gap-6 max-w-7xl mx-auto items-start">
          {/* Left: Two Carousels stacked */}
          <div 
            className="space-y-4"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
          >
            {/* INBX Carousel */}
            <div className="relative">
              <div className="overflow-hidden rounded-xl" ref={inbxRef}>
                <div className="flex">
                  {inbxImages.map((image) => (
                    <div key={image.id} className="flex-[0_0_100%] min-w-0">
                      <div className="relative group overflow-hidden rounded-xl shadow-2xl">
                        <img
                          src={image.src}
                          alt={image.alt}
                          className="w-full h-[380px] object-contain transition-all duration-500 group-hover:scale-105 group-hover:brightness-110 rounded-xl"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <Button
                variant="outline"
                size="icon"
                onClick={scrollInbxPrev}
                className="absolute left-2 top-1/2 -translate-y-1/2 bg-background/80 backdrop-blur-sm hover:bg-background/90 border-primary/20 h-8 w-8"
              >
                <ChevronLeft className="h-4 w-4" />
              </Button>
              <Button
                variant="outline"
                size="icon"
                onClick={scrollInbxNext}
                className="absolute right-2 top-1/2 -translate-y-1/2 bg-background/80 backdrop-blur-sm hover:bg-background/90 border-primary/20 h-8 w-8"
              >
                <ChevronRight className="h-4 w-4" />
              </Button>
            </div>

            {/* CRML Carousel */}
            <div className="relative">
              <div className="overflow-hidden rounded-xl" ref={crmlRef}>
                <div className="flex">
                  {crmlImages.map((image) => (
                    <div key={image.id} className="flex-[0_0_100%] min-w-0">
                      <div className="relative group overflow-hidden rounded-xl shadow-2xl">
                        <img
                          src={image.src}
                          alt={image.alt}
                          className="w-full h-[380px] object-contain transition-all duration-500 group-hover:scale-105 group-hover:brightness-110 rounded-xl"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <Button
                variant="outline"
                size="icon"
                onClick={scrollCrmlPrev}
                className="absolute left-2 top-1/2 -translate-y-1/2 bg-background/80 backdrop-blur-sm hover:bg-background/90 border-primary/20 h-8 w-8"
              >
                <ChevronLeft className="h-4 w-4" />
              </Button>
              <Button
                variant="outline"
                size="icon"
                onClick={scrollCrmlNext}
                className="absolute right-2 top-1/2 -translate-y-1/2 bg-background/80 backdrop-blur-sm hover:bg-background/90 border-primary/20 h-8 w-8"
              >
                <ChevronRight className="h-4 w-4" />
              </Button>
            </div>
          </div>

          {/* Right: Trade Breakdown Panel */}
          <div className="bg-card/50 backdrop-blur-sm rounded-xl p-8 border border-primary/10 shadow-xl">
            <h3 className="text-3xl font-bold text-foreground mb-8">{t('ourwork.tradeBreakdown')}</h3>
            
            <div className="space-y-8">
              {trades.map((trade, index) => (
                <div key={index} className={`space-y-3 ${index > 0 ? 'pt-6 border-t border-primary/10' : ''}`}>
                  <h4 className="text-xl font-semibold text-foreground flex items-center gap-2">
                    <span className="text-yellow-500">💥</span>
                    <span className="font-mono">{t(trade.titleKey)}</span>
                  </h4>
                  <p className="text-primary font-semibold">{t(trade.subtitleKey)}</p>
                  <div className="text-muted-foreground space-y-2 leading-relaxed">
                    <p>{t(trade.flowKey)}</p>
                    <p>{t(trade.outcomeKey)}</p>
                    <p className="text-sm italic text-foreground">{t(trade.lessonKey)}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Mobile: CRML carousel + Trade carousel */}
        <div className="md:hidden space-y-6">
          {/* CRML Carousel only */}
          <div className="relative">
            <div className="overflow-hidden rounded-xl" ref={crmlRef}>
              <div className="flex">
                {crmlImages.map((image) => (
                  <div key={image.id} className="flex-[0_0_100%] min-w-0">
                    <div className="relative group overflow-hidden rounded-xl shadow-lg">
                      <img
                        src={image.src}
                        alt={image.alt}
                        className="w-full h-[240px] object-contain rounded-xl"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <Button
              variant="outline"
              size="icon"
              onClick={scrollCrmlPrev}
              className="absolute left-1 top-1/2 -translate-y-1/2 bg-background/80 backdrop-blur-sm border-primary/20 h-7 w-7"
            >
              <ChevronLeft className="h-3 w-3" />
            </Button>
            <Button
              variant="outline"
              size="icon"
              onClick={scrollCrmlNext}
              className="absolute right-1 top-1/2 -translate-y-1/2 bg-background/80 backdrop-blur-sm border-primary/20 h-7 w-7"
            >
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
              <button onClick={scrollTradePrev} className="bg-card/80 border border-primary/20 rounded-full p-2 transition-all">
                <ChevronLeft className="h-4 w-4 text-foreground" />
              </button>
              <button onClick={scrollTradeNext} className="bg-card/80 border border-primary/20 rounded-full p-2 transition-all">
                <ChevronRight className="h-4 w-4 text-foreground" />
              </button>
            </div>
          </div>
        </div>

        {/* Video Button - Only show in Spanish */}
        {language === 'es' && (
          <div className="flex justify-center mt-6 md:mt-8">
            <Link to="/video-analisis">
              <Button 
                className="bg-[#1e9bf0] hover:bg-[#1a8ad8] text-white rounded-lg px-6 py-3 text-sm md:text-base font-semibold flex items-center gap-2"
              >
                <Play className="h-4 w-4 md:h-5 md:w-5" />
                {t('ourwork.videoButton')}
              </Button>
            </Link>
          </div>
        )}
      </div>
    </section>
  );
};

export default OurWork;
