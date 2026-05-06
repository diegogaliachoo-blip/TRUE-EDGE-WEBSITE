import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowDown, Mail, PlayCircle } from "lucide-react";

const scrollTo = (id: string) =>
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });

type Pillar = {
  num: string;
  title: string;
  body: string;
};

type Catalyst = {
  label: string;
  body: string;
};

const pillars: Pillar[] = [
  {
    num: "01",
    title: "Fundamentales",
    body: "Analizamos el activo, el sector y los eventos que pueden generar un cambio relevante en las expectativas del mercado. Entender el contexto es el primer filtro.",
  },
  {
    num: "02",
    title: "Técnico",
    body: "Evaluamos estructura de precio, niveles clave, volatilidad y comportamiento del mercado para identificar zonas donde puede producirse movimiento.",
  },
  {
    num: "03",
    title: "Posicionamiento",
    body: "Estudiamos volumen inusual, strikes, vencimientos y concentración de flujo para detectar actividad relevante en el mercado.",
  },
];

const catalysts: Catalyst[] = [
  {
    label: "Earnings",
    body: "Durante los periodos de resultados aparecen volúmenes inusuales en opciones, especialmente en determinadas expiraciones. Analizamos si responden a cobertura, especulación o a una señal con valor informativo.",
  },
  {
    label: "FDA / Biopharma",
    body: "Las biofarmacéuticas generan movimientos abruptos alrededor de aprobaciones regulatorias y noticias clínicas. La actividad en opciones puede anticipar cambios en el precio.",
  },
  {
    label: "M&A",
    body: "Las fusiones y adquisiciones suelen venir acompañadas de spikes de volumen en derivados. Evaluamos si el flujo está alineado con posibles movimientos corporativos.",
  },
  {
    label: "Volumen institucional",
    body: "El mercado de opciones sobre acciones mueve cientos de miles de millones diarios en valor nocional. Cada sesión puede dejar señales relevantes si se filtra correctamente el flujo.",
  },
];

