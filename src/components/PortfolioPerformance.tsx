import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const PortfolioPerformance = () => {
  const data = [
    { week: 'Oct 2', value: 10000 },
    { week: 'Oct 7', value: 11200 },
    { week: 'Oct 12', value: 13500 },
    { week: 'Oct 17', value: 15200 },
    { week: 'Oct 20', value: 16400 },
    { week: 'October 24, 2025', value: 17080 }
  ];

  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      const value = payload[0].value;
      return (
        <div className="bg-card/90 backdrop-blur-sm border border-primary/20 rounded-lg p-4 shadow-xl">
          <p className="text-foreground font-semibold mb-2">{payload[0].payload.week}</p>
          <p className="text-primary font-semibold">Portfolio Value: ${value.toLocaleString()}</p>
        </div>
      );
    }
    return null;
  };

  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
              Portfolio Growth — October Trades
            </h2>
            <p className="text-muted-foreground text-lg max-w-3xl mx-auto mb-6">
              Our portfolio consisted of <strong>10 CRML Feb 2026 calls</strong> purchased at $1.80 
              (based on anticipated Trump administration investment in critical metals) 
              and <strong>1 INBX Nov 10 call</strong> at $11.10, for a total risk (premium) of <strong>$2,920</strong>.
            </p>
            <p className="text-muted-foreground text-lg max-w-3xl mx-auto">
              The portfolio started at <strong>$10,000</strong> and has appreciated to <strong className="text-primary">$17,080</strong>, 
              reflecting a <strong className="text-success">+242.5% ROI</strong> based on the premium paid. 
              This demonstrates how defined-risk option strategies can yield exponential gains — 
              <span className="text-primary font-semibold"> only risk = the $2,920 premium (the rest is pure upside).</span>
            </p>
          </div>

          {/* Chart Section */}
          <div className="bg-card/50 backdrop-blur-sm rounded-xl p-8 border border-primary/10 shadow-xl">
            <h3 className="text-2xl font-bold text-foreground mb-6 text-center">
              Defined-Risk Portfolio Growth: $10,000 → $17,080 (+242.5% ROI)
            </h3>
            
            <ResponsiveContainer width="100%" height={400}>
              <LineChart
                data={data}
                margin={{ top: 20, right: 30, left: 80, bottom: 20 }}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" opacity={0.3} />
                <XAxis 
                  dataKey="week" 
                  stroke="hsl(var(--muted-foreground))"
                  tick={{ fill: 'hsl(var(--muted-foreground))' }}
                />
                <YAxis 
                  stroke="hsl(var(--muted-foreground))"
                  tick={{ fill: 'hsl(var(--muted-foreground))' }}
                  label={{ value: 'Portfolio Value ($)', angle: -90, position: 'insideLeft', fill: 'hsl(var(--foreground))', dx: -30 }}
                  domain={[10000, 17080]}
                  ticks={[10000, 17080]}
                />
                <Tooltip content={<CustomTooltip />} />
                <Line 
                  type="monotone"
                  dataKey="value" 
                  stroke="hsl(var(--primary))" 
                  strokeWidth={3}
                  dot={false}
                  activeDot={{ r: 7 }}
                  fill="hsl(var(--primary) / 0.1)"
                />
              </LineChart>
            </ResponsiveContainer>

            <p className="text-muted-foreground text-sm text-center mt-8 italic">
              *The downside risk was strictly limited to the initial premium of $2,920 — while upside potential remained unlimited.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PortfolioPerformance;
