import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { useLanguage } from '@/contexts/LanguageContext';

const PortfolioPerformance = () => {
  const { t, language } = useLanguage();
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
      return (
        <div className="bg-card border border-border rounded-lg p-3 shadow-xl">
          <p className="text-foreground font-semibold text-sm mb-1">{payload[0].payload.week}</p>
          <p className="text-primary font-semibold text-sm">Portfolio Value: ${payload[0].value.toLocaleString()}</p>
        </div>
      );
    }
    return null;
  };

  return (
    <section className="py-16 md:py-24 bg-background hidden md:block">
      <div className="container mx-auto px-4">
        <div className="max-w-7xl mx-auto">
          {/* Section header */}
          <div className="text-center mb-10">
            <span className="section-label">
              {language === 'es' ? 'Rendimiento' : 'Performance'}
            </span>
            <h2 className="text-3xl md:text-4xl font-display font-semibold text-foreground mt-3 mb-2">
              {t('portfolio.title')}
            </h2>
            <div className="gold-rule" />
            <p className="text-sm text-muted-foreground max-w-3xl mx-auto mt-4">
              {t('portfolio.subtitle')}
            </p>
          </div>

          {/* Chart */}
          <div className="bg-card border border-border/50 rounded-lg p-8">
            <h3 className="text-lg font-display font-semibold text-foreground mb-6 text-center">
              {t('portfolio.chartTitle')}
            </h3>
            <ResponsiveContainer width="100%" height={400}>
              <LineChart data={data} margin={{ top: 20, right: 30, left: 80, bottom: 20 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" opacity={0.3} />
                <XAxis dataKey="week" stroke="hsl(var(--muted-foreground))" tick={{ fill: 'hsl(var(--muted-foreground))' }} />
                <YAxis stroke="hsl(var(--muted-foreground))" tick={{ fill: 'hsl(var(--muted-foreground))' }} label={{ value: 'Portfolio Value ($)', angle: -90, position: 'insideLeft', fill: 'hsl(var(--foreground))', dx: -30 }} domain={[10000, 17080]} ticks={[10000, 17080]} />
                <Tooltip content={<CustomTooltip />} />
                <Line type="monotone" dataKey="value" stroke="hsl(var(--primary))" strokeWidth={2} dot={false} activeDot={{ r: 5 }} />
              </LineChart>
            </ResponsiveContainer>
            <p className="text-muted-foreground text-xs text-center mt-6 italic">
              *{t('portfolio.riskNote')}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PortfolioPerformance;
