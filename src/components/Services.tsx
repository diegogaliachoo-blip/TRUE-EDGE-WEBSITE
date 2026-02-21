import { useCallback } from "react";
import { useLanguage } from "@/contexts/LanguageContext";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { MessageCircle, UserCheck, Sparkles, ChevronLeft, ChevronRight } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import useEmblaCarousel from "embla-carousel-react";

const Services = () => {
  const { t, language } = useLanguage();
  const navigate = useNavigate();
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, align: 'center' });

  const scrollPrev = useCallback(() => { emblaApi?.scrollPrev(); }, [emblaApi]);
  const scrollNext = useCallback(() => { emblaApi?.scrollNext(); }, [emblaApi]);

  const services = [
    {
      icon: MessageCircle,
      titleKey: 'services.discord.title',
      descriptionKey: 'services.discord.description',
      clickable: true,
      isFreeDiscord: true,
    },
    {
      icon: UserCheck,
      titleKey: 'services.mentorship.title',
      descriptionKey: 'services.mentorship.description',
      clickable: false,
    },
  ];

  return (
    <section id="services" className="py-14 md:py-20 bg-card/30">
      <div className="container mx-auto px-4 md:px-6 max-w-6xl">
        <div className="text-center mb-10 md:mb-16">
          <h2 className="text-3xl md:text-5xl font-serif font-bold text-foreground mb-3 md:mb-4">
            {t('services.title')}
          </h2>
          <p className="text-base md:text-xl text-muted-foreground max-w-2xl mx-auto">
            {t('services.subtitle')}
          </p>
        </div>

        {/* Mobile: Carousel for Discord + Mentorship */}
        <div className="md:hidden relative">
          <div className="overflow-hidden" ref={emblaRef}>
            <div className="flex">
              {services.map((service, index) => (
                <div key={index} className="flex-[0_0_85%] min-w-0 px-2">
                  <Card 
                    className={`bg-card border-border transition-all duration-300 flex flex-col ${service.clickable ? 'cursor-pointer' : ''}`}
                    onClick={service.clickable ? () => navigate('/services') : undefined}
                  >
                    <CardHeader className="flex-1 flex flex-col items-center justify-center text-center pt-6">
                      <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-3">
                        <service.icon className="w-6 h-6 text-primary" />
                      </div>
                      <CardTitle className="text-xl font-serif text-foreground">
                        {t(service.titleKey)}
                      </CardTitle>
                      {service.isFreeDiscord && (
                        <div className="mt-2">
                          <span className="text-xs font-semibold text-primary">
                            {language === 'es' ? '¡Gratis temporalmente!' : 'Temporarily Free!'}
                          </span>
                          <p className="text-[10px] text-muted-foreground mt-1 max-w-[180px]">
                            {language === 'es' 
                              ? 'Únete ya y recibe un descuento vitalicio cuando el plan sea de pago' 
                              : 'Join now and get a lifetime discount when paid'}
                          </p>
                        </div>
                      )}
                    </CardHeader>
                    <CardContent className="text-center pb-6">
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        {t(service.descriptionKey)}
                      </p>
                    </CardContent>
                  </Card>
                </div>
              ))}
            </div>
          </div>
          <div className="flex justify-center gap-4 mt-4">
            <button onClick={scrollPrev} className="bg-card/80 border border-primary/20 rounded-full p-2 transition-all">
              <ChevronLeft className="h-4 w-4 text-foreground" />
            </button>
            <button onClick={scrollNext} className="bg-card/80 border border-primary/20 rounded-full p-2 transition-all">
              <ChevronRight className="h-4 w-4 text-foreground" />
            </button>
          </div>
        </div>

        {/* Desktop: Grid */}
        <div className="hidden md:grid grid-cols-2 gap-8 max-w-4xl mx-auto">
          {services.map((service, index) => (
            <Card 
              key={index} 
              className={`bg-card border-border hover:border-primary/50 transition-all duration-300 aspect-square flex flex-col ${service.clickable ? 'cursor-pointer' : ''}`}
              onClick={service.clickable ? () => navigate('/services') : undefined}
            >
              <CardHeader className="flex-1 flex flex-col items-center justify-center text-center pt-8">
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                  <service.icon className="w-8 h-8 text-primary" />
                </div>
                <CardTitle className="text-2xl font-serif text-foreground">
                  {t(service.titleKey)}
                </CardTitle>
                {service.isFreeDiscord && (
                  <div className="mt-3">
                    <span className="text-sm font-semibold text-primary">
                      {language === 'es' ? '¡Gratis temporalmente!' : 'Temporarily Free!'}
                    </span>
                    <p className="text-xs text-muted-foreground mt-1 max-w-[200px]">
                      {language === 'es' 
                        ? 'Únete ya y recibe un descuento vitalicio cuando el plan sea de pago' 
                        : 'Join now and get a lifetime discount when paid'}
                    </p>
                  </div>
                )}
              </CardHeader>
              <CardContent className="text-center pb-8">
                <p className="text-muted-foreground leading-relaxed">
                  {t(service.descriptionKey)}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* The True Edge App - Normal Card */}
        <Card className="mt-6 md:mt-8 bg-card border-border hover:border-primary/50 transition-all duration-300">
          <CardContent className="p-6 md:p-12">
            <div className="flex flex-col md:flex-row items-start gap-4 md:gap-6">
              <div className="w-12 h-12 md:w-16 md:h-16 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                <Sparkles className="w-6 h-6 md:w-8 md:h-8 text-primary" />
              </div>
              <div className="flex-1">
                <h3 className="text-xl md:text-3xl font-serif font-bold text-foreground mb-1">
                  {t('services.app.title')}
                </h3>
                <p className="text-base md:text-lg text-primary mb-3 md:mb-4">
                  {t('services.app.subtitle')}
                </p>
                <p className="text-sm md:text-base text-muted-foreground leading-relaxed">
                  {t('services.app.description')}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Join Now CTA Button */}
        <div className="mt-8 md:mt-12 text-center">
          <Link to="/services">
            <Button 
              className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 md:px-10 py-4 text-base md:text-lg font-medium rounded-lg shadow-glow hover:shadow-xl transition-all duration-300 tracking-wider uppercase font-sans"
              size="lg"
            >
              {language === 'es' ? 'Únete Ya - Elige Tu Servicio' : 'Join Now - Choose Your Service'}
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Services;
