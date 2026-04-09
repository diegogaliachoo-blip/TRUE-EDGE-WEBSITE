import { useState, useEffect, useCallback } from "react";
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
    content: "Thanks to True Edge Academy, I finally understood financial derivatives, especially options. More importantly, I discovered the unusual volume strategy, which allows me to anticipate institutional positioning before the market reacts.",
    spanish: "Gracias a True Edge Academy entendí los derivados financieros, en concreto las opciones. Además descubrí la estrategia de volúmenes inusuales que me permite anticiparme al posicionamiento institucional antes de que el mercado reaccione.",
  },
  {
    name: "DIEGO RAMALLO",
    role: "Trader",
    roleEs: "Trader",
    rating: 5,
    content: "The unusual volume strategy and the trade entries shared in the Discord have already paid for an entire year of membership. The edge comes from understanding positioning, not reacting to price.",
    spanish: "La estrategia de volúmenes inusuales y las entradas compartidas en Discord ya me han rentabilizado un año completo de membresía. La ventaja está en entender el posicionamiento, no en reaccionar al precio.",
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
    <section id="testimonials" className="py-16 md:py-24 bg-background">
      <div
        ref={ref}
        className={`max-w-6xl mx-auto px-6 transition-all duration-700 ease-out ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
        }`}
      >
        {/* Section header */}
        <div className="text-center mb-12">
          <span className="section-label">
            {language === "es" ? "Testimonios" : "Testimonials"}
          </span>
          <h2 className="text-2xl md:text-4xl font-display font-semibold text-foreground mt-3 mb-2">
            {language === "es" ? "Perspectivas de Clientes" : "Client Perspectives"}
          </h2>
          <div className="gold-rule" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16 items-start">
          {/* Left side — description + dots */}
          <div className="flex flex-col gap-5">
            <p className="text-sm text-muted-foreground font-sans font-light leading-relaxed max-w-md">
              {language === "es"
                ? "Resultados reales desde la ejecución disciplinada y el análisis institucional."
                : "Real outcomes from disciplined execution and institutional-grade analysis."}
            </p>
            <div className="flex items-center gap-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => goTo(index)}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    activeIndex === index
                      ? "w-8 bg-primary"
                      : "w-2 bg-muted-foreground/20 hover:bg-muted-foreground/40"
                  }`}
                  aria-label={`Testimonial ${index + 1}`}
                />
              ))}
            </div>
          </div>

          {/* Right side — testimonial card */}
          <div
            className="relative"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
          >
            {testimonials.map((testimonial, index) => {
              const isActive = index === activeIndex;
              return (
                <div
                  key={index}
                  className={`transition-all duration-500 ease-in-out ${
                    isActive
                      ? "relative opacity-100 translate-y-0 scale-100 z-10"
                      : "absolute inset-0 opacity-0 translate-y-4 scale-[0.97] z-0 pointer-events-none"
                  }`}
                >
                  <div className="bg-card border border-border/50 rounded-lg p-8 md:p-10">
                    <div className="flex items-center gap-1 mb-5">
                      {Array.from({ length: testimonial.rating }).map((_, i) => (
                        <Star key={i} className="h-3.5 w-3.5 text-primary fill-primary" />
                      ))}
                    </div>
                    <div className="flex gap-3 mb-5">
                      <Quote className="h-4 w-4 text-primary/30 flex-shrink-0 mt-1" />
                      <p className="text-sm text-foreground/85 font-sans font-light leading-relaxed">
                        {language === "es" ? testimonial.spanish : testimonial.content}
                      </p>
                    </div>
                    <Separator className="mb-5 bg-border/20" />
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center">
                        <span className="text-xs font-semibold text-primary">{testimonial.name.charAt(0)}</span>
                      </div>
                      <div>
                        <p className="text-xs font-medium text-foreground tracking-[0.1em] uppercase">{testimonial.name}</p>
                        <p className="text-[10px] text-muted-foreground">{language === "es" ? testimonial.roleEs : testimonial.role}</p>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
