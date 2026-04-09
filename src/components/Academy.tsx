import { Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { TrendingUp, Target, BookOpen, Users, ArrowRight, Play } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { useNavigate } from "react-router-dom";
import MockupCarousel from "./MockupCarousel";

import flowPrimary from "@/assets/mockup-academy-flow.jpg";
import flowBg from "@/assets/mockup-academy-flow-bg.jpg";
import strategyPrimary from "@/assets/mockup-academy-strategy.jpg";
import strategyBg from "@/assets/mockup-academy-strategy-bg.jpg";
import discordPrimary from "@/assets/mockup-discord-primary.jpg";
import discordBg from "@/assets/mockup-discord-secondary.jpg";
import appPrimary from "@/assets/mockup-app-primary.jpg";
import appBg from "@/assets/mockup-app-secondary.jpg";

const Academy = () => {
  const { t, language } = useLanguage();
  const navigate = useNavigate();

  const slides = [
    {
      title: (
        <span className="flex items-center gap-3">
          <TrendingUp className="w-7 h-7 text-primary" />
          {t('academy.feature1.title')}
        </span>
      ),
      description: t('academy.feature1.description'),
      primaryImageSrc: flowPrimary,
      secondaryImageSrc: flowBg,
    },
    {
      title: (
        <span className="flex items-center gap-3">
          <Target className="w-7 h-7 text-primary" />
          {t('academy.feature2.title')}
        </span>
      ),
      description: t('academy.feature2.description'),
      primaryImageSrc: strategyPrimary,
      secondaryImageSrc: strategyBg,
      reverseLayout: true,
    },
    {
      title: (
        <span className="flex items-center gap-3">
          <BookOpen className="w-7 h-7 text-primary" />
          {t('academy.feature3.title')}
        </span>
      ),
      description: t('academy.feature3.description'),
      primaryImageSrc: discordPrimary,
      secondaryImageSrc: discordBg,
    },
    {
      title: (
        <span className="flex items-center gap-3">
          <Users className="w-7 h-7 text-primary" />
          {t('academy.feature4.title')}
        </span>
      ),
      description: t('academy.feature4.description'),
      primaryImageSrc: appPrimary,
      secondaryImageSrc: appBg,
      reverseLayout: true,
    },
  ];

  return (
    <section id="academy" className="relative bg-background">
      {/* Mini newsletter badge */}
      <a
        href="#contact"
        className="absolute top-3 left-3 md:top-4 md:left-6 z-10 flex items-center gap-1.5 bg-primary/90 hover:bg-primary text-primary-foreground px-3 py-1.5 rounded-full shadow-lg transition-all duration-300 hover:scale-105 cursor-pointer group"
      >
        <Mail className="h-3 w-3" />
        <span className="text-[10px] md:text-xs font-medium tracking-wide">
          {language === 'es' ? 'Suscríbete al Newsletter' : 'Subscribe to Newsletter'}
        </span>
      </a>

      {/* Section header */}
      <div className="text-center pt-16 md:pt-24 pb-4">
        <span className="section-label">
          {language === 'es' ? 'La Diferencia de la Academia' : 'The Academy Difference'}
        </span>
        <h2 className="text-2xl md:text-4xl font-display font-semibold text-foreground mt-3 mb-2">
          {t('academy.section.title')}
        </h2>
        <div className="gold-rule" />
        <p className="text-sm text-muted-foreground max-w-2xl leading-relaxed mx-auto px-4 mt-4">
          {t('academy.section.subtitle')}
        </p>
      </div>

      <MockupCarousel slides={slides} />

      <div className="flex flex-col gap-3 justify-center items-center pb-16 md:pb-24">
        <Button variant="cool" size="lg" onClick={() => navigate('/services')} className="px-8 py-4 tracking-[0.15em] uppercase font-sans text-sm">
          {language === 'es' ? 'Únete Ya' : 'Join Now'}
          <ArrowRight className="ml-2" />
        </Button>
        <Button
          variant="cool"
          size="lg"
          onClick={() => {
            const element = document.querySelector("#our-work");
            if (element) element.scrollIntoView({ behavior: "smooth", block: "start" });
          }}
          className="px-6 py-4 tracking-[0.15em] uppercase font-sans text-sm opacity-70"
        >
          {language === 'es' ? 'Mira Cómo Operamos' : 'See How We Trade'}
          <Play className="ml-2" />
        </Button>
      </div>
    </section>
  );
};

export default Academy;
