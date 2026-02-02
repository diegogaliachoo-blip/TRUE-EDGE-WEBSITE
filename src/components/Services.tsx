import { useLanguage } from "@/contexts/LanguageContext";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { MessageCircle, UserCheck, Sparkles } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";

const Services = () => {
  const { t, language } = useLanguage();
  const navigate = useNavigate();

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
    <section id="services" className="py-20 bg-card/30">
      <div className="container mx-auto px-6 max-w-6xl">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-foreground mb-4">
            {t('services.title')}
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            {t('services.subtitle')}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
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

        {/* The True Edge App - Long Card */}
        <Card className="mt-8 bg-card border-border hover:border-primary/50 transition-all duration-300">
          <CardContent className="p-8 md:p-12">
            <div className="flex flex-col md:flex-row items-start gap-6">
              <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                <Sparkles className="w-8 h-8 text-primary" />
              </div>
              <div className="flex-1">
                <h3 className="text-2xl md:text-3xl font-serif font-bold text-foreground mb-1">
                  {t('services.app.title')}
                </h3>
                <p className="text-lg text-primary mb-4">
                  {t('services.app.subtitle')}
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  {t('services.app.description')}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Join Now CTA Button */}
        <div className="mt-12 text-center">
          <Link to="/services">
            <Button 
              className="bg-[#1e9bf0] hover:bg-[#3aa8f3] text-white px-10 py-4 text-lg font-medium rounded-lg shadow-lg hover:shadow-xl transition-all duration-300"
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
