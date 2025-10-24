import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const PortfolioPerformance = () => {
  const data = [
    {
      name: 'INBX 40C (Nov 10)',
      'Entry Premium': 11.10,
      'Current Value': 20.00,
      return: '+80.2%'
    },
    {
      name: 'CRML 10C (Feb 2026)',
      'Entry Premium': 1.10,
      'Current Value': 8.00,
      return: '+627.3%'
    }
  ];

  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      return (
        <div className="bg-card/90 backdrop-blur-sm border border-primary/20 rounded-lg p-4 shadow-xl">
          <p className="text-foreground font-semibold mb-2">{data.name}</p>
          <p className="text-primary">Entry Premium: ${data['Entry Premium']}</p>
          <p className="text-success">Current Value: ${data['Current Value']}</p>
          <p className="text-accent font-semibold mt-2">Return: {data.return}</p>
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
              Portfolio Performance — Limited Risk Strategy
            </h2>
            <p className="text-muted-foreground text-lg max-w-3xl mx-auto">
              These examples illustrate how option trades can generate high returns while the{' '}
              <span className="text-primary font-semibold">maximum risk is limited to the cost of the premium.</span>
            </p>
          </div>

          {/* Chart Section */}
          <div className="bg-card/50 backdrop-blur-sm rounded-xl p-8 border border-primary/10 shadow-xl">
            <h3 className="text-2xl font-bold text-foreground mb-6 text-center">
              Return Performance of Option Trades
            </h3>
            
            <ResponsiveContainer width="100%" height={400}>
              <BarChart
                data={data}
                margin={{ top: 20, right: 30, left: 20, bottom: 80 }}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" opacity={0.3} />
                <XAxis 
                  dataKey="name" 
                  stroke="hsl(var(--muted-foreground))"
                  angle={-15}
                  textAnchor="end"
                  height={100}
                  tick={{ fill: 'hsl(var(--muted-foreground))' }}
                />
                <YAxis 
                  stroke="hsl(var(--muted-foreground))"
                  tick={{ fill: 'hsl(var(--muted-foreground))' }}
                  label={{ value: 'Value ($)', angle: -90, position: 'insideLeft', fill: 'hsl(var(--foreground))' }}
                />
                <Tooltip content={<CustomTooltip />} />
                <Legend 
                  wrapperStyle={{ paddingTop: '20px' }}
                  iconType="rect"
                />
                <Bar 
                  dataKey="Entry Premium" 
                  fill="hsl(var(--primary))" 
                  radius={[8, 8, 0, 0]}
                  opacity={0.8}
                />
                <Bar 
                  dataKey="Current Value" 
                  fill="hsl(var(--success))" 
                  radius={[8, 8, 0, 0]}
                  opacity={0.8}
                />
              </BarChart>
            </ResponsiveContainer>

            <p className="text-muted-foreground text-sm text-center mt-8 italic">
              *Each trade's downside is strictly limited to the premium paid — the cost shown in blue.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PortfolioPerformance;
