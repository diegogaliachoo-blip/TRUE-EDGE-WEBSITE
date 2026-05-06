import { ArrowRight } from "lucide-react";
import { Button } from "./ui/button";
import { useLanguage } from "@/contexts/LanguageContext";

import discordSpx from "@/assets/discord-spx-iron-condor.png";

const DISCORD_LINK = "https://discord.gg/gBEMzChrAa";

const strategies = [
  { es: "Opciones sobre índices — SPY / SPX 0DTE y semanales", en: "Index options — SPY / SPX 0DTE and weeklies" },
  { es: "Estrategias multi-leg — Iron Condor, Butterfly, Straddle", en: "Multi-leg strategies — Iron Condor, Butterfly, Straddle" },
  { es: "Lectura de flujo institucional y dark pools", en: "Institutional flow and dark pool reading" },
  { es: "Operativas especulativas en biofarma con catalizador", en: "Speculative biopharma trades with catalyst" },
  { es: "Análisis macro aplicado a selección de sectores", en: "Macro analysis applied to sector selection" },
  { es: "Rupturas estructurales y compresión de rango", en: "Structural breakouts and range compression" },
];

const trades = [
  {
    ticker: "INBX",
    name: "Inhibrx Biosciences",
    type: { es: "Call Options — Especulativa Biopharma", en: "Call Options — Speculative Biopharma" },
    result: "+360%",
    dateEs: "Nov 2024",
    dateEn: "Nov 2024",
    methodEs: "Detección de bloque inusual de $323K en calls $40 un día antes de decisión de la FDA, con acción cotizando a $27. Flujo concentrado en vencimiento próximo al catalizador — señal de información asimétrica.",
    methodEn: "Detection of an unusual $323K block in $40 calls one day before an FDA decision, with the stock trading at $27. Flow concentrated in the expiration closest to the catalyst — asymmetric information signal.",
    outcomeEs: "La acción se disparó más del 100% al día siguiente, cerrando en $57.29 tras resultados positivos del ensayo para Ozekibart. La prima de la opción 40C subió +78.6%; strikes más alejados alcanzaron retornos superiores al +500%.",
    outcomeEn: "The stock surged over 100% the next day, closing at $57.29 following positive trial results for Ozekibart. The 40C premium rose +78.6%; further strikes reached returns above +500%.",
  },
  {
    ticker: "CRML",
    name: "Critical Metals Corp",
    type: { es: "Call Options — Movimiento Estructural", en: "Call Options — Structural Move" },
    result: "+344%",
    dateEs: "Oct 2024",
    dateEn: "Oct 2024",
    methodEs: "Identificación de posición institucional de $233K, strike $10, vencimiento febrero 2026 — un 30% fuera del dinero. Apuesta de largo plazo con alta convicción sobre un catalizador político en metales estratégicos.",
    methodEn: "Identification of a $233K institutional position, $10 strike, February 2026 expiry — 30% out of the money. Long-term high-conviction bet on a political catalyst in strategic metals.",
    outcomeEs: "El 13 de octubre, la administración Trump anunció una inversión en metales estratégicos. La acción cerró en $29. Posición cerrada al día siguiente con premium de $8.00, retorno del +344% sobre las primas.",
    outcomeEn: "On October 13th, the Trump administration announced an investment in strategic metals. The stock closed at $29. Position closed the following day at $8.00 premium, +344% return on premiums.",
  },
];

