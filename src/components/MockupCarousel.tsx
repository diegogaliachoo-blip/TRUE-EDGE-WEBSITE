import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface SlideData {
  title: string | React.ReactNode;
  description: string | React.ReactNode;
  primaryImageSrc: string;
  secondaryImageSrc: string;
  reverseLayout?: boolean;
  children?: React.ReactNode;
}

interface MockupCarouselProps {
  slides: SlideData[];
}

const slideVariants = {
  enter: (direction: number) => ({
    x: direction > 0 ? 300 : -300,
    opacity: 0,
  }),
  center: {
    x: 0,
    opacity: 1,
  },
  exit: (direction: number) => ({
    x: direction < 0 ? 300 : -300,
    opacity: 0,
  }),
};

const MockupCarousel: React.FC<MockupCarouselProps> = ({ slides }) => {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(0);

  const paginate = (newDirection: number) => {
    setDirection(newDirection);
    setCurrent((prev) => {
      const next = prev + newDirection;
      if (next < 0) return slides.length - 1;
      if (next >= slides.length) return 0;
      return next;
    });
  };

  const goTo = (index: number) => {
    setDirection(index > current ? 1 : -1);
    setCurrent(index);
  };

  const slide = slides[current];
  const reverse = slide.reverseLayout ?? (current % 2 === 1);

  const layoutClasses = reverse
    ? "md:grid-cols-2 md:grid-flow-col-dense"
    : "md:grid-cols-2";
  const textOrderClass = reverse ? "md:col-start-2" : "";
  const imageOrderClass = reverse ? "md:col-start-1" : "";

  return (
    <div className="relative overflow-hidden">
      <div className="container max-w-6xl w-full px-6 md:px-10 mx-auto py-10 md:py-16">
        <AnimatePresence mode="wait" custom={direction}>
          <motion.div
            key={current}
            custom={direction}
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.4, ease: "easeInOut" as const }}
            className={`grid grid-cols-1 gap-10 md:gap-8 w-full items-center ${layoutClasses}`}
          >
            {/* Text */}
            <div className={`flex flex-col items-start gap-4 max-w-[546px] mx-auto md:mx-0 ${textOrderClass}`}>
              <h3 className="text-foreground text-2xl md:text-[40px] font-display font-semibold leading-tight md:leading-[53px]">
                {slide.title}
              </h3>
              <div className="text-muted-foreground text-sm md:text-[15px] leading-6">
                {slide.description}
              </div>
              {slide.children}
            </div>

            {/* Image mockup */}
            <div className={`relative mx-auto ${imageOrderClass} w-full max-w-[280px] md:max-w-[420px]`}>
              {/* Decorative bg */}
              <div
                className="absolute w-[260px] h-[275px] md:w-[400px] md:h-[420px] rounded-[32px] z-0"
                style={{
                  background: "hsl(var(--card))",
                  top: reverse ? "auto" : "10%",
                  bottom: reverse ? "10%" : "auto",
                  left: reverse ? "auto" : "-15%",
                  right: reverse ? "-15%" : "auto",
                  filter: "blur(2px)",
                }}
              >
                <div
                  className="w-full h-full bg-cover bg-center rounded-[32px]"
                  style={{ backgroundImage: `url(${slide.secondaryImageSrc})` }}
                />
              </div>

              {/* Main card */}
              <div
                className="relative w-full h-[350px] md:h-[530px] rounded-[32px] backdrop-blur-[15px] border border-border/30 z-10 overflow-hidden"
                style={{ background: "hsl(var(--card) / 0.6)" }}
              >
                <div
                  className="w-full h-full bg-cover bg-center"
                  style={{ backgroundImage: `url(${slide.primaryImageSrc})` }}
                />
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Navigation */}
        <div className="flex justify-center items-center gap-4 mt-8">
          <button
            onClick={() => paginate(-1)}
            className="bg-card/80 border border-primary/20 rounded-full p-2.5 hover:bg-card transition-all"
          >
            <ChevronLeft className="h-5 w-5 text-foreground" />
          </button>

          <div className="flex gap-2">
            {slides.map((_, i) => (
              <button
                key={i}
                onClick={() => goTo(i)}
                className={`h-2 rounded-full transition-all duration-300 ${
                  i === current ? "w-6 bg-primary" : "w-2 bg-muted-foreground/30"
                }`}
              />
            ))}
          </div>

          <button
            onClick={() => paginate(1)}
            className="bg-card/80 border border-primary/20 rounded-full p-2.5 hover:bg-card transition-all"
          >
            <ChevronRight className="h-5 w-5 text-foreground" />
          </button>
        </div>
      </div>

      {/* Decorative bottom line */}
      <div
        className="absolute w-full h-px bottom-0 left-0 z-0"
        style={{
          background:
            "radial-gradient(50% 50% at 50% 50%, hsl(var(--primary) / 0.24) 0%, transparent 100%)",
        }}
      />
    </div>
  );
};

export default MockupCarousel;
