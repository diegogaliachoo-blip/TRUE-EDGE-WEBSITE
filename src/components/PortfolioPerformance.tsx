import {
  CartesianGrid,
  Line,
  LineChart,
  ReferenceDot,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

type Point = { date: string; value: number };

const data: Point[] = [
  { date: "Jan 26", value: 1_000_000 },
  { date: "Feb 03", value: 1_046_404 },
  { date: "Feb 06", value: 1_084_825 },
  { date: "Feb 13", value: 1_105_525 },
  { date: "Feb 20", value: 1_127_762 },
  { date: "Feb 27", value: 1_192_411 },
  { date: "Feb 28", value: 1_092_678 },
];

type BestPosition = {
  ticker: string;
  type: string;
  catalyst: string;
  returnPct: string;
  pnl: string;
};

const bestPositions: BestPosition[] = [
  { ticker: "PCG", type: "CALL", catalyst: "Catalizador regulatorio", returnPct: "+464.5%", pnl: "+$46,404" },
  { ticker: "INTC", type: "CALL", catalyst: "Fundamental · Técnico", returnPct: "+336.9%", pnl: "+$33,606" },
  { ticker: "VZ", type: "CALL", catalyst: "Resultados", returnPct: "+272.1%", pnl: "+$27,199" },
  { ticker: "DUST", type: "CALL", catalyst: "Técnico", returnPct: "+146.9%", pnl: "+$14,675" },
  { ticker: "CZR", type: "CALL", catalyst: "Resultados", returnPct: "+112.5%", pnl: "+$11,222" },
];

type Metric = { label: string; value: string };

// 25 trades × $10,000 = $250,000 capital realmente arriesgado
// $92,678 / $250,000 = 37.07% return on risked capital
const metrics: Metric[] = [
  { label: "Return / Portfolio", value: "+9.27%" },
  { label: "Return / Risked", value: "+37.07%" },
  { label: "Win Rate", value: "60.0%" },
  { label: "Profit Factor", value: "1.93x" },
  { label: "Total P&L", value: "+$92,678" },
  { label: "Trades", value: "25" },
];

const fmtUsd = (n: number) =>
  `$${n.toLocaleString("en-US", { maximumFractionDigits: 0 })}`;

const fmtAxis = (n: number) =>
  `$${(n / 1_000_000).toLocaleString("en-US", { maximumFractionDigits: 2 })}M`;

const CustomTooltip = ({
  active,
  payload,
}: {
  active?: boolean;
  payload?: { value: number; payload: Point }[];
}) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-card border border-border rounded-md px-2.5 py-1.5 shadow-xl">
      <p className="text-foreground text-[11px] font-semibold mb-0.5">
        {payload[0].payload.date}
      </p>
      <p
        className="text-[11px] font-semibold"
        style={{ color: "hsl(var(--primary))" }}
      >
        Portfolio: {fmtUsd(payload[0].value)}
      </p>
    </div>
  );
};

