import { useCallback, useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Linkedin, Instagram, Twitter, ChevronLeft, ChevronRight } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import edhecLogo from "@/assets/edhec-logo.png";
import bloombergLogo from "@/assets/bloomberg-logo.png";
import smbLogo from "@/assets/smb-logo.png";
import cfaLogo from "@/assets/cfa-logo.png";
import diegoPhoto from "@/assets/diego-profile.png";
import enriquePhoto from "@/assets/enrique-profile.png";

const About = () => {
  const { t, language } = useLanguage();
  const [aboutIndex, setAboutIndex] = useState(0);
  const [aboutEmblaRef, aboutEmblaApi] = useEmblaCarousel({ loop: true });

  const scrollPrev = useCallback(() => aboutEmblaApi?.scrollPrev(), [aboutEmblaApi]);
  const scrollNext = useCallback(() => aboutEmblaApi?.scrollNext(), [aboutEmblaApi]);

  useEffect(() => {
    if (!aboutEmblaApi) return;
    const onSelect = () => setAboutIndex(aboutEmblaApi.selectedScrollSnap());
    aboutEmblaApi.on("select", onSelect);
    onSelect();
    return () => { aboutEmblaApi.off("select", onSelect); };
  }, [aboutEmblaApi]);

  const diegoCard = (
    <Card className="bg-card border-border/50 overflow-hidden h-full">
      <CardContent className="p-6 md:p-8">
        <div className="flex items-center gap-4 mb-5">
          <div
            className="shrink-0 rounded-full overflow-hidden"
            style={{
              width: "72px",
              height: "72px",
              border: "1px solid hsl(var(--primary) / 0.5)",
              boxShadow: "0 0 24px -8px hsl(var(--primary) / 0.45)",
              padding: "2px",
              background: "hsl(var(--background))",
            }}
          >
            <img
              src={diegoPhoto}
              alt={t('about.name')}
              className="w-full h-full object-cover rounded-full"
              loading="lazy"
            />
          </div>
          <h3 className="text-xl md:text-2xl font-display font-semibold text-foreground leading-tight">
            {t('about.name')}
          </h3>
        </div>
        <div className="space-y-3 text-muted-foreground leading-relaxed text-xs md:text-sm">
          <p>{t('about.p1')}</p>
          <p>{t('about.p2')}</p>
          <p className="hidden md:block">{t('about.p3')}</p>
          <p className="hidden md:block">{t('about.p5')}</p>
          <p>{t('about.p6')}</p>
        </div>
        <div className="mt-6 flex gap-3">
          <a href="https://www.linkedin.com/in/diego-l%C3%B3pez-galiacho-9a850526b/" target="_blank" rel="noopener noreferrer" className="text-muted-foreground/50 hover:text-primary transition-colors" aria-label="LinkedIn">
            <Linkedin className="h-4 w-4" />
          </a>
          <a href="https://www.instagram.com/tradingthedge?igsh=NTc4MTIwNjQ2YQ%3D%3D&utm_source=qr" target="_blank" rel="noopener noreferrer" className="text-muted-foreground/50 hover:text-primary transition-colors" aria-label="Instagram">
            <Instagram className="h-4 w-4" />
          </a>
          <a href="https://x.com/Diegofx_10" target="_blank" rel="noopener noreferrer" className="text-muted-foreground/50 hover:text-primary transition-colors" aria-label="X">
            <Twitter className="h-4 w-4" />
          </a>
        </div>
      </CardContent>
    </Card>
  );

  const enriqueCard = (
    <Card className="bg-card border-border/50 overflow-hidden h-full">
      <CardContent className="p-6 md:p-8">
        <div className="flex items-center gap-4 mb-5">
          <div
            className="shrink-0 rounded-full overflow-hidden"
            style={{
              width: "72px",
              height: "72px",
              border: "1px solid hsl(var(--primary) / 0.5)",
              boxShadow: "0 0 24px -8px hsl(var(--primary) / 0.45)",
              padding: "2px",
              background: "hsl(var(--background))",
            }}
          >
            <img
              src={enriquePhoto}
              alt="Enrique Montánchez"
              className="w-full h-full object-cover rounded-full"
              loading="lazy"
            />
          </div>
          <h3 className="text-xl md:text-2xl font-display font-semibold text-foreground leading-tight">
            Enrique Montánchez
          </h3>
        </div>
        <div className="space-y-3 text-muted-foreground leading-relaxed text-xs md:text-sm">
          <p>{t('about.enrique.p1')}</p>
          <p>{t('about.enrique.p2')}</p>
          <p>{t('about.enrique.p3')}</p>
          <p>{t('about.enrique.p4')}</p>
          <p>{t('about.enrique.p5')}</p>
        </div>
        <div className="mt-6 flex gap-3">
          <a href="https://www.linkedin.com/in/enrique-m-a9334852/" target="_blank" rel="noopener noreferrer" className="text-muted-foreground/50 hover:text-primary transition-colors" aria-label="LinkedIn">
            <Linkedin className="h-4 w-4" />
          </a>
          <a href="https://www.instagram.com/ctc.desk/" target="_blank" rel="noopener noreferrer" className="text-muted-foreground/50 hover:text-primary transition-colors" aria-label="Instagram">
            <Instagram className="h-4 w-4" />
          </a>
        </div>
      </CardContent>
    </Card>
  );

  const cards = [diegoCard, enriqueCard];

  return (
    <section id="quienes-somos" className="py-16 md:py-24 bg-background">
      <div className="container mx-auto px-6">
        {/* Section header */}
        <div className="text-center mb-10">
          <span className="section-label">
            {language === 'es' ? 'El Equipo' : 'The Team'}
          </span>
          <h2 className="text-2xl md:text-4xl font-display font-semibold text-foreground mt-3 mb-2">
            {language === 'es' ? 'Quiénes Somos' : 'Who We Are'}
          </h2>
          <div className="gold-rule" />
        </div>

        {/* Desktop: grid */}
        <div className="hidden md:grid max-w-6xl mx-auto mb-10 grid-cols-2 gap-6">
          {diegoCard}
          {enriqueCard}
        </div>

        {/* Mobile: carousel */}
        <div className="md:hidden mb-8 relative">
          <div className="overflow-hidden" ref={aboutEmblaRef}>
            <div className="flex">
              {cards.map((card, i) => (
                <div key={i} className="flex-[0_0_100%] min-w-0 px-1">
                  {card}
                </div>
              ))}
            </div>
          </div>
          <Button variant="outline" size="icon" onClick={scrollPrev} className="absolute left-1 top-1/2 -translate-y-1/2 bg-background/80 backdrop-blur-sm border-border h-8 w-8">
            <ChevronLeft className="h-4 w-4" />
          </Button>
          <Button variant="outline" size="icon" onClick={scrollNext} className="absolute right-1 top-1/2 -translate-y-1/2 bg-background/80 backdrop-blur-sm border-border h-8 w-8">
            <ChevronRight className="h-4 w-4" />
          </Button>
          <div className="flex justify-center gap-1.5 mt-3">
            {cards.map((_, i) => (
              <button key={i} onClick={() => aboutEmblaApi?.scrollTo(i)} className={`h-1.5 rounded-full transition-all ${i === aboutIndex ? 'w-5 bg-primary' : 'w-1.5 bg-muted-foreground/30'}`} />
            ))}
          </div>
        </div>

        {/* Certifications — marquee */}
        <div className="hidden md:block max-w-7xl mx-auto mt-10">
          <h3 className="text-xl font-display font-semibold text-foreground mb-8 text-center">
            {t('about.certifications')}
          </h3>

          <style>{`
            @keyframes te-cert-marquee {
              from { transform: translate3d(0, 0, 0); }
              to { transform: translate3d(-50%, 0, 0); }
            }
            .te-cert-track {
              animation: te-cert-marquee 42s linear infinite;
              will-change: transform;
            }
            .te-cert-mask:hover .te-cert-track {
              animation-play-state: paused;
            }
            @media (prefers-reduced-motion: reduce) {
              .te-cert-track { animation: none; }
            }
          `}</style>

          {(() => {
            const certs = [
              { logo: edhecLogo, alt: "EDHEC Business School", title: "Introduction to Portfolio Construction and Analysis with Python", sub: "EDHEC Business School" },
              { logo: bloombergLogo, alt: "Bloomberg", title: "Bloomberg Market Concepts (BMC) Certification", sub: "Bloomberg" },
              { logo: smbLogo, alt: "SMB Capital", title: "Options Trading Intensive", sub: "SMB Capital" },
              { logo: "/bme-logo.jpg", alt: "Bolsas y Mercados Españoles", title: "Especialización en Futuros y Opciones de Renta Variable", sub: "Bolsas y Mercados Españoles" },
              { logo: cfaLogo, alt: "CFA Institute", title: language === 'es' ? 'Candidato a Nivel 1' : 'CFA Level 1 Candidate', sub: "CFA Institute" },
            ];
            const reel = [...certs, ...certs];
            return (
              <div
                className="te-cert-mask relative overflow-hidden"
                style={{
                  WebkitMaskImage:
                    "linear-gradient(90deg, transparent 0, black 6%, black 94%, transparent 100%)",
                  maskImage:
                    "linear-gradient(90deg, transparent 0, black 6%, black 94%, transparent 100%)",
                }}
              >
                <div
                  className="te-cert-track flex gap-12 md:gap-16"
                  style={{ width: "max-content" }}
                >
                  {reel.map((cert, i) => (
                    <div key={i} className="flex flex-col items-center w-48 shrink-0">
                      <div className="w-28 h-20 flex items-center justify-center mb-4">
                        <img
                          src={cert.logo}
                          alt={cert.alt}
                          className="max-w-full max-h-full object-contain"
                          loading="lazy"
                        />
                      </div>
                      <div className="min-h-[70px] flex flex-col items-center justify-center text-center px-1">
                        <p className="text-xs font-medium text-foreground/80 leading-snug mb-1">
                          {cert.title}
                        </p>
                        <p className="text-[10px] text-muted-foreground">
                          {cert.sub}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })()}
        </div>
      </div>
    </section>
  );
};

export default About;
