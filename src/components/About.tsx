import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Linkedin, Instagram, Twitter, Award, GraduationCap, TrendingUp } from "lucide-react";
import diegoProfile from "@/assets/diego-profile.png";
import edhecLogo from "@/assets/edhec-logo.png";
import bloombergLogo from "@/assets/bloomberg-logo.png";
import smbLogo from "@/assets/smb-logo.png";
import cfaLogo from "@/assets/cfa-logo.png";
import trueEdgeLogo from "@/assets/te-logo.png";

const About = () => {
  return (
    <section id="about" className="py-24 bg-gradient-to-b from-background to-card/30">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-display font-bold text-foreground mb-4">
            About Me
          </h2>
        </div>

        <div className="max-w-6xl mx-auto mb-16">
          {/* About Me Card */}
          <Card className="bg-gradient-card border-primary/30 shadow-glow overflow-hidden">
            <CardContent className="p-0">
              <div className="grid md:grid-cols-5 gap-0">
                <div className="md:col-span-2 bg-muted/30 flex items-center justify-center p-8">
                  <div className="w-48 h-48 rounded-full overflow-hidden border-2 border-primary/50">
                    <img src={diegoProfile} alt="Diego López Galiacho" className="w-full h-full object-cover" />
                  </div>
                </div>
                
                <div className="md:col-span-3 p-6 md:p-8">
                  <h3 className="text-2xl font-display font-semibold text-foreground mb-4">
                    Diego López Galiacho
                  </h3>
                  
                  <div className="space-y-3 text-foreground/90 leading-relaxed text-sm">
                    <p>
                      I started my journey studying finance at the Complutense University of Madrid, where my passion 
                      for markets turned into a real obsession to understand how markets work and how to profit from them. 
                      Later, I made the decision to move to Silicon Valley to continue my studies and take my career to the next level.
                    </p>
                    
                    <p>
                      During my career, I worked at one of the leading asset management firms in Spain, where I strengthened 
                      my equity research skills and reinforced my Bloomberg knowledge—one of the essential tools we use for 
                      analyzing and filtering unusual flow in the markets.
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
                  
                  <div className="mt-6 flex gap-4">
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

        {/* Certifications Section */}
        <div className="max-w-7xl mx-auto mt-16">
          <h3 className="text-3xl font-display font-semibold text-foreground mb-12 text-center">
            Certifications
          </h3>
          
          <div className="flex flex-wrap justify-center gap-8 md:gap-12">
            {/* EDHEC */}
            <div className="flex flex-col items-center group animate-fade-in w-48">
              <div className="w-32 h-32 rounded-full bg-card border-2 border-primary/30 shadow-glow p-5 flex items-center justify-center mb-4 transition-all duration-300 group-hover:scale-105 group-hover:border-primary/60 group-hover:shadow-xl">
                <img src={edhecLogo} alt="EDHEC Business School" className="w-full h-full object-contain" />
              </div>
              <div className="min-h-[80px] flex flex-col items-center justify-center text-center">
                <p className="text-sm font-medium text-foreground/90 leading-snug mb-1">
                  Introduction to Portfolio Construction and Analysis with Python
                </p>
                <p className="text-xs text-foreground/60">EDHEC Business School</p>
              </div>
            </div>

            {/* Bloomberg */}
            <div className="flex flex-col items-center group animate-fade-in w-48">
              <div className="w-32 h-32 rounded-full bg-card border-2 border-primary/30 shadow-glow p-5 flex items-center justify-center mb-4 transition-all duration-300 group-hover:scale-105 group-hover:border-primary/60 group-hover:shadow-xl">
                <img src={bloombergLogo} alt="Bloomberg" className="w-full h-full object-contain" />
              </div>
              <div className="min-h-[80px] flex flex-col items-center justify-center text-center">
                <p className="text-sm font-medium text-foreground/90 leading-snug mb-1">
                  Bloomberg Market Concepts (BMC) Certification
                </p>
                <p className="text-xs text-foreground/60">Bloomberg</p>
              </div>
            </div>

            {/* SMB Capital */}
            <div className="flex flex-col items-center group animate-fade-in w-48">
              <div className="w-32 h-32 rounded-full bg-card border-2 border-primary/30 shadow-glow p-5 flex items-center justify-center mb-4 transition-all duration-300 group-hover:scale-105 group-hover:border-primary/60 group-hover:shadow-xl">
                <img src={smbLogo} alt="SMB Capital" className="w-full h-full object-contain" />
              </div>
              <div className="min-h-[80px] flex flex-col items-center justify-center text-center">
                <p className="text-sm font-medium text-foreground/90 leading-snug mb-1">
                  Options Trading Intensive
                </p>
                <p className="text-xs text-foreground/60">SMB Capital</p>
              </div>
            </div>

            {/* CFA */}
            <div className="flex flex-col items-center group animate-fade-in w-48">
              <div className="w-32 h-32 rounded-full bg-card border-2 border-primary/30 shadow-glow p-5 flex items-center justify-center mb-4 transition-all duration-300 group-hover:scale-105 group-hover:border-primary/60 group-hover:shadow-xl">
                <img src={cfaLogo} alt="CFA Institute" className="w-full h-full object-contain" />
              </div>
              <div className="min-h-[80px] flex flex-col items-center justify-center text-center">
                <p className="text-sm font-medium text-foreground/90 leading-snug mb-1">
                  Preparing for CFA Level 1
                </p>
                <p className="text-xs text-foreground/60">CFA Institute</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
