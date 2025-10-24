import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, Sparkles } from "lucide-react";
import CandlestickBackground from "./CandlestickBackground";
const Hero = () => {
  const scrollToContact = () => {
    const element = document.querySelector("#contact");
    if (element) {
      element.scrollIntoView({
        behavior: "smooth",
        block: "start"
      });
    }
  };
  return <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <CandlestickBackground />
      
      <div className="relative z-10 container mx-auto px-6 text-center">
        <div className="max-w-4xl mx-auto space-y-8 animate-fade-in-up">
          <h1 className="text-5xl md:text-7xl font-serif font-bold text-foreground leading-tight">
            TRUE EDGE ACADEMY
          </h1>
          
          <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl leading-relaxed mx-[80px] my-[30px]">
            Unlock the power of smart money. Learn how to trade options like a pro, read unusual options flow, and stay ahead of the market with real-time signals and insights from our expert analysts. Join a community built for traders who want the edge.
          </p>
          
          
          <div className="flex flex-col gap-6 justify-center items-center pt-8">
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
      </div>

      {/* Gradient Overlay */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent z-10" />
    </section>;
};
export default Hero;