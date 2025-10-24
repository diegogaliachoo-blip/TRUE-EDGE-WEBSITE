import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { TrendingUp, Target, BookOpen, Users, ArrowRight, Sparkles } from "lucide-react";
const features = [{
  icon: TrendingUp,
  title: "Master Options Trading",
  description: "We'll teach you how options truly work — breaking down every element from strike prices and expirations to volatility and the Greeks (Delta, Gamma, Theta, Vega, and Rho). You'll learn how these parameters interact and how to apply the right strategy for the right market — whether you're trading during bullish, bearish, or flat conditions. Our approach focuses on building the skill set to win consistently, adapting your tactics as the market environment evolves."
}, {
  icon: Target,
  title: "Daily Signals",
  description: "Gain access to daily trade ideas and insights shared directly by our analysts. We identify unusual options flow and institutional positioning so you can trade with clarity and conviction. Each signal includes a precise entry point, stop-loss level, and a full trade thesis explaining the reasoning behind the setup — so you don't just follow trades, you understand them."
}, {
  icon: BookOpen,
  title: "Read Unusual Flow",
  description: "We'll provide you with the parameters, filters, and frameworks to spot the most profitable trades for your portfolio. Learn how to adapt your strategies to different market contexts — earnings days, flat markets, and momentum-driven sessions — so you can stay ahead in every condition."
}, {
  icon: Users,
  title: "Community Intelligence",
  description: "Join a community built around institutional insight and macro awareness. We understand that the market is driven by macro context, which is why we provide weekly macro briefings, live webinars, and an in-depth newsletter to keep our members informed and ahead of the curve. Stay connected, educated, and prepared — no matter what the market brings."
}];
const Academy = () => {
  const scrollToContact = () => {
    const element = document.querySelector("#contact");
    if (element) {
      element.scrollIntoView({
        behavior: "smooth",
        block: "start"
      });
    }
  };
  
  return <section id="academy" className="py-24 bg-gradient-to-b from-card/30 to-background">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-5xl md:text-7xl font-display font-bold text-foreground mb-4 py-0 mx-0 px-0">
            Educational Services
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl leading-relaxed mx-[350px]">
            Learn to Master Options Trading
          </p>
        </div>

        <div className="max-w-4xl mx-auto mb-16">
          <Card className="bg-gradient-card border-primary/30 shadow-glow">
            <CardContent className="p-8 md:p-12">
              <p className="text-lg text-foreground/90 leading-relaxed">
                True Edge Academy is a place where you'll learn to master options trading — one of the most 
                powerful financial derivatives that allows us to multiply our profits. Our analysts share daily 
                signals through our Discord channel, identifying unusual volumes in the options chain.
              </p>
              <p className="text-lg text-foreground/90 leading-relaxed mt-4">
                Joining our community gives you the <span className="text-primary font-semibold">real edge</span> — 
                understanding where institutions are positioning themselves and what they know that others don't.
              </p>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {features.map((feature, index) => <Card key={index} className="bg-card border-border hover:border-primary/50 transition-all duration-300 hover:shadow-glow group" style={{
          animationDelay: `${index * 0.1}s`
        }}>
              <CardContent className="p-8">
                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0">
                    <div className="p-3 bg-primary/10 rounded-lg group-hover:bg-primary/20 transition-colors">
                      <feature.icon className="h-8 w-8 text-primary" />
                    </div>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-display font-semibold text-foreground mb-3">
                      {feature.title}
                    </h3>
                    <p className="text-muted-foreground leading-relaxed">
                      {feature.description}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>)}
        </div>

        <div className="flex flex-col gap-6 justify-center items-center pt-16">
          <Badge className="bg-primary/20 text-primary border-primary/50 px-6 py-3 text-base md:text-lg animate-pulse">
            <Sparkles className="w-5 h-5 mr-2" />
            50% OFF Inauguration Special - Limited Time Only!
          </Badge>
          
          <Button onClick={scrollToContact} size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-6 text-lg group shadow-glow animate-glow">
            Join Now
            <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
          </Button>
        </div>
      </div>
    </section>;
};
export default Academy;