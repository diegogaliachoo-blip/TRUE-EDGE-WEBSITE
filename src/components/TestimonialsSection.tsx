import { useState, useEffect, useCallback } from "react";
import { Star } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

interface Testimonial {
  name: string;
  role: string;
  rating: number;
  content: string;
  spanish: string;
}

const testimonials: Testimonial[] = [
  {
    name: "TOM",
    role: "Private Investor",
    rating: 5,
    content:
      "Thanks to True Edge Academy, I finally understood financial derivatives, especially options. More importantly, I discovered the unusual volume strategy, which allows me to anticipate institutional positioning before the market reacts.",
    spanish:
      "Gracias a True Edge Academy entendí los derivados financieros, en concreto las opciones. Además descubrí la estrategia de volúmenes inusuales que me permite anticiparme al posicionamiento institucional antes de que el mercado reaccione.",
  },
  {
    name: "DIEGO RAMALLO",
    role: "Trader",
    rating: 5,
    content:
      "The unusual volume strategy and the trade entries shared in the Discord have already paid for an entire year of membership. The edge comes from understanding positioning, not reacting to price.",
    spanish:
      "La estrategia de volúmenes inusuales y las entradas compartidas en Discord ya me han rentabilizado un año completo de membresía. La ventaja está en entender el posicionamiento, no en reaccionar al precio.",
  },
];

const TestimonialsSection = () => {
  const { language } = useLanguage();
  const [active, setActive] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [direction, setDirection] = useState<"left" | "right">("right");
  const [isAnimating, setIsAnimating] = useState(false);

  const goTo = useCallback(
    (index: number) => {
      if (isAnimating || index === active) return;
      setDirection(index > active ? "right" : "left");
      setIsAnimating(true);
      setTimeout(() => {
        setActive(index);
        setTimeout(() => setIsAnimating(false), 50);
      }, 400);
    },
    [active, isAnimating]
  );

  useEffect(() => {
    if (isPaused) return;
    const interval = setInterval(() => {
      goTo((active + 1) % testimonials.length);
    }, 6000);
    return () => clearInterval(interval);
  }, [active, isPaused, goTo]);

  const current = testimonials[active];

  return (
    <section
      id="testimonials"
      className="py-20 md:py-28"
      style={{ backgroundColor: "#0A0A0A" }}
    >
      <div className="max-w-3xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <h2
            className="text-3xl md:text-4xl font-semibold tracking-[0.08em] mb-3"
            style={{ color: "#B39257", fontFamily: "'Times New Roman', Georgia, serif" }}
          >
            {language === "es" ? "Perspectivas de Clientes" : "Client Perspectives"}
          </h2>
          <p
            className="text-sm md:text-base tracking-[0.12em] uppercase"
            style={{ color: "rgba(255,255,255,0.45)", fontFamily: "'Times New Roman', Georgia, serif" }}
          >
            {language === "es"
              ? "Resultados reales desde la ejecución disciplinada"
              : "Real outcomes from disciplined execution"}
          </p>
        </div>

        {/* Testimonial Card */}
        <div
          className="relative min-h-[280px] md:min-h-[240px]"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          <div
            className={`transition-all duration-[600ms] ease-in-out ${
              isAnimating
                ? `opacity-0 ${direction === "right" ? "translate-x-8" : "-translate-x-8"}`
                : "opacity-100 translate-x-0"
            }`}
          >
            {/* Stars */}
            <div className="flex justify-center gap-1 mb-8">
              {Array.from({ length: current.rating }).map((_, i) => (
                <Star
                  key={i}
                  className="h-4 w-4"
                  style={{ color: "#B39257", fill: "#B39257" }}
                />
              ))}
            </div>

            {/* Quote */}
            <blockquote
              className="text-center text-base md:text-lg leading-relaxed mb-4"
              style={{
                color: "rgba(255,255,255,0.85)",
                fontFamily: "'Times New Roman', Georgia, serif",
              }}
            >
              "{language === "es" ? current.spanish : current.content}"
            </blockquote>

            {/* Spanish subtitle when in English */}
            {language !== "es" && (
              <p
                className="text-center text-sm leading-relaxed mb-8 italic"
                style={{
                  color: "rgba(255,255,255,0.35)",
                  fontFamily: "'Times New Roman', Georgia, serif",
                }}
              >
                "{current.spanish}"
              </p>
            )}

            {/* Attribution */}
            <div className="text-center mt-8">
              <p
                className="text-sm tracking-[0.2em] font-medium mb-1"
                style={{ color: "#B39257" }}
              >
                {current.name}
              </p>
              <p
                className="text-xs tracking-[0.15em] uppercase"
                style={{ color: "rgba(255,255,255,0.4)" }}
              >
                {current.role}
              </p>
            </div>
          </div>
        </div>

        {/* Dots */}
        <div className="flex justify-center gap-3 mt-12">
          {testimonials.map((_, i) => (
            <button
              key={i}
              onClick={() => goTo(i)}
              className="transition-all duration-500"
              style={{
                width: i === active ? 24 : 6,
                height: 6,
                borderRadius: 3,
                backgroundColor: i === active ? "#B39257" : "rgba(179,146,87,0.25)",
              }}
              aria-label={`Testimonial ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
