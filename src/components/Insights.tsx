import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Calendar, ArrowRight } from "lucide-react";
import { useNavigate } from "react-router-dom";

const insights = [
  {
    id: 1,
    title: "What Are Options? Understanding Call and Put Contracts in Trading",
    excerpt: "A complete introduction to options, explaining how Call and Put contracts work and how traders use them to speculate or hedge in financial markets.",
    date: "2025-10-29",
    image: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=800&h=400&fit=crop",
  },
  {
    id: 2,
    title: "The Greeks: Mastering Risk and Sensitivity in Options Trading",
    excerpt: "Discover how Delta, Gamma, Theta, Vega, and Rho define your option's behavior — and how professionals use them to control risk and timing.",
    date: "2025-10-29",
    image: "https://images.unsplash.com/photo-1642790106117-e829e14a795f?w=800&h=400&fit=crop",
  },
  {
    id: 3,
    title: "Building an Edge: Core Options Strategies Every Trader Should Know",
    excerpt: "Explore the most effective options strategies — from covered calls to iron condors — and learn when to apply each for maximum advantage.",
    date: "2025-10-29",
    image: "https://images.unsplash.com/photo-1642543492249-4ae83e6a8b77?w=800&h=400&fit=crop",
  },
  {
    id: 4,
    title: "Decoding Unusual Options Flow: Inside True Edge Academy's Analytical Approach",
    excerpt: "Understand how to identify real institutional activity in the options market and filter out noise to uncover high-confidence trading signals.",
    date: "2025-10-29",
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
  const navigate = useNavigate();
  
  return (
    <section id="insights" className="py-24 bg-gradient-to-b from-background to-card/30">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-display font-bold text-foreground mb-4">
            True Edge Insights
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Daily Market Analysis & Expert Trading Perspectives
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {insights.map((insight, index) => (
            <Card
              key={insight.id}
              onClick={() => navigate(`/article/${insight.id}`)}
              className="bg-card border-border hover:border-primary/50 transition-all duration-300 hover:shadow-glow group overflow-hidden cursor-pointer"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <CardHeader className="p-0">
                <div className="relative overflow-hidden h-48">
                  <img
                    src={insight.image}
                    alt={insight.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-card to-transparent opacity-60" />
                </div>
              </CardHeader>
              
              <CardContent className="p-6">
                <div className="flex items-center text-muted-foreground text-sm mb-3">
                  <Calendar size={14} className="mr-2" />
                  {new Date(insight.date).toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric'
                  })}
                </div>
                
                <h3 className="text-xl font-display font-semibold text-foreground mb-3 group-hover:text-primary transition-colors">
                  {insight.title}
                </h3>
                
                <p className="text-muted-foreground leading-relaxed">
                  {insight.excerpt}
                </p>
              </CardContent>
              
              <CardFooter className="px-6 pb-6">
                <Button
                  variant="ghost"
                  onClick={() => navigate(`/article/${insight.id}`)}
                  className="text-primary hover:text-primary/80 hover:bg-primary/10 p-0 group/btn"
                >
                  Read More
                  <ArrowRight className="ml-2 h-4 w-4 group-hover/btn:translate-x-1 transition-transform" />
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
