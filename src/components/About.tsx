import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Linkedin, Instagram, Twitter } from "lucide-react";

const About = () => {
  return (
    <section id="about" className="py-24 bg-gradient-to-b from-background to-card/30">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-display font-bold text-foreground mb-4">
            About Me
          </h2>
        </div>

        <div className="max-w-4xl mx-auto">
          <Card className="bg-gradient-card border-primary/30 shadow-glow overflow-hidden">
            <CardContent className="p-0">
              <div className="grid md:grid-cols-5 gap-0">
                <div className="md:col-span-2 bg-muted/30 flex items-center justify-center p-8">
                  <div className="w-48 h-48 rounded-full bg-gradient-to-br from-primary/30 to-primary/10 border-2 border-primary/50 flex items-center justify-center">
                    <div className="text-6xl font-display font-bold text-primary">TE</div>
                  </div>
                </div>
                
                <div className="md:col-span-3 p-8 md:p-12">
                  <h3 className="text-2xl font-display font-semibold text-foreground mb-6">
                    Diego López Galiacho
                  </h3>
                  
                  <div className="space-y-4 text-foreground/90 leading-relaxed">
                    <p>
                      As a seasoned financial analyst and options trader, I've dedicated my career to understanding 
                      the intricate patterns of institutional money flow and market dynamics.
                    </p>
                    
                    <p>
                      My expertise lies in identifying unusual options activity and translating complex market 
                      signals into actionable trading strategies. Through True Edge Academy, I share these insights 
                      with a community of dedicated traders who seek to gain the same edge that institutions possess.
                    </p>
                    
                    <p>
                      Join me on this journey to master options trading and discover where the smart money is really flowing.
                    </p>
                  </div>
                  
                  <div className="mt-8 flex gap-4">
                    <Button
                      variant="outline"
                      size="icon"
                      className="border-primary/50 hover:bg-primary/10 hover:border-primary"
                      asChild
                    >
                      <a
                        href="https://www.linkedin.com/in/diego-l%C3%B3pez-galiacho-9a850526b/"
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="LinkedIn"
                      >
                        <Linkedin className="h-5 w-5 text-foreground hover:text-primary transition-colors" />
                      </a>
                    </Button>
                    
                    <Button
                      variant="outline"
                      size="icon"
                      className="border-primary/50 hover:bg-primary/10 hover:border-primary"
                      asChild
                    >
                      <a
                        href="https://www.instagram.com/tradingthedge?igsh=NTc4MTIwNjQ2YQ%3D%3D&utm_source=qr"
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="Instagram"
                      >
                        <Instagram className="h-5 w-5 text-foreground hover:text-primary transition-colors" />
                      </a>
                    </Button>
                    
                    <Button
                      variant="outline"
                      size="icon"
                      className="border-primary/50 hover:bg-primary/10 hover:border-primary"
                      asChild
                    >
                      <a
                        href="https://x.com/Diegofx_10"
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="X (Twitter)"
                      >
                        <Twitter className="h-5 w-5 text-foreground hover:text-primary transition-colors" />
                      </a>
                    </Button>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default About;