const HowWeOperate = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const [showRibbon, setShowRibbon] = useState(false);

  useEffect(() => {
    const node = sectionRef.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      ([entry]) => setShowRibbon(entry.isIntersecting),
      { threshold: 0.15 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <>
    <section
      id="como-operamos"
      ref={sectionRef}
      className="bg-background py-10 md:py-14"
    >
      <div className="container mx-auto px-6 max-w-7xl">
        {/* Header */}
        <div className="text-center mb-7 md:mb-9">
          <span className="section-label">Metodología</span>
          <h2
            className="font-display font-semibold text-foreground mt-2 mb-2"
            style={{
              fontSize: "clamp(1.5rem, 2.6vw, 2.1rem)",
              letterSpacing: "0.01em",
              lineHeight: 1.15,
            }}
          >
            Cómo Operamos
          </h2>
          <div className="gold-rule" style={{ margin: "0.5rem auto" }} />
          <p
            className="font-sans font-light text-muted-foreground mx-auto mt-3"
            style={{
              maxWidth: "620px",
              fontSize: "0.85rem",
              lineHeight: 1.65,
            }}
          >
            Un proceso estructurado que va desde el análisis del contexto hasta
            la identificación de posicionamiento institucional en opciones.
          </p>
        </div>

        {/* Pillar cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-5 items-stretch">
          {pillars.map((pillar) => (
            <article
              key={pillar.num}
              className="relative flex flex-col h-full bg-card border border-border/50 hover:border-primary/30 rounded-sm overflow-hidden transition-colors duration-300"
            >
              <div className="px-6 pt-5 md:pt-6 pb-1">
                <span
                  className="inline-block text-[10px] tracking-[0.22em] uppercase font-sans px-2.5 py-1 rounded-sm mb-3"
                  style={{
                    color: "hsl(var(--primary))",
                    background: "hsl(var(--background) / 0.6)",
                    border: "1px solid hsl(var(--primary) / 0.35)",
                  }}
                >
                  {pillar.num}
                </span>

                <h3
                  className="font-display font-semibold text-foreground"
                  style={{
                    fontSize: "clamp(1.2rem, 1.7vw, 1.5rem)",
                    letterSpacing: "0.005em",
                    lineHeight: 1.15,
                  }}
                >
                  {pillar.title}
                </h3>

                <span
                  aria-hidden
                  className="block mt-3"
                  style={{
                    width: "40px",
                    height: "1px",
                    background:
                      "linear-gradient(90deg, hsl(var(--primary) / 0.6), transparent)",
                  }}
                />
              </div>

              <div className="flex flex-col flex-1 px-6 pt-3 pb-5 md:pb-6">
                <p
                  className="font-sans font-light text-muted-foreground"
                  style={{ fontSize: "0.78rem", lineHeight: 1.65 }}
                >
                  {pillar.body}
                </p>
              </div>
            </article>
          ))}
        </div>

        {/* Catalizadores — elevated horizontal card */}
        <article
          className="relative mt-7 md:mt-9 bg-card border border-primary/30 rounded-sm p-5 md:p-7 lg:p-9"
          style={{
            boxShadow: "0 0 60px -25px hsl(var(--primary) / 0.25)",
          }}
        >
          <span
            aria-hidden
            className="absolute inset-x-0 top-0 h-px"
            style={{
              background:
                "linear-gradient(90deg, transparent, hsl(var(--primary)), transparent)",
            }}
          />

          <div className="text-center mb-5 md:mb-7">
            <span className="section-label">Catalizadores</span>
            <h3
              className="font-display font-semibold text-foreground mt-2 mb-1"
              style={{
                fontSize: "clamp(1.2rem, 2.1vw, 1.65rem)",
                letterSpacing: "0.005em",
                lineHeight: 1.2,
              }}
            >
              Dónde aparecen las oportunidades
            </h3>
            <div className="gold-rule" style={{ margin: "0.45rem auto" }} />
            <p
              className="font-sans font-light text-muted-foreground mx-auto mt-2"
              style={{
                maxWidth: "560px",
                fontSize: "0.8rem",
                lineHeight: 1.55,
              }}
            >
              Los movimientos más relevantes suelen estar ligados a eventos que
              cambian las expectativas del mercado.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 lg:gap-x-12 gap-y-4 md:gap-y-5">
            {catalysts.map((c) => (
              <div key={c.label} className="flex flex-col">
                <span
                  className="font-sans uppercase"
                  style={{
                    fontSize: "0.65rem",
                    letterSpacing: "0.25em",
                    color: "hsl(var(--primary))",
                  }}
                >
                  {c.label}
                </span>
                <span
                  aria-hidden
                  className="block mt-2 mb-2.5"
                  style={{
                    width: "28px",
                    height: "1px",
                    background: "hsl(var(--primary) / 0.5)",
                  }}
                />
                <p
                  className="font-sans font-light text-muted-foreground"
                  style={{ fontSize: "0.78rem", lineHeight: 1.6 }}
                >
                  {c.body}
                </p>
              </div>
            ))}
          </div>
        </article>

        {/* Videos CTA */}
        <div className="mt-6 md:mt-8 text-center">
          <Link to="/video-analisis">
            <Button
              variant="cool"
              className="px-7 py-3 tracking-[0.22em] uppercase font-sans text-[11px]"
            >
              <PlayCircle className="mr-2 w-4 h-4" />
              Videos de nuestros análisis
            </Button>
          </Link>
        </div>
      </div>
    </section>

    {/* Newsletter ribbon — sticks to right edge while in this section */}
    <button
      type="button"
      onClick={() => scrollTo("contact")}
      aria-label="Únete a nuestra newsletter"
      className={`hidden lg:flex fixed right-0 top-1/2 -translate-y-1/2 z-40 group transition-all duration-500 ease-out ${
        showRibbon
          ? "translate-x-0 opacity-100 pointer-events-auto"
          : "translate-x-full opacity-0 pointer-events-none"
      }`}
    >
      <span
        className="flex flex-col items-center gap-3 px-3 py-5 bg-card border border-r-0 border-primary/40 rounded-l-md group-hover:border-primary/70 group-hover:bg-primary/10 transition-colors"
        style={{ boxShadow: "0 0 28px -10px hsl(var(--primary) / 0.45)" }}
      >
        <Mail className="w-4 h-4" style={{ color: "hsl(var(--primary))" }} />
        <span
          className="font-sans uppercase"
          style={{
            writingMode: "vertical-rl",
            transform: "rotate(180deg)",
            fontSize: "0.65rem",
            letterSpacing: "0.3em",
            color: "hsl(var(--primary))",
          }}
        >
          Únete a la newsletter
        </span>
        <ArrowDown
          className="w-3 h-3 transition-transform duration-300 group-hover:translate-y-0.5"
          style={{ color: "hsl(var(--primary))" }}
        />
      </span>
    </button>
    </>
  );
};

export default HowWeOperate;
