import { useNavigate } from "react-router-dom";
import { useLanguage } from "@/contexts/LanguageContext";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const pillars = [
  {
    num: "01",
    titleEs: "Flujo Institucional",
    titleEn: "Institutional Flow",
    bodyEs: "Interpretación de la cadena de opciones para identificar el posicionamiento de grandes actores antes de movimientos de precio. Order flow, dark pools y bloques de volumen inusual.",
    bodyEn: "Options chain interpretation to identify large-player positioning ahead of price moves. Order flow, dark pools, and unusual volume blocks.",
  },
  {
    num: "02",
    titleEs: "Estructura de Opciones",
    titleEn: "Options Structure",
    bodyEs: "Construcción y gestión de estrategias multi-leg: Iron Condor, Butterfly, Straddle, Vertical Spreads. Griegas aplicadas al contexto real de mercado, no teoría aislada.",
    bodyEn: "Multi-leg strategy construction and management: Iron Condor, Butterfly, Straddle, Vertical Spreads. Greeks applied to real market context, not isolated theory.",
  },
  {
    num: "03",
    titleEs: "Análisis Macro",
    titleEn: "Macro Analysis",
    bodyEs: "Lectura del ciclo económico, política monetaria y correlaciones entre activos como input para la selección de setups con mayor probabilidad estructural.",
    bodyEn: "Economic cycle reading, monetary policy, and cross-asset correlations as input for structurally higher-probability setups.",
  },
  {
    num: "04",
    titleEs: "Operativa en Vivo",
    titleEn: "Live Trading",
    bodyEs: "Acceso a las operativas activas del equipo durante la sesión. Cada entrada se justifica técnicamente antes de ejecutarse y se comparte en tiempo real con la comunidad.",
    bodyEn: "Access to the team's active trades during the session. Every entry is technically justified before execution and shared in real time with the community.",
  },
];

const Academy = () => {
  const { language } = useLanguage();
  const navigate = useNavigate();
  const es = language === "es";

  return (
    <section id="academy" className="bg-background py-28 md:py-36">
      <div className="container mx-auto px-6 max-w-7xl">

        {/* Header */}
        <div className="text-center mb-20">
          <span className="section-label">{es ? "Metodología" : "Methodology"}</span>
          <h2
            className="font-display font-semibold text-foreground mt-3 mb-4"
            style={{ fontSize: "clamp(1.6rem, 3vw, 2.4rem)", letterSpacing: "0.01em" }}
          >
            {es ? "Conocimiento con estructura profesional" : "Knowledge with professional structure"}
          </h2>
          <div className="gold-rule mb-6" />
          <p
            className="font-sans font-light text-muted-foreground mx-auto"
            style={{ maxWidth: "560px", fontSize: "0.875rem", lineHeight: 1.8 }}
          >
            {es
              ? "No enseñamos técnicas aisladas. Construimos el marco analítico con el que operan los participantes institucionales: flujo de opciones, análisis macro, estructura de mercado y ejecución con criterio."
              : "We don't teach isolated techniques. We build the analytical framework used by institutional participants: options flow, macro analysis, market structure, and disciplined execution."}
          </p>
        </div>

        {/* 4-column pillars — no images, no icons */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-0 border border-border/40 rounded-sm mb-20">
          {pillars.map((p, i) => (
            <div
              key={p.num}
              className={`relative p-8 md:p-10 flex flex-col gap-4
                ${i < pillars.length - 1 ? "border-b lg:border-b-0 lg:border-r border-border/40" : ""}
                group hover:bg-card/50 transition-colors duration-300`}
            >
              {/* Number */}
              <span
                className="font-sans text-primary/60"
                style={{ fontSize: "0.65rem", letterSpacing: "0.25em" }}
              >
                {p.num}
              </span>

              {/* Title */}
              <h3
                className="font-display font-semibold text-foreground"
                style={{ fontSize: "0.95rem", letterSpacing: "0.03em" }}
              >
                {es ? p.titleEs : p.titleEn}
              </h3>

              {/* Accent line */}
              <div
                className="w-8 h-px bg-primary/40 transition-all duration-300 group-hover:w-16 group-hover:bg-primary/70"
              />

              {/* Body */}
              <p
                className="font-sans font-light text-muted-foreground"
                style={{ fontSize: "0.8rem", lineHeight: 1.85 }}
              >
                {es ? p.bodyEs : p.bodyEn}
              </p>
            </div>
          ))}
        </div>

        {/* Single CTA */}
        <div className="flex justify-center">
          <Button
            variant="cool"
            onClick={() => navigate("/services")}
            className="px-10 py-4 text-xs tracking-[0.2em] uppercase font-sans font-medium"
          >
            {es ? "Acceder a la Comunidad" : "Access the Community"}
            <ArrowRight className="ml-2 w-3.5 h-3.5" />
          </Button>
        </div>

      </div>
    </section>
  );
};

export default Academy;
