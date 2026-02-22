import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Linkedin, Instagram, Twitter } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import edhecLogo from "@/assets/edhec-logo.png";
import bloombergLogo from "@/assets/bloomberg-logo.png";
import smbLogo from "@/assets/smb-logo.png";
import cfaLogo from "@/assets/cfa-logo.png";

const About = () => {
  const { t, language } = useLanguage();
  return (
    <section id="about" className="py-12 bg-gradient-to-b from-background to-card/30">
      <div className="container mx-auto px-6">
        <div className="text-center mb-8 animate-fade-in">
          <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-3">
            {t('about.title')}
          </h2>
        </div>

        <div className="max-w-6xl mx-auto mb-8 grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Diego's Card */}
          <Card className="bg-gradient-card border-primary/30 shadow-glow overflow-hidden">
            <CardContent className="p-6 md:p-8">
              <h3 className="text-2xl font-display font-semibold text-foreground mb-4">
                {t('about.name')}
              </h3>
                  
              <div className="space-y-3 text-foreground/90 leading-relaxed text-sm">
                <p>{t('about.p1')}</p>
                <p>{t('about.p2')}</p>
                <p className="hidden md:block">{t('about.p3')}</p>
                <p className="hidden md:block">{t('about.p5')}</p>
                <p>{t('about.p6')}</p>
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
            </CardContent>
          </Card>

          {/* Enrique's Card */}
          <Card className="bg-gradient-card border-primary/30 shadow-glow overflow-hidden">
            <CardContent className="p-6 md:p-8">
              <h3 className="text-2xl font-display font-semibold text-foreground mb-4">
                Enrique Montánchez
              </h3>
                  
              <div className="space-y-3 text-foreground/90 leading-relaxed text-sm">
                <p>{t('about.enrique.p1')}</p>
                <p>{t('about.enrique.p2')}</p>
                <p>{t('about.enrique.p3')}</p>
                <p>{t('about.enrique.p4')}</p>
                <p>{t('about.enrique.p5')}</p>
              </div>
                  
              <div className="mt-6 flex gap-4">
                <Button
                  variant="outline"
                  size="icon"
                  className="border-primary/50 hover:bg-primary/10 hover:border-primary"
                  asChild
                >
                  <a
                    href="https://www.linkedin.com/in/enrique-m-a9334852/"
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
                    href="https://www.instagram.com/ctc.desk/"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Instagram"
                  >
                    <Instagram className="h-5 w-5 text-foreground hover:text-primary transition-colors" />
                  </a>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Certifications Section */}
        <div className="max-w-7xl mx-auto mt-8">
          <h3 className="text-2xl font-display font-semibold text-foreground mb-8 text-center">
            {t('about.certifications')}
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
                  {language === 'es' ? 'Candidato a Nivel 1' : 'CFA Level 1 Candidate'}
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
