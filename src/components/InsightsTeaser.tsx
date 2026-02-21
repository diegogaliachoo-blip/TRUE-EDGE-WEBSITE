import { ArrowRight, BarChart3, TrendingUp, BookOpen, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/contexts/LanguageContext";

const InsightsTeaser = () => {
  const { t, language } = useLanguage();

  const highlights = [
    {
      category: language === 'es' ? 'Flujo de Opciones' : 'Options Flow',
      title: t('insights.article1.title'),
      readTime: '6 min',
      icon: BarChart3,
      id: 1,
    },
    {
      category: 'Greeks & Risk',
      title: t('insights.article2.title'),
      readTime: '8 min',
      icon: TrendingUp,
      id: 2,
    },
    {
      category: language === 'es' ? 'Estrategias' : 'Strategies',
      title: t('insights.article3.title'),
      readTime: '7 min',
      icon: BookOpen,
      id: 3,
    },
  ];

  const scrollToFullInsights = () => {
    const el = document.querySelector('#insights-full');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section id="insights" className="py-20 md:py-28 bg-background">
      <div className="container mx-auto px-6 max-w-4xl">
        {/* Header */}
        <div className="text-center mb-14">
          <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-3 tracking-wide">
            {t('insights.title')}
          </h2>
          <p className="text-sm md:text-base text-muted-foreground max-w-xl mx-auto leading-relaxed">
            {language === 'es'
              ? 'Análisis institucional y educación avanzada en opciones y derivados.'
              : 'Institutional-grade analysis and advanced education in options and derivatives.'}
          </p>
        </div>

        {/* Mini-cards list */}
        <div className="space-y-4 mb-12">
          {highlights.map((item, i) => (
            <a
              key={item.id}
              href={`/article/${item.id}`}
              className="group flex items-center gap-5 p-5 rounded-lg border border-border/60 hover:border-primary/40 bg-card/40 hover:bg-card/70 transition-all duration-300"
              style={{ transitionDelay: `${i * 60}ms` }}
            >
              <div className="flex-shrink-0 w-10 h-10 rounded-md bg-primary/10 flex items-center justify-center">
                <item.icon className="w-5 h-5 text-primary/70" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-xs font-medium text-primary/70 uppercase tracking-widest">
                    {item.category}
                  </span>
                  <span className="text-muted-foreground/40">·</span>
                  <span className="text-xs text-muted-foreground/60 flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    {item.readTime}
                  </span>
                </div>
                <h3 className="text-sm md:text-base font-medium text-foreground/90 group-hover:text-foreground transition-colors truncate">
                  {item.title}
                </h3>
              </div>
              <ArrowRight className="w-4 h-4 text-muted-foreground/40 group-hover:text-primary/60 group-hover:translate-x-1 transition-all flex-shrink-0" />
            </a>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center">
          <Button
            variant="ghost"
            onClick={scrollToFullInsights}
            className="text-primary hover:text-primary/80 hover:bg-primary/5 text-sm tracking-wide group"
          >
            {language === 'es' ? 'Ver todos los Insights' : 'Explore All Insights'}
            <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
          </Button>
        </div>
      </div>
    </section>
  );
};

export default InsightsTeaser;
