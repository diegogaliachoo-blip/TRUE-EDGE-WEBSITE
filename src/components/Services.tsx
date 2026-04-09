import { useLanguage } from "@/contexts/LanguageContext";
import { Button } from "@/components/ui/button";
import { MessageCircle, UserCheck, Sparkles, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import MockupCarousel from "./MockupCarousel";

import discordPrimary from "@/assets/mockup-discord-primary.jpg";
import discordSecondary from "@/assets/mockup-discord-secondary.jpg";
import mentorshipPrimary from "@/assets/mockup-mentorship-primary.jpg";
import mentorshipSecondary from "@/assets/mockup-mentorship-secondary.jpg";
import appPrimary from "@/assets/mockup-app-primary.jpg";
import appSecondary from "@/assets/mockup-app-secondary.jpg";

const Services = () => {
  const { t, language } = useLanguage();

  const slides = [
    {
      title: (
        <span className="flex items-center gap-3">
          <MessageCircle className="w-7 h-7 text-primary" />
          Discord
        </span>
      ),
      description: (
        <div>
          <p>{t('services.discord.description')}</p>
          <div className="mt-4">
            <span className="text-sm font-semibold text-primary">
              {language === 'es' ? '¡Gratis temporalmente!' : 'Temporarily Free!'}
            </span>
            <p className="text-xs text-muted-foreground mt-1">
              {language === 'es'
                ? 'Únete ya y recibe un descuento vitalicio cuando el plan sea de pago'
                : 'Join now and get a lifetime discount when paid'}
            </p>
          </div>
        </div>
      ),
      primaryImageSrc: discordPrimary,
      secondaryImageSrc: discordSecondary,
    },
    {
      title: (
        <span className="flex items-center gap-3">
          <UserCheck className="w-7 h-7 text-primary" />
          {t('services.mentorship.title')}
        </span>
      ),
      description: t('services.mentorship.description'),
      primaryImageSrc: mentorshipPrimary,
      secondaryImageSrc: mentorshipSecondary,
      reverseLayout: true,
    },
    {
      title: (
        <span className="flex items-center gap-3">
          <Sparkles className="w-7 h-7 text-primary" />
          {t('services.app.title')}
        </span>
      ),
      description: (
        <div>
          <p className="text-sm md:text-base text-primary mb-2">{t('services.app.subtitle')}</p>
          <p>{t('services.app.description')}</p>
        </div>
      ),
      primaryImageSrc: appPrimary,
      secondaryImageSrc: appSecondary,
    },
  ];

  return (
    <section id="services" className="bg-background">
      {/* Section header */}
      <div className="text-center pt-16 md:pt-24 pb-4">
        <span className="section-label">
          {language === 'es' ? 'Nuestros Servicios' : 'Our Services'}
        </span>
        <h2 className="text-3xl md:text-4xl font-display font-semibold text-foreground mt-3 mb-2">
          {t('services.title')}
        </h2>
        <div className="gold-rule" />
        <p className="text-sm text-muted-foreground max-w-2xl mx-auto px-4 mt-4">
          {t('services.subtitle')}
        </p>
      </div>

      <MockupCarousel slides={slides} />

      <div className="pb-16 md:pb-24 text-center">
        <Link to="/services">
          <Button variant="cool" size="lg" className="px-8 py-4 tracking-[0.15em] uppercase font-sans text-sm">
            {language === 'es' ? 'Únete Ya - Elige Tu Servicio' : 'Join Now - Choose Your Service'}
            <ArrowRight className="ml-2" />
          </Button>
        </Link>
      </div>
    </section>
  );
};

export default Services;
