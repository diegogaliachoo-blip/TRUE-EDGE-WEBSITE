import { useCallback, useEffect } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "./ui/button";
import work1 from "@/assets/work-1.png";
import work2 from "@/assets/work-2.png";
import work4 from "@/assets/work-3.png";
import work5 from "@/assets/work-4.png";

const OurWork = () => {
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
      alt: "Unusual Whales Trade Analysis",
      src: work1,
      centered: false
    },
    {
      id: 2,
      alt: "Dollar Tree Mobile Trading",
      src: work2,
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
            <h3 className="text-3xl font-bold text-foreground mb-8">Trade Breakdown</h3>
            
            <div className="space-y-8">
              {/* Trade Example 1 */}
              <div className="space-y-3">
                <h4 className="text-xl font-semibold text-foreground flex items-center gap-2">
                  <span className="text-green-500">🟢</span>
                  <span className="font-mono">TSLA 230C | Oct 25</span>
                  <span className="text-muted-foreground">—</span>
                  <span className="text-primary">Bullish Momentum Breakout</span>
                </h4>
                <div className="text-muted-foreground space-y-2 leading-relaxed">
                  <p>
                    <span className="text-primary font-semibold">Flow Identified:</span> Massive institutional call sweeps detected at 230 strike with <span className="text-accent font-semibold">3.2M premium</span> flowing in over 2 hours.
                  </p>
                  <p>
                    <span className="text-primary font-semibold">Thesis:</span> Breaking above key resistance at $228 with strong volume, IV spike to <span className="text-accent font-semibold">62%</span> suggesting anticipation of explosive move.
                  </p>
                  <p>
                    <span className="text-primary font-semibold">Outcome:</span> Position reached <span className="text-green-500 font-semibold">+180% gains</span> within 48 hours. Entry at $4.20, exit at $11.80. Risk-reward ratio of <span className="text-accent font-semibold">1:4.3</span>.
                  </p>
                  <p className="text-sm italic">
                    <span className="text-foreground">Key Lesson:</span> Following institutional money with technical confirmation provides high-probability setups.
                  </p>
                </div>
              </div>

              {/* Trade Example 2 */}
              <div className="space-y-3 pt-6 border-t border-primary/10">
                <h4 className="text-xl font-semibold text-foreground flex items-center gap-2">
                  <span className="text-yellow-500">💥</span>
                  <span className="font-mono">CRML 30C | Feb 20, 2026</span>
                  <span className="text-muted-foreground">—</span>
                  <span className="text-primary">Unusual Institutional Positioning Before a Massive Rally</span>
                </h4>
                <div className="text-muted-foreground space-y-2 leading-relaxed">
                  <p>
                    <span className="text-primary font-semibold">Flow Identified:</span> On October 2, our analysts identified a <span className="text-accent font-semibold">$233K institutional investment</span> in Critical Metals (CRML) — a long-term call position 30% out of the money, set to expire in February 2026. This unusually aggressive bet signaled early conviction on future upside momentum.
                  </p>
                  <p>
                    <span className="text-primary font-semibold">Thesis:</span> JPMorgan's announcement of a <span className="text-accent font-semibold">$1.5 trillion investment program</span> aimed at sectors like critical minerals, robotics, and AI, sparked a wave of inflows across the space.
                  </p>
                  <p>
                    <span className="text-primary font-semibold">Outcome:</span> Just days later, CRML triggered a 290% rally, driving our call premiums to an extraordinary <span className="text-green-500 font-semibold">+700% return</span>. CRML closed that session <span className="text-accent font-semibold">+55.4% higher at $23.28</span>, marking a new all-time high and confirming the institutional flow we tracked was ahead of the curve.
                  </p>
                  <p className="text-sm italic">
                    <span className="text-foreground">Key Lesson:</span> Following large, long-dated institutional flows can position you ahead of major market-moving catalysts.
                  </p>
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
