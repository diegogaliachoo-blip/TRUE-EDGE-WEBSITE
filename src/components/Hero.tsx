import CandlestickBackground from "./CandlestickBackground";

const Hero = () => {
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
        </div>
      </div>

      {/* Gradient Overlay */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent z-10" />
    </section>;
};

export default Hero;
