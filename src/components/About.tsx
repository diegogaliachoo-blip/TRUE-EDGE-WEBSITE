import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Linkedin, Instagram, Twitter, Award, GraduationCap, TrendingUp } from "lucide-react";
import diegoProfile from "@/assets/diego-profile.png";

const About = () => {
  return (
    <section id="about" className="py-24 bg-gradient-to-b from-background to-card/30">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-display font-bold text-foreground mb-4">
            About Me
          </h2>
        </div>

        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-8 items-stretch">
          {/* About Me Card */}
          <Card className="bg-gradient-card border-primary/30 shadow-glow overflow-hidden h-full">
            <CardContent className="p-0">
              <div className="grid md:grid-cols-5 gap-0">
                <div className="md:col-span-2 bg-muted/30 flex items-center justify-center p-8">
                  <div className="w-48 h-48 rounded-full overflow-hidden border-2 border-primary/50">
                    <img src={diegoProfile} alt="Diego López Galiacho" className="w-full h-full object-cover" />
                  </div>
                </div>
                
                <div className="md:col-span-3 p-8 md:p-12">
                  <h3 className="text-2xl font-display font-semibold text-foreground mb-6">
                    Diego López Galiacho
                  </h3>
                  
                  <div className="space-y-4 text-foreground/90 leading-relaxed">
                    <p>
                      I started my journey studying finance at the Complutense University of Madrid, where my passion 
                      for markets turned into a real obsession to understand how money moves. Later, I made the decision 
                      to move to Silicon Valley to continue my studies and take my career to the next level.
                    </p>
                    
                    <p>
                      After experimenting with different strategies in forex and crypto, I discovered where my true edge 
                      was in long-term equity investing, grounded in value principles and enhanced through technical analysis. 
                      Over time, I refined an approach that blends short-term and mid-term trading with options strategies, 
                      allowing me to find opportunities and stay profitable in any market condition.
                    </p>
                    
                    <p>
                      Through True Edge Academy, my goal is to help my students find their own edge, mastering options trading, 
                      understanding unusual volume activity, and learning how to build a consistent, high-probability trading 
                      framework. Because with the right knowledge and mindset, every market can become an opportunity.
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

          {/* Accreditations & Credentials Card */}
          <Card className="bg-gradient-card border-primary/30 shadow-glow overflow-hidden h-full flex flex-col">
            <CardContent className="p-8 md:p-12 flex-1 flex flex-col">
              <h3 className="text-2xl font-display font-semibold text-foreground mb-8">
                Accreditations & Credentials
              </h3>
              
              <div className="space-y-4 flex-1 flex flex-col justify-center">
                <div className="group p-4 rounded-lg border border-primary/20 bg-muted/20 hover:bg-primary/5 hover:border-primary/40 transition-all duration-300 cursor-default">
                  <div className="flex items-start gap-3">
                    <Award className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
                    <div>
                      <p className="text-foreground/90 leading-relaxed">
                        <span className="font-semibold">Introduction to Portfolio Construction with Python</span>
                        <br />
                        <span className="text-sm text-foreground/70">Edhec Business School</span>
                      </p>
                    </div>
                  </div>
                </div>

                <div className="group p-4 rounded-lg border border-primary/20 bg-muted/20 hover:bg-primary/5 hover:border-primary/40 transition-all duration-300 cursor-default">
                  <div className="flex items-start gap-3">
                    <GraduationCap className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
                    <div>
                      <p className="text-foreground/90 leading-relaxed">
                        <span className="font-semibold">B.B.A.</span>
                        <br />
                        <span className="text-sm text-foreground/70">Complutense University of Madrid</span>
                      </p>
                    </div>
                  </div>
                </div>

                <div className="group p-4 rounded-lg border border-primary/20 bg-muted/20 hover:bg-primary/5 hover:border-primary/40 transition-all duration-300 cursor-default">
                  <div className="flex items-start gap-3">
                    <GraduationCap className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
                    <div>
                      <p className="text-foreground/90 leading-relaxed">
                        <span className="font-semibold">Exchange Program</span>
                        <br />
                        <span className="text-sm text-foreground/70">Menlo College, Silicon Valley (2025)</span>
                      </p>
                    </div>
                  </div>
                </div>

                <div className="group p-4 rounded-lg border border-primary/20 bg-muted/20 hover:bg-primary/5 hover:border-primary/40 transition-all duration-300 cursor-default">
                  <div className="flex items-start gap-3">
                    <TrendingUp className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
                    <div>
                      <p className="text-foreground/90 leading-relaxed">
                        <span className="font-semibold">Funded Trader</span>
                        <br />
                        <span className="text-sm text-foreground/70">FundedNext</span>
                      </p>
                    </div>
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
