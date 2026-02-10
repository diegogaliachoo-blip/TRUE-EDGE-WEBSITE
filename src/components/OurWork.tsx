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

  return (
    <section id="our-work" className="py-12 bg-background">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-8">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-3">
            {t('ourwork.title')}
          </h2>
          <p className="text-muted-foreground text-base max-w-3xl mx-auto">
            {t('ourwork.subtitle')}
          </p>
        </div>

        {/* Two-column Layout: Carousels + Trade Breakdown */}
        <div className="grid lg:grid-cols-2 gap-6 max-w-7xl mx-auto items-start">
          {/* Left: Two Carousels stacked */}
          <div 
            className="space-y-4"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
          >
            {/* INBX Carousel - hidden on mobile */}
            <div className="relative hidden md:block">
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
              {/* Trade Example 1 */}
              <div className="space-y-3">
                <h4 className="text-xl font-semibold text-foreground flex items-center gap-2">
                  <span className="text-yellow-500">💥</span>
                  <span className="font-mono">{t('ourwork.trade1.title')}</span>
                </h4>
                <p className="text-primary font-semibold">{t('ourwork.trade1.subtitle')}</p>
                <div className="text-muted-foreground space-y-2 leading-relaxed">
                  <p>{t('ourwork.trade1.flow')}</p>
                  <p>{t('ourwork.trade1.outcome')}</p>
                  <p className="text-sm italic text-foreground">{t('ourwork.trade1.lesson')}</p>
                </div>
              </div>

              {/* Trade Example 2 */}
              <div className="space-y-3 pt-6 border-t border-primary/10">
                <h4 className="text-xl font-semibold text-foreground flex items-center gap-2">
                  <span className="text-yellow-500">💥</span>
                  <span className="font-mono">{t('ourwork.trade2.title')}</span>
                </h4>
                <p className="text-primary font-semibold">{t('ourwork.trade2.subtitle')}</p>
                <div className="text-muted-foreground space-y-2 leading-relaxed">
                  <p>{t('ourwork.trade2.flow')}</p>
                  <p>{t('ourwork.trade2.outcome')}</p>
                  <p className="text-sm italic text-foreground">{t('ourwork.trade2.lesson')}</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Video Button - Only show in Spanish */}
        {language === 'es' && (
          <div className="flex justify-center mt-8">
            <Link to="/video-analisis">
              <Button 
                className="bg-[#1e9bf0] hover:bg-[#1a8ad8] text-white rounded-lg px-6 py-3 text-base font-semibold flex items-center gap-2"
              >
                <Play className="h-5 w-5" />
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
