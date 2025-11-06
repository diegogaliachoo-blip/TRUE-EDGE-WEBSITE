import { useCallback, useEffect } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "./ui/button";
import { useLanguage } from "@/contexts/LanguageContext";
import inbxOptions from "@/assets/inbx-options.png";
import inbxStock from "@/assets/inbx-stock.png";
import work4 from "@/assets/work-3.png";
import work5 from "@/assets/work-4.png";

const OurWork = () => {
  const { t } = useLanguage();
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true });

  const scrollPrev = useCallback(() => {
    if (emblaApi) emblaApi.scrollPrev();
  }, [emblaApi]);

  const scrollNext = useCallback(() => {
    if (emblaApi) emblaApi.scrollNext();
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;

    const autoplay = setInterval(() => {
      emblaApi.scrollNext();
    }, 4000);

    return () => clearInterval(autoplay);
  }, [emblaApi]);

  const workImages = [
    {
      id: 1,
      alt: "INBX Options Flow Analysis",
      src: inbxOptions,
      centered: false
    },
    {
      id: 2,
      alt: "Inhibrx Biosciences Stock Performance",
      src: inbxStock,
      centered: false
    },
    {
      id: 4,
      alt: "CRML Options Chart",
      src: work4,
      centered: false
    },
    {
      id: 5,
      alt: "Critical Metals Stock Performance",
      src: work5,
      centered: true
    }
  ];

  return (
    <section id="our-work" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Our Work in Action
          </h2>
          <p className="text-muted-foreground text-lg max-w-3xl mx-auto">
            Explore real examples of the analysis, trade setups, and insights we share with our community.
          </p>
        </div>

        {/* Two-column Layout: Carousel + Trade Breakdown */}
        <div className="grid lg:grid-cols-2 gap-8 max-w-7xl mx-auto items-start">
          {/* Left: Carousel */}
          <div className="relative">
            <div className="overflow-hidden rounded-xl" ref={emblaRef}>
              <div className="flex">
                {workImages.map((image) => (
                  <div
                    key={image.id}
                    className="flex-[0_0_100%] min-w-0"
                  >
                    <div className={`relative group overflow-hidden rounded-xl shadow-2xl ${image.centered ? 'flex items-center justify-center h-[650px] bg-background/50' : ''}`}>
                      <img
                        src={image.src}
                        alt={image.alt}
                        className={`transition-all duration-500 group-hover:scale-105 group-hover:brightness-110 rounded-xl ${
                          image.centered 
                            ? "max-h-full w-auto object-contain" 
                            : "w-full h-[650px] object-contain"
                        }`}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Navigation Buttons */}
            <Button
              variant="outline"
              size="icon"
              onClick={scrollPrev}
              className="absolute left-4 top-1/2 -translate-y-1/2 bg-background/80 backdrop-blur-sm hover:bg-background/90 border-primary/20"
            >
              <ChevronLeft className="h-6 w-6" />
            </Button>
            <Button
              variant="outline"
              size="icon"
              onClick={scrollNext}
              className="absolute right-4 top-1/2 -translate-y-1/2 bg-background/80 backdrop-blur-sm hover:bg-background/90 border-primary/20"
            >
              <ChevronRight className="h-6 w-6" />
            </Button>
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
      </div>
    </section>
  );
};

export default OurWork;