const PortfolioPerformance = () => {
  const peakValue = Math.max(...data.map((d) => d.value));
  const peakPoint = data.find((d) => d.value === peakValue)!;

  return (
    <section className="py-7 md:py-10 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-7xl mx-auto">
          {/* Section header */}
          <div className="text-center mb-4 md:mb-5">
            <span className="section-label">Rendimiento</span>
            <h2
              className="font-display font-semibold text-foreground mt-1.5 mb-1.5"
              style={{
                fontSize: "clamp(1.25rem, 2vw, 1.7rem)",
                letterSpacing: "0.005em",
                lineHeight: 1.15,
              }}
            >
              Track Record — Febrero 2026
            </h2>
            <div className="gold-rule" style={{ margin: "0.3rem auto" }} />
            <p
              className="font-sans font-light text-muted-foreground max-w-2xl mx-auto mt-2"
              style={{ fontSize: "0.72rem", lineHeight: 1.55 }}
            >
              La estrategia de opciones de True Edge Capital generó un retorno
              mensual de{" "}
              <strong className="text-foreground font-medium">+9,27%</strong>{" "}
              sobre un portfolio modelo de $1.000.000. De ese capital, sólo se
              expusieron{" "}
              <strong className="text-foreground font-medium">$250.000</strong>{" "}
              (25 trades × $10.000), por lo que el retorno sobre el capital
              realmente arriesgado fue de{" "}
              <strong style={{ color: "hsl(var(--primary))" }}>+37,07%</strong>.
              Riesgo asimétrico: pérdida máxima por trade limitada a la prima
              pagada, upside potencial ilimitado.
              <br />
              <span className="block mt-2 text-muted-foreground/90">
                Este portfolio es{" "}
                <strong className="text-foreground font-medium">simulado</strong>{" "}
                y se publica para dar fe del trabajo realizado: nuestra cartera
                real y el sizing por trade son distintos. Tampoco se incluyen
                las operaciones 0DTE sobre SPY/SPX que ejecutamos
                internamente — su perfil de riesgo es muy elevado y la idea
                aquí es ofrecer una visión fiel y conservadora del proceso.
              </span>
            </p>
          </div>

          {/* Chart card */}
          <article
            className="relative bg-card border border-primary/30 rounded-sm p-3 md:p-5"
            style={{
              boxShadow: "0 0 60px -28px hsl(var(--primary) / 0.25)",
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

            <h3
              className="font-display font-semibold text-foreground mb-3 text-center"
              style={{
                fontSize: "clamp(0.85rem, 1.1vw, 0.95rem)",
                letterSpacing: "0.01em",
              }}
            >
              Crecimiento del Portfolio — Febrero 2026 (+9,27%)
            </h3>

            {/* Metric badges */}
            <div className="flex flex-wrap justify-center gap-1 md:gap-1.5 mb-3">
              {metrics.map((m) => (
                <div
                  key={m.label}
                  className="flex items-baseline gap-1.5 px-2 py-1 rounded-sm border border-border/60 bg-background/40"
                >
                  <span
                    className="font-sans uppercase"
                    style={{
                      fontSize: "0.5rem",
                      letterSpacing: "0.2em",
                      color: "hsl(var(--muted-foreground))",
                    }}
                  >
                    {m.label}
                  </span>
                  <span
                    className="font-display font-semibold"
                    style={{
                      fontSize: "0.66rem",
                      color: "hsl(var(--primary))",
                      letterSpacing: "0.01em",
                    }}
                  >
                    {m.value}
                  </span>
                </div>
              ))}
            </div>

            <div className="h-[200px] md:h-[240px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart
                  data={data}
                  margin={{ top: 10, right: 24, left: 40, bottom: 8 }}
                >
                  <CartesianGrid
                    strokeDasharray="3 3"
                    stroke="hsl(var(--border))"
                    opacity={0.3}
                  />
                  <XAxis
                    dataKey="date"
                    stroke="hsl(var(--muted-foreground))"
                    tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 11 }}
                  />
                  <YAxis
                    stroke="hsl(var(--muted-foreground))"
                    tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 11 }}
                    domain={[1_000_000, 1_200_000]}
                    ticks={[1_000_000, 1_050_000, 1_100_000, 1_150_000, 1_200_000]}
                    tickFormatter={fmtAxis}
                    label={{
                      value: "Portfolio ($)",
                      angle: -90,
                      position: "insideLeft",
                      fill: "hsl(var(--foreground))",
                      dx: -8,
                      fontSize: 11,
                    }}
                  />
                  <Tooltip
                    content={<CustomTooltip />}
                    cursor={{
                      stroke: "hsl(var(--primary) / 0.3)",
                      strokeDasharray: "3 3",
                    }}
                  />
                  <Line
                    type="monotone"
                    dataKey="value"
                    stroke="hsl(var(--primary))"
                    strokeWidth={2}
                    dot={{
                      r: 2.5,
                      stroke: "hsl(var(--primary))",
                      strokeWidth: 1,
                      fill: "hsl(var(--background))",
                    }}
                    activeDot={{
                      r: 4.5,
                      stroke: "hsl(var(--primary))",
                      fill: "hsl(var(--card))",
                    }}
                  />
                  <ReferenceDot
                    x={peakPoint.date}
                    y={peakValue}
                    r={4.5}
                    stroke="hsl(var(--primary))"
                    fill="hsl(var(--primary))"
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>

            <p
              className="text-muted-foreground text-center mt-2 px-2"
              style={{ fontSize: "0.65rem", lineHeight: 1.5 }}
            >
              La curva refleja el orden cronológico: alcanza el peak de{" "}
              <span className="text-foreground font-medium">$1.192.411</span>{" "}
              tras los grandes winners (PCG, INTC) y cierra el mes en{" "}
              <span style={{ color: "hsl(var(--primary))" }}>$1.092.678</span>{" "}
              al expirar las 10 perdedoras — pérdida limitada a la prima.
            </p>

            {/* Best Positions */}
            <div className="mt-4 md:mt-5">
              <div className="flex items-center gap-3 mb-2.5">
                <span className="section-label">Best Positions</span>
                <span
                  aria-hidden
                  className="flex-1 h-px"
                  style={{
                    background:
                      "linear-gradient(90deg, hsl(var(--primary) / 0.45), transparent)",
                  }}
                />
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2 md:gap-2.5">
                {bestPositions.map((p) => (
                  <div
                    key={p.ticker}
                    className="relative bg-background/40 border border-border/60 hover:border-primary/40 rounded-sm p-2.5 transition-colors"
                  >
                    <div className="flex items-baseline justify-between mb-1">
                      <span
                        className="font-display font-semibold text-foreground"
                        style={{
                          fontSize: "0.82rem",
                          letterSpacing: "0.02em",
                        }}
                      >
                        {p.ticker}
                      </span>
                      <span
                        className="font-sans uppercase"
                        style={{
                          fontSize: "0.48rem",
                          letterSpacing: "0.2em",
                          color: "hsl(var(--muted-foreground))",
                        }}
                      >
                        {p.type}
                      </span>
                    </div>
                    <span
                      aria-hidden
                      className="block mb-1.5"
                      style={{
                        width: "20px",
                        height: "1px",
                        background: "hsl(var(--primary) / 0.5)",
                      }}
                    />
                    <div className="flex flex-col gap-0.5">
                      <span
                        className="font-display font-semibold"
                        style={{
                          fontSize: "0.85rem",
                          color: "hsl(var(--primary))",
                          letterSpacing: "0.005em",
                        }}
                      >
                        {p.returnPct}
                      </span>
                      <span
                        className="font-sans"
                        style={{
                          fontSize: "0.6rem",
                          color: "hsl(var(--muted-foreground))",
                        }}
                      >
                        P&amp;L {p.pnl}
                      </span>
                      <span
                        className="font-sans uppercase mt-1.5"
                        style={{
                          fontSize: "0.5rem",
                          letterSpacing: "0.18em",
                          color: "hsl(var(--primary) / 0.85)",
                        }}
                      >
                        {p.catalyst}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <p
              className="text-muted-foreground text-center mt-3 italic px-3"
              style={{ fontSize: "0.6rem", lineHeight: 1.5 }}
            >
              *Resultados basados en portfolio modelo. Rentabilidades pasadas no
              garantizan resultados futuros. El trading con opciones implica
              riesgo significativo de pérdida.
            </p>
          </article>
        </div>
      </div>
    </section>
  );
};

export default PortfolioPerformance;
