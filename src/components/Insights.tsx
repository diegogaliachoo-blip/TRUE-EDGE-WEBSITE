import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Calendar, ArrowRight } from "lucide-react";

const insights = [
  {
    id: 1,
    title: "Hedging with Options on Indexed and Leveraged ETFs",
    excerpt: "Understanding how to protect your portfolio using options strategies on ETFs. Learn the advanced techniques for risk management in volatile markets.",
    date: "2025-10-20",
    image: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=800&h=400&fit=crop",
  },
  {
    id: 2,
    title: "Unusual Options Activity: What Smart Money Knows",
    excerpt: "Detecting institutional flow and understanding what large players are positioning for. Follow the money to gain your trading edge.",
    date: "2025-10-18",
    image: "https://images.unsplash.com/photo-1642790106117-e829e14a795f?w=800&h=400&fit=crop",
  },
  {
    id: 3,
    title: "Options Chain Analysis: Reading Between the Lines",
    excerpt: "Master the art of analyzing the options chain to identify support, resistance, and potential market moves before they happen.",
    date: "2025-10-15",
    image: "https://images.unsplash.com/photo-1642543492249-4ae83e6a8b77?w=800&h=400&fit=crop",
  },
  {
    id: 4,
    title: "Volatility Trading Strategies for 2025",
    excerpt: "Navigate the current market environment with proven volatility strategies. Learn when to buy and when to sell premium.",
    date: "2025-10-12",
    image: "https://images.unsplash.com/photo-1590283603385-17ffb3a7f29f?w=800&h=400&fit=crop",
  },
  {
    id: 5,
    title: "Weekly Options Expiration: Maximizing Returns",
    excerpt: "How to leverage weekly options for strategic entries and exits. Time decay works in your favor when you know the patterns.",
    date: "2025-10-10",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=400&fit=crop",
  },
  {
    id: 6,
    title: "Risk Management in Options Trading",
    excerpt: "Essential principles of position sizing, stop losses, and portfolio protection. The foundation of consistent profitability.",
    date: "2025-10-08",
    image: "https://images.unsplash.com/photo-1639762681485-074b7f938ba0?w=800&h=400&fit=crop",
  },
];

const Insights = () => {
  return (
    <section id="insights" className="py-24 bg-gradient-insights">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="text-center mb-20 animate-fade-in">
          <h2 className="text-5xl md:text-6xl font-article font-bold text-foreground mb-6 tracking-tight">
            True Edge Insights
          </h2>
          <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Daily Market Analysis & Expert Trading Perspectives
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {insights.map((insight, index) => (
            <Card
              key={insight.id}
              className="bg-card/80 backdrop-blur-sm border-border/50 hover:border-accent/60 transition-all duration-500 hover:shadow-elegant group overflow-hidden"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <CardHeader className="p-0">
                <div className="relative overflow-hidden h-56">
                  <img
                    src={insight.image}
                    alt={insight.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent opacity-80" />
                </div>
              </CardHeader>
              
              <CardContent className="p-8 space-y-5">
                <div className="flex items-center text-muted-foreground text-sm tracking-wide uppercase">
                  <Calendar size={14} className="mr-2" />
                  {new Date(insight.date).toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'short',
                    day: 'numeric'
                  })}
                </div>
                
                <h3 className="text-2xl font-article font-bold text-foreground mb-4 leading-tight group-hover:text-accent transition-colors duration-300">
                  {insight.title}
                </h3>
                
                <p className="text-muted-foreground leading-relaxed text-base">
                  {insight.excerpt}
                </p>
              </CardContent>
              
              <CardFooter className="px-8 pb-8 pt-0">
                <Button
                  variant="ghost"
                  className="text-accent hover:text-accent/80 hover:bg-accent/10 p-0 font-medium group/btn transition-all duration-300"
                >
                  Read Article
                  <ArrowRight className="ml-2 h-4 w-4 group-hover/btn:translate-x-2 transition-transform duration-300" />
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Insights;
