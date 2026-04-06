import { useState, useEffect, useCallback, useRef } from "react";
import { Star, Quote } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { Separator } from "@/components/ui/separator";

interface Testimonial {
  name: string;
  role: string;
  roleEs: string;
  rating: number;
  content: string;
  spanish: string;
}

const testimonials: Testimonial[] = [
  {
    name: "TOM",
    role: "Private Investor",
    roleEs: "Inversor Privado",
    rating: 5,
    content:
      "Thanks to True Edge Academy, I finally understood financial derivatives, especially options. More importantly, I discovered the unusual volume strategy, which allows me to anticipate institutional positioning before the market reacts.",
    spanish:
      "Gracias a True Edge Academy entendí los derivados financieros, en concreto las opciones. Además descubrí la estrategia de volúmenes inusuales que me permite anticiparme al posicionamiento institucional antes de que el mercado reaccione.",
  },
  {
    name: "DIEGO RAMALLO",
    role: "Trader",
    roleEs: "Trader",
    rating: 5,
    content:
      "The unusual volume strategy and the trade entries shared in the Discord have already paid for an entire year of membership. The edge comes from understanding positioning, not reacting to price.",
    spanish:
      "La estrategia de volúmenes inusuales y las entradas compartidas en Discord ya me han rentabilizado un año completo de membresía. La ventaja está en entender el posicionamiento, no en reaccionar al precio.",
  },
];

const TestimonialsSection = () => {
  const { language } = useLanguage();
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const { ref, isVisible } = useScrollAnimation(0.2);

  const goTo = useCallback(
    (index: number) => {
      if (index === activeIndex) return;
      setActiveIndex(index);
    },
    [activeIndex]
  );

  useEffect(() => {
    if (isPaused || testimonials.length <= 1) return;
    const interval = setInterval(() => {
      setActiveIndex((c) => (c + 1) % testimonials.length);
    }, 6000);
    return () => clearInterval(interval);
  }, [isPaused]);

  const current = testimonials[activeIndex];

  return (
    <section id="testimonials" className="py-16 md:py-24 bg-gradient-to-b from-card/30 to-background">
      <div
        ref={ref}
        className={`max-w-6xl mx-auto px-6 transition-all duration-700 ease-out ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
        }`}
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16 items-start">
          {/* Left side — heading + dots */}
          <div className="flex flex-col gap-6">
            <div className="inline-flex items-center gap-2 bg-primary/10 border border-primary/20 rounded-full px-4 py-1.5 w-fit">
              <Star className="h-3.5 w-3.5 text-primary" />
              <span className="text-xs tracking-[0.15em] uppercase font-sans text-primary font-medium">
                {language === "es" ? "Testimonios" : "Testimonials"}
              </span>
            </div>

            <h2 className="text-2xl md:text-4xl font-display font-semibold text-foreground tracking-[0.04em]">
              {language === "es" ? "Perspectivas de Clientes" : "Client Perspectives"}
            </h2>

            <p className="text-sm md:text-base text-muted-foreground font-sans font-light leading-relaxed max-w-md">
              {language === "es"
                ? "Resultados reales desde la ejecución disciplinada y el análisis institucional."
                : "Real outcomes from disciplined execution and institutional-grade analysis."}
            </p>

            {/* Navigation dots */}
            <div className="flex items-center gap-2 mt-4">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => goTo(index)}
                  className={`h-2.5 rounded-full transition-all duration-300 ${
                    activeIndex === index
                      ? "w-10 bg-primary"
                      : "w-2.5 bg-muted-foreground/30 hover:bg-muted-foreground/50"
                  }`}
                  aria-label={`Testimonial ${index + 1}`}
                />
              ))}
            </div>
          </div>

          {/* Right side — testimonial cards */}
          <div
            className="relative"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
          >
            {testimonials.map((testimonial, index) => {
              const isActive = index === activeIndex;
              const offset = index - activeIndex;

              return (
                <div
                  key={index}
                  className={`transition-all duration-500 ease-in-out ${
                    isActive
                      ? "relative opacity-100 translate-y-0 scale-100 z-10"
                      : "absolute inset-0 opacity-0 translate-y-4 scale-[0.97] z-0 pointer-events-none"
                  }`}
                >
                  <div className="bg-muted border border-border rounded-2xl p-8 md:p-10 shadow-[0_8px_30px_rgba(0,0,0,0.4)]">
                    {/* Stars */}
                    <div className="flex items-center gap-1 mb-6">
                      {Array.from({ length: testimonial.rating }).map((_, i) => (
                        <Star
                          key={i}
                          className="h-4 w-4 text-primary fill-primary"
                        />
                      ))}
                    </div>

                    {/* Quote */}
                    <div className="flex gap-3 mb-6">
                      <Quote className="h-5 w-5 text-primary/40 flex-shrink-0 mt-1" />
                      <p className="text-sm md:text-base text-foreground/90 font-sans font-light leading-relaxed">
                        {language === "es" ? testimonial.spanish : testimonial.content}
                      </p>
                    </div>

                    <Separator className="mb-6 bg-border/30" />

                    {/* Attribution */}
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center">
                        <span className="text-sm font-semibold text-primary">
                          {testimonial.name.charAt(0)}
                        </span>
                      </div>
                      <div>
                        <p className="text-sm font-medium text-foreground tracking-[0.1em]">
                          {testimonial.name}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {language === "es" ? testimonial.roleEs : testimonial.role}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}

            {/* Decorative glow */}
            <div className="absolute -bottom-4 -right-4 w-32 h-32 bg-primary/5 rounded-full blur-3xl pointer-events-none" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
