import { useCallback, useEffect } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "./ui/button";
import work1 from "@/assets/work-1.png";
import work2 from "@/assets/work-2.png";
import work3 from "@/assets/work-5.png";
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
    }, 5000);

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
      id: 3,
      alt: "CRML Options Analysis",
      src: work3,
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

        {/* Carousel */}
        <div className="relative max-w-5xl mx-auto">
          <div className="overflow-hidden rounded-xl" ref={emblaRef}>
            <div className="flex">
              {workImages.map((image) => (
                <div
                  key={image.id}
                  className="flex-[0_0_100%] min-w-0 px-4"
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
      </div>
    </section>
  );
};

export default OurWork;
