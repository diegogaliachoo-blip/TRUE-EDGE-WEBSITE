import { ArrowRight, Quote, Star } from "lucide-react";
import { Button } from "@/components/ui/button";

type Testimonial = {
  id: string;
  name: string;
  role: string;
  rating: number; // 1–5
  text: string;
};

const testimonials: Testimonial[] = [
  {
    id: "diego-ramallo",
    name: "Diego Ramallo",
    role: "Trader",
    rating: 5,
    text: "La estrategia de volúmenes inusuales y las entradas compartidas en Discord ya me han rentabilizado un año completo de membresía. La ventaja está en entender el posicionamiento, no en reaccionar al precio.",
  },
  {
    id: "alvaro",
    name: "Álvaro",
    role: "Miembro de True Edge",
    rating: 5,
    text: "Gracias a las opciones y a las estrategias de volúmenes que aprendí con True Edge, he podido hacer más en un mes que en seis meses. Es una gran manera de aportar ese riesgo que le faltaba a mi cartera.",
  },
  {
    id: "tom",
    name: "Tom",
    role: "Inversor Privado",
    rating: 5,
    text: "Gracias a True Edge entendí los derivados financieros, en concreto las opciones. Además descubrí la estrategia de volúmenes inusuales, que me permite anticiparme al posicionamiento institucional antes de que el mercado reaccione.",
  },
];

const scrollToTarget = (id: string) =>
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });

const TestimonialCard = ({ t }: { t: Testimonial }) => (
  <article
    className="relative shrink-0 bg-card border border-border/50 rounded-sm p-7 md:p-9 flex flex-col"
    style={{
      width: "min(420px, 86vw)",
      minHeight: "380px",
      boxShadow: "0 0 60px -28px hsl(var(--primary) / 0.25)",
    }}
  >
    <span
      aria-hidden
      className="absolute inset-x-0 top-0 h-px"
      style={{
        background:
          "linear-gradient(90deg, transparent, hsl(var(--primary) / 0.55), transparent)",
      }}
    />

    {/* Stars */}
    <div className="flex items-center gap-1 mb-5">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          className="w-3.5 h-3.5"
          style={{
            color:
              i < t.rating
                ? "hsl(var(--primary))"
                : "hsl(var(--muted-foreground) / 0.3)",
            fill:
              i < t.rating ? "hsl(var(--primary))" : "transparent",
          }}
        />
      ))}
    </div>

    {/* Quote */}
    <div className="flex gap-3 flex-1">
      <Quote
        className="shrink-0 mt-1 w-4 h-4"
        style={{ color: "hsl(var(--primary) / 0.45)" }}
      />
      <p
        className="font-sans font-light text-foreground/90"
        style={{ fontSize: "0.92rem", lineHeight: 1.85 }}
      >
        {t.text}
      </p>
    </div>

    {/* Divider */}
    <span
      aria-hidden
      className="block my-6"
      style={{
        height: "1px",
        background:
          "linear-gradient(90deg, hsl(var(--primary) / 0.4), transparent)",
      }}
    />

    {/* Author */}
    <div className="flex items-center gap-3">
      <div
        className="w-10 h-10 rounded-full flex items-center justify-center font-display font-semibold"
        style={{
          background: "hsl(var(--primary) / 0.12)",
          border: "1px solid hsl(var(--primary) / 0.4)",
          color: "hsl(var(--primary))",
          fontSize: "0.85rem",
          letterSpacing: "0.04em",
        }}
      >
        {t.name.charAt(0)}
      </div>
      <div className="flex flex-col">
        <span
          className="font-display font-semibold text-foreground"
          style={{
            fontSize: "0.95rem",
            letterSpacing: "0.005em",
            lineHeight: 1.2,
          }}
        >
          {t.name}
        </span>
        <span
          className="font-sans uppercase text-muted-foreground mt-0.5"
          style={{ fontSize: "0.6rem", letterSpacing: "0.22em" }}
        >
          {t.role}
        </span>
      </div>
    </div>
  </article>
);

const TestimonialsSection = () => {
  // Duplicate so the marquee can translate -50% and loop seamlessly
  const reel = [...testimonials, ...testimonials];

  return (
    <section id="clientes" className="py-16 md:py-24 bg-background">
      <style>{`
        @keyframes te-marquee {
          from { transform: translate3d(0, 0, 0); }
          to { transform: translate3d(-50%, 0, 0); }
        }
        .te-marquee-track {
          animation: te-marquee 38s linear infinite;
          will-change: transform;
        }
        .te-marquee-mask:hover .te-marquee-track {
          animation-play-state: paused;
        }
        @media (prefers-reduced-motion: reduce) {
          .te-marquee-track { animation: none; }
        }
      `}</style>

      <div className="container mx-auto px-6 max-w-7xl">
        {/* Section header */}
        <div className="text-center mb-12">
          <span className="section-label">Testimonios</span>
          <h2
            className="font-display font-semibold text-foreground mt-3 mb-2"
            style={{
              fontSize: "clamp(1.7rem, 3vw, 2.4rem)",
              letterSpacing: "0.01em",
            }}
          >
            Nuestros Clientes
          </h2>
          <div className="gold-rule" />
          <p
            className="font-sans font-light text-muted-foreground mx-auto mt-5"
            style={{
              maxWidth: "640px",
              fontSize: "0.9rem",
              lineHeight: 1.8,
            }}
          >
            Resultados reales de alumnos que aplican estructura, análisis y
            gestión del riesgo dentro de True Edge.
          </p>
        </div>

        {/* Marquee — infinite smooth scroll */}
        <div
          className="te-marquee-mask relative overflow-hidden"
          style={{
            WebkitMaskImage:
              "linear-gradient(90deg, transparent 0, black 8%, black 92%, transparent 100%)",
            maskImage:
              "linear-gradient(90deg, transparent 0, black 8%, black 92%, transparent 100%)",
          }}
        >
          <div
            className="te-marquee-track flex gap-6 md:gap-8"
            style={{ width: "max-content" }}
          >
            {reel.map((t, i) => (
              <TestimonialCard key={`${t.id}-${i}`} t={t} />
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="mt-12 md:mt-14 text-center">
          <Button
            variant="cool"
            size="lg"
            onClick={() => scrollToTarget("services")}
            className="px-9 py-4 tracking-[0.22em] uppercase font-sans text-xs"
          >
            Unirme a True Edge
            <ArrowRight className="ml-2 w-4 h-4" />
          </Button>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
