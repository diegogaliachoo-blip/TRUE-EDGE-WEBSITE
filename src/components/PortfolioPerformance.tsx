import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { useLanguage } from '@/contexts/LanguageContext';

const PortfolioPerformance = () => {
  const { t } = useLanguage();
  const data = [
    { week: 'Oct 2', value: 10000 },
    { week: 'Oct 7', value: 11200 },
    { week: 'Oct 12', value: 13500 },
    { week: 'Oct 17', value: 15200 },
    { week: 'Oct 20', value: 16400 },
    { week: 'Oct 24', value: 17080 }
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
    <section className="py-16 bg-background hidden md:block">
      <div className="container mx-auto px-4">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="text-center mb-10">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
              {t('portfolio.title')}
            </h2>
            <p className="text-muted-foreground text-lg max-w-3xl mx-auto">
              {t('portfolio.subtitle')}
            </p>
          </div>

          {/* Chart Section */}
          <div className="bg-card/50 backdrop-blur-sm rounded-xl p-8 border border-primary/10 shadow-xl">
            <h3 className="text-2xl font-bold text-foreground mb-6 text-center">
              {t('portfolio.chartTitle')}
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
              *{t('portfolio.riskNote')}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PortfolioPerformance;