const OurWork = () => {
  const { language } = useLanguage();
  const es = language === "es";

  return (
    <section id="our-work" className="bg-background py-28 md:py-36">
      <div className="container mx-auto px-6 max-w-7xl">

        {/* Header */}
        <div className="text-center mb-20">
          <span className="section-label">{es ? "Operativas Documentadas" : "Documented Trades"}</span>
          <h2
            className="font-display font-semibold text-foreground mt-3 mb-4"
            style={{ fontSize: "clamp(1.6rem, 3vw, 2.4rem)", letterSpacing: "0.01em" }}
          >
            {es ? "Análisis técnico ejecutado en tiempo real" : "Technical analysis executed in real time"}
          </h2>
          <div className="gold-rule mb-6" />
          <p
            className="font-sans font-light text-muted-foreground mx-auto"
            style={{ maxWidth: "540px", fontSize: "0.875rem", lineHeight: 1.8 }}
          >
            {es
              ? "Cada operativa se comparte con la comunidad antes de la entrada, con la tesis y el nivel de riesgo definidos. Lo que ves no es backtesting — es historial documentado."
              : "Every trade is shared with the community before entry, with the thesis and risk level defined. What you see is not backtesting — it is documented history."}
          </p>
        </div>

        {/* Main grid: trades (left, 60%) + sidebar (right, 40%) */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-0 border border-border/40 rounded-sm mb-16">

          {/* Trade breakdowns */}
          <div className="lg:col-span-3 divide-y divide-border/40">
            {trades.map((trade, i) => (
              <div key={i} className="p-8 md:p-10">
                {/* Ticker + result */}
                <div className="flex items-start justify-between gap-4 mb-5">
                  <div>
                    <div className="flex items-baseline gap-3 mb-1">
                      <span
                        className="font-mono font-semibold text-foreground"
                        style={{ fontSize: "1rem", letterSpacing: "0.08em" }}
                      >
                        {trade.ticker}
                      </span>
                      <span
                        className="font-sans font-light text-muted-foreground"
                        style={{ fontSize: "0.75rem" }}
                      >
                        {trade.name}
                      </span>
                    </div>
                    <span
                      className="font-sans text-muted-foreground"
                      style={{ fontSize: "0.7rem", letterSpacing: "0.1em" }}
                    >
                      {es ? trade.type.es : trade.type.en} · {es ? trade.dateEs : trade.dateEn}
                    </span>
                  </div>

                  {/* Result — editorial, not neon */}
                  <span
                    className="font-display font-semibold text-primary shrink-0"
                    style={{ fontSize: "1.5rem", letterSpacing: "-0.01em" }}
                  >
                    {trade.result}
                  </span>
                </div>

                {/* Accent */}
                <div className="w-12 h-px bg-primary/30 mb-5" />

                {/* Outcome */}
                <div>
                  <span
                    className="font-sans uppercase text-muted-foreground/50 block mb-1.5"
                    style={{ fontSize: "0.6rem", letterSpacing: "0.2em" }}
                  >
                    {es ? "Resultado" : "Outcome"}
                  </span>
                  <p
                    className="font-sans font-light text-muted-foreground"
                    style={{ fontSize: "0.8rem", lineHeight: 1.8 }}
                  >
                    {es ? trade.outcomeEs : trade.outcomeEn}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Sidebar: strategies + screenshot */}
          <div className="lg:col-span-2 border-t lg:border-t-0 lg:border-l border-border/40 flex flex-col">

            {/* Strategy list */}
            <div className="p-8 md:p-10 flex-1">
              <span
                className="font-sans uppercase text-muted-foreground/50 block mb-6"
                style={{ fontSize: "0.6rem", letterSpacing: "0.2em" }}
              >
                {es ? "Áreas de operativa activa" : "Active trading areas"}
              </span>
              <ul className="space-y-4">
                {strategies.map((s, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <span className="text-primary/40 mt-0.5 shrink-0" style={{ fontSize: "0.6rem" }}>—</span>
                    <span
                      className="font-sans font-light text-muted-foreground"
                      style={{ fontSize: "0.8rem", lineHeight: 1.6 }}
                    >
                      {es ? s.es : s.en}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Single real screenshot as evidence */}
            <div className="border-t border-border/40">
              <img
                src={discordSpx}
                alt="SPX Iron Condor — True Edge Community"
                className="w-full object-cover opacity-80"
                style={{ maxHeight: "180px", objectPosition: "top" }}
              />
              <div className="px-6 py-3 bg-card/30">
                <span
                  className="font-sans text-muted-foreground/50"
                  style={{ fontSize: "0.65rem", letterSpacing: "0.08em" }}
                >
                  {es ? "Señal compartida en canal de Discord · SPX Iron Condor" : "Signal shared in Discord channel · SPX Iron Condor"}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Single CTA */}
        <div className="flex flex-col items-center gap-3">
          <a href={DISCORD_LINK} target="_blank" rel="noopener noreferrer">
            <Button
              variant="cool"
              className="px-10 py-4 text-xs tracking-[0.2em] uppercase font-sans font-medium"
            >
              {es ? "Acceder a las Operativas en Vivo" : "Access Live Trades"}
              <ArrowRight className="ml-2 w-3.5 h-3.5" />
            </Button>
          </a>
          <span
            className="font-sans text-muted-foreground/50"
            style={{ fontSize: "0.7rem", letterSpacing: "0.1em" }}
          >
            {es ? "Canal profesional · Discord · Acceso gratuito durante el lanzamiento" : "Professional channel · Discord · Free access during launch"}
          </span>
        </div>

      </div>
    </section>
  );
};

export default OurWork;
