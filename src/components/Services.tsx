import { useLanguage } from "@/contexts/LanguageContext";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { MessageCircle, Sparkles } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";

const DISCORD_LINK = "https://discord.gg/sGqAsQCyKV";

const Services = () => {
  const { t, language } = useLanguage();
  const navigate = useNavigate();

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

        {/* Discord Card */}
        <div className="max-w-xl mx-auto">
          <Card
            className="bg-card border-border hover:border-primary/50 transition-all duration-300 cursor-pointer"
            onClick={() => navigate('/services')}
          >
            <CardHeader className="flex flex-col items-center justify-center text-center pt-6 md:pt-8">
              <div className="w-12 h-12 md:w-16 md:h-16 rounded-full bg-primary/10 flex items-center justify-center mb-3 md:mb-4">
                <MessageCircle className="w-6 h-6 md:w-8 md:h-8 text-primary" />
              </div>
              <CardTitle className="text-xl md:text-2xl font-serif text-foreground">
                {t('services.discord.title')}
              </CardTitle>
              <div className="mt-2 md:mt-3">
                <span className="text-xs md:text-sm font-semibold text-primary">
                  {language === 'es' ? '¡Gratis temporalmente!' : 'Temporarily Free!'}
                </span>
                <p className="text-[10px] md:text-xs text-muted-foreground mt-1 max-w-[200px]">
                  {language === 'es'
                    ? 'Únete ya y recibe un descuento vitalicio cuando el plan sea de pago'
                    : 'Join now and get a lifetime discount when paid'}
                </p>
              </div>
            </CardHeader>
            <CardContent className="text-center pb-6 md:pb-8">
              <p className="text-sm md:text-base text-muted-foreground leading-relaxed">
                {t('services.discord.description')}
              </p>
            </CardContent>
          </Card>
        </div>

        {/* The True Edge App */}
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

        {/* CTA */}
        <div className="mt-8 md:mt-12 text-center">
          <a href={DISCORD_LINK} target="_blank" rel="noopener noreferrer">
            <Button
              className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 md:px-10 py-4 text-base md:text-lg font-medium rounded-lg shadow-glow hover:shadow-xl transition-all duration-300 tracking-wider uppercase font-sans"
              size="lg"
            >
              {language === 'es' ? 'Únete al Discord' : 'Join Discord'}
            </Button>
          </a>
        </div>
      </div>
    </section>
  );
};

export default Services;
