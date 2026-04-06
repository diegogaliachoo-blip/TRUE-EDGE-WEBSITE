import { useLanguage } from "@/contexts/LanguageContext";
import { MetalButton } from "@/components/ui/button";
import { MessageCircle, UserCheck, Sparkles } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import SectionWithMockup from "./SectionWithMockup";

import discordPrimary from "@/assets/mockup-discord-primary.jpg";
import discordSecondary from "@/assets/mockup-discord-secondary.jpg";
import mentorshipPrimary from "@/assets/mockup-mentorship-primary.jpg";
import mentorshipSecondary from "@/assets/mockup-mentorship-secondary.jpg";
import appPrimary from "@/assets/mockup-app-primary.jpg";
import appSecondary from "@/assets/mockup-app-secondary.jpg";

const Services = () => {
  const { t, language } = useLanguage();
  const navigate = useNavigate();

  return (
    <section id="services" className="bg-background">
      <div className="text-center pt-14 md:pt-20 pb-4">
        <h2 className="text-3xl md:text-5xl font-serif font-bold text-foreground mb-3 md:mb-4">
          {t('services.title')}
        </h2>
        <p className="text-base md:text-xl text-muted-foreground max-w-2xl mx-auto px-4">
          {t('services.subtitle')}
        </p>
      </div>

      {/* Discord */}
      <SectionWithMockup
        title={
          <span className="flex items-center gap-3">
            <MessageCircle className="w-8 h-8 text-primary" />
            Discord
          </span>
        }
        description={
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
        }
        primaryImageSrc={discordPrimary}
        secondaryImageSrc={discordSecondary}
      />

      {/* Mentorship */}
      <SectionWithMockup
        title={
          <span className="flex items-center gap-3">
            <UserCheck className="w-8 h-8 text-primary" />
            {t('services.mentorship.title')}
          </span>
        }
        description={t('services.mentorship.description')}
        primaryImageSrc={mentorshipPrimary}
        secondaryImageSrc={mentorshipSecondary}
        reverseLayout
      />

      {/* The True Edge App */}
      <SectionWithMockup
        title={
          <span className="flex items-center gap-3">
            <Sparkles className="w-8 h-8 text-primary" />
            {t('services.app.title')}
          </span>
        }
        description={
          <div>
            <p className="text-base md:text-lg text-primary mb-2">{t('services.app.subtitle')}</p>
            <p>{t('services.app.description')}</p>
          </div>
        }
        primaryImageSrc={appPrimary}
        secondaryImageSrc={appSecondary}
      />

      {/* CTA */}
      <div className="pb-14 md:pb-20 text-center">
        <Link to="/services">
          <MetalButton variant="primary">
            {language === 'es' ? 'Únete Ya - Elige Tu Servicio' : 'Join Now - Choose Your Service'}
          </MetalButton>
        </Link>
      </div>
    </section>
  );
};

export default Services;
